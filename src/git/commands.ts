import { change, find, isFolder, resolvePath, type Answer, type Shell } from '../terminal/shell';
import { lineChanges } from './lines';
import { compare, contains, historyOf, join, makeCommit, meeting, stateOf, tipOf, workingFiles, writeFiles, YOU, type Commit, type Files, type HubRepo, type Repo } from './repo';

/** Git for lessons. The words are those of the real program, only fewer. */

type Sub = (shell: Shell, repo: Repo, args: string[]) => Answer;

const say = (shell: Shell, repo: Repo, output: string): Answer => ({ shell: { ...shell, repo }, output });
const count = (n: number) => `${n} file${n === 1 ? '' : 's'} changed`;
const plain = (args: string[]) => args.filter((arg) => !arg.startsWith('-'));

/** The files a student means, by their paths in the repository. Null if there are none. */
function choose({ cwd }: Shell, repo: Repo, path: string, known: string[]): string[] | null {
  const names = resolvePath(path, cwd);
  if (!repo.place.every((name, i) => names[i] === name)) return null;
  const inside = names.slice(repo.place.length).join('/');
  const found = inside === '' ? known : known.filter((file) => file === inside || file.startsWith(`${inside}/`));
  return found.length > 0 || inside === '' ? found : null;
}

const labels = { new: 'new file:   ', changed: 'modified:   ', deleted: 'deleted:    ' };

/** Opens a commit in the folder, and takes unsaved changes along if they are not in the way. */
function open(shell: Shell, repo: Repo, target: Files): { shell: Shell; staged: Files } | string {
  const from = tipOf(repo)?.files ?? {};
  const moving = compare(from, target);
  const { staged, changed, untracked } = stateOf(shell, repo);
  const touched = [...new Set([...Object.keys(staged), ...Object.keys(changed), ...untracked])];
  const blocked = touched.filter((path) => path in moving);
  if (blocked.length > 0) return `error: Your local changes to the following files would be overwritten:\n    ${blocked.join('\n    ')}\nCommit your changes before you go on.`;
  const next = { ...repo.staged };
  for (const [path, kind] of Object.entries(moving)) {
    if (kind === 'deleted') delete next[path];
    else next[path] = target[path];
  }
  const pick = (files: Files) => Object.fromEntries(Object.entries(files).filter(([path]) => path in moving));
  return { shell: writeFiles(shell, repo, pick(from), pick(target)), staged: next };
}

function switchTo(shell: Shell, repo: Repo, args: string[], creating: boolean): Answer {
  const [name, extra] = plain(args);
  if (!name) return 'fatal: missing branch name';
  if (extra) return 'fatal: write only one name. Branch names have no spaces.';
  if (creating) {
    if (name in repo.branches) return `fatal: a branch named '${name}' already exists`;
    const { [repo.head]: tip, ...others } = repo.branches;
    // Before the first commit, the empty branch just gets another name.
    return say(shell, { ...repo, branches: tip ? { ...repo.branches, [name]: tip } : { ...others, [name]: null }, head: name }, `Switched to a new branch '${name}'`);
  }
  if (repo.merging) return 'error: you need to finish the merge first';
  if (name === repo.head) return `Already on '${name}'`;
  let { branches, linked } = repo;
  if (!(name in branches)) {
    if (!repo.remote[name]) return `fatal: invalid reference: ${name}`;
    // A branch that only exists on GitHub gets a copy here.
    branches = { ...branches, [name]: repo.remote[name] };
    linked = [...linked, name];
  }
  const opened = open(shell, repo, repo.commits[branches[name]!].files);
  if (typeof opened === 'string') return opened;
  return say(opened.shell, { ...repo, branches, linked, head: name, staged: opened.staged }, `Switched to branch '${name}'`);
}

