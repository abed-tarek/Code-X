import { change, find, isFolder, type Folder, type Shell } from '../terminal/shell';
import { mergeLines } from './lines';

/** Files by their path inside the repository. */
export type Files = Record<string, string>;

export interface Commit {
  id: string;
  message: string;
  author: string;
  parents: string[];
  files: Files;
}

export interface Repo {
  /** Where it is on the pretend computer. */
  place: string[];
  commits: Record<string, Commit>;
  /** A branch without commits has null. */
  branches: Record<string, string | null>;
  /** The branch that is open. */
  head: string;
  /** What the next commit will contain. */
  staged: Files;
  /** A merge that stopped, because both sides changed the same file. */
  merging?: { branch: string; id: string; conflicts: string[] };
  origin?: string;
  /** Where the branches on GitHub were when we last looked. */
  remote: Record<string, string>;
  /** Branches that know where to push to. */
  linked: string[];
}

export interface PullRequest {
  branch: string;
  merged: boolean;
}

/** A repository on the pretend GitHub. */
export interface HubRepo {
  commits: Record<string, Commit>;
  branches: Record<string, string>;
  pull?: PullRequest;
  /** Turned into a website. */
  site?: true;
  /** What a colleague adds to main after the student's first push. */
  later?: { message: string; author: string; files: Files };
}

export type Hub = Record<string, HubRepo>;

export const YOU = 'You';

/** A short id made from the content, as real ones are. */
export function idFor(...parts: unknown[]): string {
  let a = 0x811c9dc5;
  for (const letter of JSON.stringify(parts)) a = Math.imul(a ^ letter.codePointAt(0)!, 0x01000193) >>> 0;
  return a.toString(16).padStart(8, '0').slice(0, 7);
}

export function makeCommit(message: string, author: string, parents: string[], files: Files): Commit {
  return { id: idFor(message, author, parents, files), message, author, parents, files };
}

export const tipOf = (repo: Repo): Commit | undefined => repo.commits[repo.branches[repo.head] ?? ''];

export function flatten(folder: Folder, path = ''): Files {
  const files: Files = {};
  for (const [name, node] of Object.entries(folder)) {
    if (isFolder(node)) Object.assign(files, flatten(node, `${path}${name}/`));
    else files[path + name] = node;
  }
  return files;
}

/** Reads the rules of .gitignore: names, folders/ and *.endings. */
function ignores(rules: string, path: string): boolean {
  return rules.split('\n').map((rule) => rule.trim()).filter((rule) => rule && !rule.startsWith('#')).some((rule) => {
    const parts = path.split('/');
    if (rule.startsWith('*')) return path.endsWith(rule.slice(1));
    if (rule.endsWith('/')) return parts.slice(0, -1).includes(rule.slice(0, -1).replace(/^\//, ''));
    return parts.includes(rule.replace(/^\//, ''));
  });
}

/** The files in the folder, without those that are ignored and not yet part of the history. */
export function workingFiles({ root }: Shell, repo: Repo): Files {
  const folder = find(root, repo.place);
  const all = isFolder(folder) ? flatten(folder) : {};
  const rules = all['.gitignore'] ?? '';
  return Object.fromEntries(Object.entries(all).filter(([path]) => path in repo.staged || !ignores(rules, path)));
}

export type Kind = 'new' | 'changed' | 'deleted';

/** What is different in the second set of files. */
export function compare(before: Files, after: Files): Record<string, Kind> {
  const different: Record<string, Kind> = {};
  for (const path of [...new Set([...Object.keys(before), ...Object.keys(after)])].sort()) {
    if (!(path in before)) different[path] = 'new';
    else if (!(path in after)) different[path] = 'deleted';
    else if (before[path] !== after[path]) different[path] = 'changed';
  }
  return different;
}

export interface State {
  staged: Record<string, Kind>;
  /** Changed since they were staged, but known to Git. */
  changed: Record<string, Kind>;
  untracked: string[];
}

export function stateOf(shell: Shell, repo: Repo): State {
  const different = compare(repo.staged, workingFiles(shell, repo));
  return {
    staged: compare(tipOf(repo)?.files ?? {}, repo.staged),
    changed: Object.fromEntries(Object.entries(different).filter(([, kind]) => kind !== 'new')),
    untracked: Object.keys(different).filter((path) => different[path] === 'new'),
  };
}

/** Puts files into the student's folder in place of those in `old`. Others stay. */
export function writeFiles(shell: Shell, repo: Repo, old: Files, next: Files): Shell {
  let { root } = shell;
  for (const path of Object.keys(old)) {
    if (path in next) continue;
    const names = [...repo.place, ...path.split('/')];
    if (find(root, names) === undefined) continue;
    root = change(root, names);
    // Git doesn't keep empty folders.
    for (let up = names.slice(0, -1); up.length > repo.place.length; up = up.slice(0, -1)) {
      if (Object.keys(find(root, up) as Folder).length > 0) break;
      root = change(root, up);
    }
  }
  for (const [path, content] of Object.entries(next)) {
    const names = [...repo.place, ...path.split('/')];
    for (let depth = repo.place.length + 1; depth < names.length; depth += 1) {
      if (!isFolder(find(root, names.slice(0, depth)))) root = change(root, names.slice(0, depth), {});
    }
    root = change(root, names, content);
  }
  let { cwd } = shell;
  while (!isFolder(find(root, cwd))) cwd = cwd.slice(0, -1);
  return { ...shell, root, cwd };
}

/** This commit and everything before it. */
export function historyOf(commits: Record<string, Commit>, id: string | null | undefined): Commit[] {
  const seen = new Set<string>();
  const found: Commit[] = [];
  // A commit comes after all of its children, so that newer ones stand on top.
  const visit = (next: string) => {
    if (seen.has(next) || !commits[next]) return;
    seen.add(next);
    for (const parent of commits[next].parents) visit(parent);
    found.push(commits[next]);
  };
  if (id) visit(id);
  return found.reverse();
}

export const contains = (commits: Record<string, Commit>, tip: string, id: string) => historyOf(commits, tip).some((commit) => commit.id === id);

/** Joins two versions that began as `base`. Where both changed the same lines, there is a conflict. */
export function join(base: Files, ours: Files, theirs: Files, name: string): { files: Files; conflicts: string[] } {
  const files: Files = {};
  const conflicts: string[] = [];
  for (const path of new Set([...Object.keys(ours), ...Object.keys(theirs)])) {
    const [was, mine, other] = [base[path], ours[path], theirs[path]];
    if (mine === other || other === was) {
      if (mine !== undefined) files[path] = mine;
    } else if (mine === was) {
      if (other !== undefined) files[path] = other;
    } else {
      const { text, conflict } = mergeLines(was ?? '', mine ?? '', other ?? '', name);
      files[path] = text;
      // A file deleted on one side and changed on the other can't be joined either.
      if (conflict || mine === undefined || other === undefined) conflicts.push(path);
    }
  }
  return { files, conflicts };
}

/** The newest commit that both have. */
export function meeting(commits: Record<string, Commit>, one: string, other: string): Commit | undefined {
  const ids = new Set(historyOf(commits, other).map(({ id }) => id));
  return historyOf(commits, one).find(({ id }) => ids.has(id));
}