function mergeCommit(shell: Shell, repo: Repo, id: string, name: string): Answer {
  const tip = tipOf(repo);
  if (repo.merging) return 'error: you need to finish the merge first';
  if (tip && contains(repo.commits, tip.id, id)) return 'Already up to date.';
  const target = repo.commits[id];
  if (!tip || contains(repo.commits, id, tip.id)) {
    const opened = open(shell, repo, target.files);
    if (typeof opened === 'string') return opened;
    const changes = Object.keys(compare(tip?.files ?? {}, target.files)).length;
    return say(opened.shell, { ...repo, branches: { ...repo.branches, [repo.head]: id }, staged: opened.staged }, `Updating ${tip?.id ?? '0000000'}..${id}\nFast-forward\n ${count(changes)}`);
  }
  const { files, conflicts } = join(meeting(repo.commits, tip.id, id)?.files ?? {}, tip.files, target.files, name);
  const opened = open(shell, repo, files);
  if (typeof opened === 'string') return opened;
  if (conflicts.length > 0) {
    return say(opened.shell, { ...repo, staged: opened.staged, merging: { branch: name, id, conflicts } }, `${conflicts.map((path) => `CONFLICT (content): Merge conflict in ${path}`).join('\n')}\nAutomatic merge failed; fix conflicts and then commit the result.`);
  }
  const commit = makeCommit(`Merge branch '${name}'`, YOU, [tip.id, id], opened.staged);
  return say(opened.shell, { ...repo, commits: { ...repo.commits, [commit.id]: commit }, branches: { ...repo.branches, [repo.head]: commit.id }, staged: opened.staged }, `Merge made by the 'ort' strategy.\n ${count(Object.keys(compare(tip.files, files)).length)}`);
}

/** Learns what is new on GitHub, without touching the student's own branches. */
function fetched(shell: Shell, repo: Repo): Repo | string {
  if (!repo.origin) return "fatal: 'origin' does not appear to be a git repository\nTell Git the address first: git remote add origin <address>";
  const there = shell.hub?.[repo.origin];
  if (!there) return `remote: Repository not found.\nfatal: repository '${repo.origin}' not found`;
  return { ...repo, commits: { ...repo.commits, ...there.commits }, remote: { ...there.branches } };
}

const subs: Record<string, Sub> = {
  init: () => 'Reinitialized existing Git repository',

  status(shell, repo) {
    const { staged, changed, untracked } = stateOf(shell, repo);
    const conflicts = repo.merging?.conflicts ?? [];
    const lines = [`On branch ${repo.head}`];
    if (!tipOf(repo)) lines.push('', 'No commits yet');
    const ahead = repo.remote[repo.head];
    const mine = repo.branches[repo.head];
    if (repo.linked.includes(repo.head) && ahead && mine) {
      const extra = historyOf(repo.commits, mine).length - historyOf(repo.commits, ahead).length;
      if (mine === ahead) lines.push(`Your branch is up to date with 'origin/${repo.head}'.`);
      else if (contains(repo.commits, mine, ahead)) lines.push(`Your branch is ahead of 'origin/${repo.head}' by ${extra} commit${extra === 1 ? '' : 's'}.`);
      else if (contains(repo.commits, ahead, mine)) lines.push(`Your branch is behind 'origin/${repo.head}' by ${-extra} commit${extra === -1 ? '' : 's'}.`);
    }
    if (repo.merging) lines.push('', conflicts.length > 0 ? 'You have unmerged paths. Fix the conflicts, then "git add" and "git commit".' : 'All conflicts fixed. Use "git commit" to finish the merge.');
    const section = (title: string, items: string[]) => {
      if (items.length > 0) lines.push('', title, ...items.map((item) => `    ${item}`));
    };
    section('Changes to be committed:', Object.entries(staged).filter(([path]) => !conflicts.includes(path)).map(([path, kind]) => labels[kind] + path));
    section('Unmerged paths:', conflicts.map((path) => `both modified:   ${path}`));
    section('Changes not staged for commit:', Object.entries(changed).filter(([path]) => !conflicts.includes(path)).map(([path, kind]) => labels[kind] + path));
    section('Untracked files:', untracked);
    if (lines.length < 4 && !repo.merging && Object.keys(staged).length + Object.keys(changed).length + untracked.length === 0) {
      lines.push(tipOf(repo) ? 'nothing to commit, working tree clean' : 'nothing to commit (create files and use "git add")');
    }
    return lines.join('\n');
  },

  add(shell, repo, args) {
    const working = workingFiles(shell, repo);
    const everything = args.includes('-A') || args.includes('--all');
    const paths = everything ? ['.'] : plain(args);
    if (paths.length === 0) return 'Nothing specified, nothing added.\nWrite a file name after add, or a dot for everything.';
    const staged = { ...repo.staged };
    const chosen: string[] = [];
    for (const path of paths) {
      const files = everything ? [...Object.keys(working), ...Object.keys(staged)] : choose(shell, repo, path, [...Object.keys(working), ...Object.keys(staged)]);
      if (!files) {
        const there = find(shell.root, resolvePath(path, shell.cwd));
        return there === undefined ? `fatal: pathspec '${path}' did not match any files` : `The following paths are ignored by one of your .gitignore files:\n${path}`;
      }
      for (const file of files) {
        chosen.push(file);
        if (file in working) staged[file] = working[file];
        else delete staged[file];
      }
    }
    const merging = repo.merging && { ...repo.merging, conflicts: repo.merging.conflicts.filter((path) => !chosen.includes(path)) };
    return { ...shell, repo: { ...repo, staged, merging } };
  },

  commit(shell, repo, args) {
    const flag = args.findIndex((arg) => /^-a?m$/.test(arg) || arg === '--message');
    let { staged } = repo;
    if (repo.merging && repo.merging.conflicts.length > 0) return 'error: Committing is not possible because you have unmerged files.\nFix them, and then use "git add".';
    // -a takes every change of files that Git knows.
    if (args.some((arg) => /^-am?$/.test(arg))) {
      const working = workingFiles(shell, repo);
      staged = Object.fromEntries(Object.keys(staged).flatMap((path) => (path in working ? [[path, working[path]]] : [])));
    }
    const tip = tipOf(repo);
    const changes = Object.keys(compare(tip?.files ?? {}, staged)).length;
    if (changes === 0 && !repo.merging) {
      const { changed, untracked } = stateOf(shell, repo);
      return Object.keys(changed).length + untracked.length > 0
        ? 'no changes added to commit (use "git add")'
        : 'nothing to commit, working tree clean';
    }
    const message = flag >= 0 ? args[flag + 1] : repo.merging && `Merge branch '${repo.merging.branch}'`;
    if (!message?.trim()) return 'Aborting commit due to empty commit message.\nWrite it like this: git commit -m "What changed"';
    if (args[flag + 2] && flag >= 0 && !args[flag + 2].startsWith('-')) return `error: pathspec '${args[flag + 2]}' did not match any file(s) known to git\nPut the whole message in quotes.`;
    const commit = makeCommit(message, YOU, [...(tip ? [tip.id] : []), ...(repo.merging ? [repo.merging.id] : [])], staged);
    const next: Repo = { ...repo, staged, commits: { ...repo.commits, [commit.id]: commit }, branches: { ...repo.branches, [repo.head]: commit.id }, merging: undefined };
    return say(shell, next, `[${repo.head}${tip ? '' : ' (root-commit)'} ${commit.id}] ${message}\n ${count(changes)}`);
  },

  log(_shell, repo, args) {
    const tip = tipOf(repo);
    if (!tip) return `fatal: your current branch '${repo.head}' does not have any commits yet`;
    const names = (id: string) => {
      const here = Object.keys(repo.branches).filter((name) => repo.branches[name] === id).map((name) => (name === repo.head ? `HEAD -> ${name}` : name));
      const there = Object.keys(repo.remote).filter((name) => repo.remote[name] === id).map((name) => `origin/${name}`);
      const all = [...here, ...there].sort((a, b) => Number(b.startsWith('HEAD')) - Number(a.startsWith('HEAD')));
      return all.length > 0 ? ` (${all.join(', ')})` : '';
    };
    const list = historyOf(repo.commits, tip.id);
    if (args.includes('--oneline')) return list.map(({ id, message }) => `${id}${names(id)} ${message}`).join('\n');
    return list.map(({ id, message, author }) => `commit ${id}${names(id)}\nAuthor: ${author}\n\n    ${message}`).join('\n\n');
  },

  diff(shell, repo, args) {
    const staged = args.includes('--staged') || args.includes('--cached');
    const before = staged ? (tipOf(repo)?.files ?? {}) : repo.staged;
    const after = staged ? repo.staged : workingFiles(shell, repo);
    const [wanted] = plain(args);
    const known = Object.keys(compare(before, after)).filter((path) => staged || path in before);
    const files = wanted ? (choose(shell, repo, wanted, known) ?? []) : known;
    return files.map((path) => `--- ${path}\n${lineChanges(before[path], after[path]).join('\n')}`).join('\n');
  },

  restore(shell, repo, args) {
    const paths = plain(args);
    if (paths.length === 0) return 'fatal: you must specify path(s) to restore';
    const tip = tipOf(repo)?.files ?? {};
    const unstage = args.includes('--staged');
    const source = unstage ? tip : repo.staged;
    let next = shell;
    const staged = { ...repo.staged };
    for (const path of paths) {
      const files = choose(shell, repo, path, [...new Set([...Object.keys(repo.staged), ...Object.keys(tip)])]);
      if (!files) return `error: pathspec '${path}' did not match any file(s) known to git`;
      for (const file of files) {
        if (!unstage) next = file in source ? writeFiles(next, repo, {}, { [file]: source[file] }) : next;
        else if (file in source) staged[file] = source[file];
        else delete staged[file];
      }
    }
    return { ...next, repo: { ...repo, staged } };
  },

  branch(shell, repo, args) {
    const [name] = plain(args);
    if (args.some((arg) => /^-d$/i.test(arg))) {
      if (!name) return 'fatal: branch name required';
      if (!(name in repo.branches)) return `error: branch '${name}' not found`;
      if (name === repo.head) return `error: cannot delete branch '${name}' used by worktree`;
      const id = repo.branches[name];
      const safe = !id || contains(repo.commits, tipOf(repo)!.id, id);
      if (!safe && !args.includes('-D')) return `error: the branch '${name}' is not fully merged`;
      const { [name]: _gone, ...branches } = repo.branches;
      return say(shell, { ...repo, branches, linked: repo.linked.filter((item) => item !== name) }, `Deleted branch ${name} (was ${id}).`);
    }
    if (args.includes('-M') || args.includes('-m')) {
      if (!name) return 'fatal: branch name required';
      const { [repo.head]: id, ...others } = repo.branches;
      return { ...shell, repo: { ...repo, branches: { ...others, [name]: id }, head: name } };
    }
    if (name) {
      if (name in repo.branches) return `fatal: a branch named '${name}' already exists`;
      const tip = tipOf(repo);
      return tip ? { ...shell, repo: { ...repo, branches: { ...repo.branches, [name]: tip.id } } } : `fatal: not a valid object name: '${repo.head}'`;
    }
    return Object.keys(repo.branches).filter((item) => repo.branches[item]).sort().map((item) => `${item === repo.head ? '*' : ' '} ${item}`).join('\n');
  },

  switch: (shell, repo, args) => switchTo(shell, repo, args, args.includes('-c')),

  checkout(shell, repo, args) {
    const [name] = plain(args);
    if (args.includes('-b')) return switchTo(shell, repo, args, true);
    // The older way to restore a file
    if (name && !(name in repo.branches) && !(name in repo.remote) && choose(shell, repo, name, Object.keys(repo.staged))) return subs.restore(shell, repo, [name]);
    return switchTo(shell, repo, args, false);
  },

  merge(shell, repo, args) {
    const [name] = plain(args);
    if (args.includes('--abort')) {
      if (!repo.merging) return 'fatal: There is no merge to abort';
      const { files } = tipOf(repo)!;
      return { ...writeFiles(shell, repo, workingFiles(shell, repo), files), repo: { ...repo, merging: undefined, staged: files } };
    }
    if (!name) return 'fatal: write the name of the branch you want to bring in';
    const id = name.startsWith('origin/') ? repo.remote[name.slice(7)] : repo.branches[name];
    return id ? mergeCommit(shell, repo, id, name) : `merge: ${name} - not something we can merge`;
  },

  remote(shell, repo, args) {
    const [action, name, address] = plain(args);
    if (action === 'add') {
      if (name !== 'origin' || !address) return 'usage: git remote add origin <address>';
      if (repo.origin) return 'error: remote origin already exists.';
      return { ...shell, repo: { ...repo, origin: address.replace(/\.git$/, '') } };
    }
    if (action === 'remove') return { ...shell, repo: { ...repo, origin: undefined, remote: {}, linked: [] } };
    if (!repo.origin) return '';
    return args.includes('-v') ? `origin  ${repo.origin} (fetch)\norigin  ${repo.origin} (push)` : 'origin';
  },

  fetch(shell, repo) {
    const next = fetched(shell, repo);
    return typeof next === 'string' ? next : { ...shell, repo: next };
  },

  push(shell, repo, args) {
    const [where, name = repo.head] = plain(args);
    const known = fetched(shell, repo);
    if (typeof known === 'string') return known;
    if (where && where !== 'origin') return `fatal: '${where}' does not appear to be a git repository`;
    if (!where && !repo.linked.includes(repo.head)) return `fatal: The current branch ${repo.head} has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push -u origin ${repo.head}`;
    const there = shell.hub![repo.origin!];
    if (args.some((arg) => arg === '--delete' || arg === '-d')) {
      if (name === 'main' || !there.branches[name]) return `error: unable to delete '${name}'`;
      const { [name]: _gone, ...branches } = there.branches;
      const { [name]: _seen, ...remote } = repo.remote;
      const pull = there.pull?.branch === name && !there.pull.merged ? undefined : there.pull;
      return say({ ...shell, hub: { ...shell.hub, [repo.origin!]: { ...there, branches, pull } } }, { ...repo, remote, linked: repo.linked.filter((item) => item !== name) }, `To ${repo.origin}\n - [deleted]         ${name}`);
    }
    const id = repo.branches[name];
    if (!id) return `error: src refspec ${name} does not match any`;
    const old = there.branches[name];
    const linked = args.some((arg) => arg === '-u' || arg === '--set-upstream') && !repo.linked.includes(name) ? [...repo.linked, name] : repo.linked;
    if (old === id) return say(shell, { ...repo, linked, remote: { ...repo.remote, [name]: id } }, 'Everything up-to-date');
    if (old && !contains(known.commits, id, old)) return `To ${repo.origin}\n ! [rejected]        ${name} -> ${name} (fetch first)\nerror: failed to push some refs\nThe remote contains work that you do not have locally. Use "git pull" first.`;
    const sent = Object.fromEntries(historyOf(repo.commits, id).map((commit) => [commit.id, commit]));
    let next: HubRepo = { ...there, commits: { ...there.commits, ...sent }, branches: { ...there.branches, [name]: id } };
    // A colleague was busy in the meantime.
    if (next.later && name === 'main') {
      const { later, ...rest } = next;
      const extra = makeCommit(later.message, later.author, [id], { ...repo.commits[id].files, ...later.files });
      next = { ...rest, commits: { ...rest.commits, [extra.id]: extra }, branches: { ...rest.branches, main: extra.id } };
    }
    const done = { ...repo, linked, remote: { ...repo.remote, [name]: id } };
    return { shell: { ...shell, repo: done, hub: { ...shell.hub, [repo.origin!]: next } }, output: `To ${repo.origin}\n ${old ? `  ${old}..${id}  ` : '* [new branch]      '}${name} -> ${name}` };
  },

  pull(shell, repo, args) {
    const known = fetched(shell, repo);
    if (typeof known === 'string') return known;
    const [where, name = repo.head] = plain(args);
    if (!where && !repo.linked.includes(repo.head)) return 'There is no tracking information for the current branch.\nPush it first: git push -u origin ' + repo.head;
    const id = known.remote[name];
    if (!id) return `fatal: couldn't find remote ref ${name}`;
    const mine = repo.branches[repo.head];
    const apart = mine && !contains(known.commits, id, mine) && !contains(known.commits, mine, id);
    if (apart && !args.includes('--no-rebase')) return say(shell, known, 'hint: You have divergent branches and need to specify how to reconcile them.\nhint:   git pull --no-rebase    joins both with a merge\nfatal: Need to specify how to reconcile divergent branches.');
    return mergeCommit(shell, known, id, `origin/${name}`);
  },
};

function init(shell: Shell): Answer {
  const repo: Repo = { place: shell.cwd, commits: {}, branches: { main: null }, head: 'main', staged: {}, remote: {}, linked: [] };
  return say(shell, repo, `Initialized empty Git repository in /${shell.cwd.join('/')}/.git/`);
}

function clone(shell: Shell, args: string[]): Answer {
  const [address, name] = plain(args);
  if (!address) return 'fatal: You must specify a repository to clone.';
  const origin = address.replace(/\.git$/, '').replace(/\/$/, '');
  const there = shell.hub?.[origin];
  if (!there) return `remote: Repository not found.\nfatal: repository '${address}' not found`;
  const folder = name ?? origin.split('/').at(-1)!;
  const place = resolvePath(folder, shell.cwd);
  const old = find(shell.root, place);
  if (old !== undefined && !(isFolder(old) && Object.keys(old).length === 0)) return `fatal: destination path '${folder}' already exists and is not an empty directory.`;
  const tip = there.commits[there.branches.main] as Commit | undefined;
  const repo: Repo = { place, commits: { ...there.commits }, branches: { main: tip?.id ?? null }, head: 'main', staged: tip?.files ?? {}, origin, remote: { ...there.branches }, linked: ['main'] };
  const made = { ...shell, root: change(shell.root, place, {}) };
  return say(writeFiles(made, repo, {}, repo.staged), repo, `Cloning into '${folder}'...\ndone.`);
}

export function git(shell: Shell, [name, ...args]: string[]): Answer {
  if (!name || name === 'help' || name === '--help') return `Commands in this practice Git:\ninit  clone  status  add  commit  log  diff  restore\nbranch  switch  merge  remote  push  pull  fetch`;
  if (name === '--version') return 'git version 2 (practice)';
  if (name === 'config') return '';
  const { repo } = shell;
  if (!repo && name === 'init') return init(shell);
  if (name === 'clone') return repo ? 'This practice terminal has room for one repository. Reset it to clone again.' : clone(shell, args);
  const inside = repo?.place.every((part, i) => shell.cwd[i] === part);
  if (repo && !inside && name === 'init') return 'This practice terminal has room for one repository. Reset it to start another.';
  if (!Object.hasOwn(subs, name)) return `git: '${name}' is not a git command. See 'git help'.`;
  if (!repo || !inside) return 'fatal: not a git repository (or any of the parent directories): .git';
  return subs[name](shell, repo, args);
}

/** What the buttons on the pretend GitHub do. */
export function openPull(shell: Shell, url: string, branch: string): Shell {
  return { ...shell, hub: { ...shell.hub, [url]: { ...shell.hub![url], pull: { branch, merged: false } } } };
}

/** Main as it would be with the pull request in it. */
export function joinPull(there: HubRepo): { files: Files; conflicts: string[] } {
  const { branches, commits } = there;
  const { branch } = there.pull!;
  const [main, id] = [branches.main, branches[branch]];
  return join(meeting(commits, main, id)?.files ?? {}, commits[main].files, commits[id].files, branch);
}

export function mergePull(shell: Shell, url: string): Shell {
  const there = shell.hub![url];
  const { branch } = there.pull!;
  const { files, conflicts } = joinPull(there);
  if (conflicts.length > 0) return shell;
  const commit = makeCommit(`Merge pull request from ${branch}`, YOU, [there.branches.main, there.branches[branch]], files);
  return { ...shell, hub: { ...shell.hub, [url]: { ...there, commits: { ...there.commits, [commit.id]: commit }, branches: { ...there.branches, main: commit.id }, pull: { branch, merged: true } } } };
}

export function publishSite(shell: Shell, url: string): Shell {
  return { ...shell, hub: { ...shell.hub, [url]: { ...shell.hub![url], site: true } } };
}
