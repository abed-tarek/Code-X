// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { loadLesson } from '../data/lessons';
import { frontendStages } from '../data/curriculum';
import { drawHistory } from './graph';
import { lineChanges, mergeLines } from './lines';
import { openScene, perform, publishedSite } from './scene';
import { run, startShell, type Shell } from '../terminal/shell';
import { mergePull, openPull } from './commands';
import { makeCommit, tipOf, type Hub } from './repo';

const url = 'https://github.com/mona/menu';
const first = makeCommit('Start', 'Mona', [], { 'menu.txt': 'koshari' });
const hub: Hub = { [url]: { commits: { [first.id]: first }, branches: { main: first.id }, later: { message: 'Add tea', author: 'Mona', files: { 'drinks.txt': 'tea' } } } };

function type(start: Shell, ...lines: string[]) {
  let shell = start;
  let output = '';
  for (const line of lines) ({ shell, output } = run(shell, line));
  return { shell, output };
}

const empty = () => startShell({ site: { 'index.html': 'one' }, 'secret.txt': 'x' });
const begun = () => type(empty(), 'cd site', 'git init', 'git add .', 'git commit -m "First page"').shell;

describe('commits', () => {
  it('need a repository, a staged change and a message', () => {
    expect(type(empty(), 'git status').output).toMatch(/not a git repository/);
    expect(type(empty(), 'cd site', 'git init', 'git status').output).toMatch(/No commits yet[\s\S]*Untracked files:\n {4}index.html/);
    expect(type(empty(), 'cd site', 'git init', 'git commit -m a').output).toMatch(/no changes added/);
    expect(type(empty(), 'cd site', 'git init', 'git add .', 'git commit').output).toMatch(/empty commit message/);
    expect(type(empty(), 'cd site', 'git init', 'git add .', 'git commit -m First page').output).toMatch(/quotes/);
    expect(type(begun(), 'git status').output).toBe('On branch main\nnothing to commit, working tree clean');
    expect(type(begun(), 'cd ..', 'git status').output).toMatch(/not a git repository/);
  });

  it('keep what was staged, not what came later', () => {
    const { shell } = type(begun(), 'echo two > index.html', 'git add index.html', 'echo three > index.html', 'git commit -m Two');
    expect(tipOf(shell.repo!)!.files).toEqual({ 'index.html': 'two' });
    expect(type(shell, 'git diff').output).toBe('--- index.html\n-two\n+three');
    expect(type(shell, 'git restore index.html', 'cat index.html').output).toBe('two');
    expect(type(shell, 'git add .', 'git restore --staged index.html', 'git status').output).toMatch(/not staged for commit:\n {4}modified: {3}index.html/);
    expect(type(shell, 'git log --oneline').output).toMatch(/^\w{7} \(HEAD -> main\) Two\n\w{7} First page$/);
  });

  it('know deleted and ignored files', () => {
    expect(type(begun(), 'rm index.html', 'git add index.html', 'git status').output).toMatch(/deleted: {4}index.html/);
    const ignoring = type(begun(), 'echo "node_modules/" > .gitignore', 'echo "*.log" >> .gitignore', 'mkdir node_modules', 'touch node_modules/a.js', 'touch b.log', 'git status');
    expect(ignoring.output).toMatch(/Untracked files:\n {4}\.gitignore$/);
    expect(type(ignoring.shell, 'git add b.log').output).toMatch(/ignored/);
    expect(type(begun(), 'git add nothing.txt').output).toMatch(/did not match/);
  });
});

describe('branches', () => {
  const branched = () => type(begun(), 'git switch -c dark', 'echo dark > style.css', 'git add .', 'git commit -m Dark').shell;

  it('change the folder', () => {
    expect(type(branched(), 'ls').output).toBe('index.html  style.css');
    expect(type(branched(), 'git switch main', 'ls').output).toBe('index.html');
    expect(type(branched(), 'git branch').output).toBe('* dark\n  main');
    expect(type(branched(), 'git switch nowhere').output).toMatch(/invalid reference/);
  });

  it('take unsaved changes along, unless they are in the way', () => {
    expect(type(branched(), 'echo new > index.html', 'git switch main', 'cat index.html').output).toBe('new');
    expect(type(branched(), 'echo new > style.css', 'git switch main').output).toMatch(/would be overwritten/);
  });

  it('are merged, by moving forward or with a commit', () => {
    const forward = type(branched(), 'git switch main', 'git merge dark');
    expect(forward.output).toMatch(/Fast-forward/);
    expect(type(forward.shell, 'git branch -d dark').output).toMatch(/Deleted/);
    const both = type(branched(), 'git switch main', 'echo two > index.html', 'git commit -am Two', 'git merge dark').shell;
    expect(tipOf(both.repo!)).toMatchObject({ message: "Merge branch 'dark'", files: { 'index.html': 'two', 'style.css': 'dark' } });
    expect(tipOf(both.repo!)!.parents).toHaveLength(2);
    expect(type(branched(), 'git switch main', 'git branch -d dark').output).toMatch(/not fully merged/);
  });

  it('stop at conflicts until they are solved', () => {
    const stopped = type(begun(), 'git switch -c red', 'echo red > index.html', 'git commit -am Red', 'git switch main', 'echo blue > index.html', 'git commit -am Blue', 'git merge red');
    expect(stopped.output).toMatch(/CONFLICT.*index.html/);
    expect(type(stopped.shell, 'cat index.html').output).toBe('<<<<<<< HEAD\nblue\n=======\nred\n>>>>>>> red');
    expect(type(stopped.shell, 'git commit -m Done').output).toMatch(/unmerged files/);
    const solved = type(stopped.shell, 'echo purple > index.html', 'git add index.html', 'git commit').shell;
    expect(tipOf(solved.repo!)).toMatchObject({ message: "Merge branch 'red'", files: { 'index.html': 'purple' } });
    expect(type(stopped.shell, 'git merge --abort', 'cat index.html').output).toBe('blue');
  });
});

describe('GitHub', () => {
  const cloned = () => type({ ...startShell({}), hub }, `git clone ${url}.git`, 'cd menu').shell;

  it('gives a copy, takes commits, and gives what is new', () => {
    const pushed = type(cloned(), 'echo falafel > menu.txt', 'git commit -am Falafel', 'git push');
    expect(pushed.output).toMatch(/main -> main/);
    expect(type(pushed.shell, 'git pull', 'ls').output).toBe('drinks.txt  menu.txt');
    const apart = type(pushed.shell, 'echo fish > menu.txt', 'git commit -am Fish', 'git push');
    expect(apart.output).toMatch(/rejected/);
    expect(type(apart.shell, 'git pull').output).toMatch(/divergent/);
    expect(type(apart.shell, 'git pull --no-rebase', 'git push').output).toMatch(/main -> main/);
  });

  it('wants to know where a new repository or branch belongs', () => {
    expect(type(begun(), 'git push').output).toMatch(/origin/);
    const own: Hub = { [url]: { commits: {}, branches: {} } };
    const linked = type({ ...begun(), hub: own }, `git remote add origin ${url}.git`, 'git push');
    expect(linked.output).toMatch(/git push -u origin main/);
    expect(type(linked.shell, 'git push -u origin main', 'git push').output).toBe('Everything up-to-date');
    expect(type(begun(), 'git clone https://github.com/no/no').output).toMatch(/room for one/);
  });

  it('merges a pull request', () => {
    const { shell } = type(cloned(), 'git switch -c soup', 'echo soup > soup.txt', 'git add .', 'git commit -m Soup', 'git push -u origin soup');
    const merged = mergePull(openPull(shell, url, 'soup'), url);
    expect(type(merged, 'git switch main', 'git pull', 'ls').output).toBe('menu.txt  soup.txt');
    expect(type(merged, 'git switch main', 'git pull', 'git branch -d soup').output).toMatch(/Deleted/);
  });
});

describe('lines', () => {
  it('shows what changed', () => {
    expect(lineChanges('a\nb\nc', 'a\nx\nc\nd')).toEqual([' a', '-b', '+x', ' c', '+d']);
    expect(lineChanges('', 'a')).toEqual(['+a']);
    expect(lineChanges('a')).toEqual(['-a']);
  });

  it('joins changes in different places, and marks only the lines in question', () => {
    expect(mergeLines('a\nb\nc', 'A\nb\nc', 'a\nb\nc\nd', 'x')).toEqual({ text: 'A\nb\nc\nd', conflict: false });
    expect(mergeLines('a\nb\nc', 'a\nc', 'a\nb\nC', 'x').conflict).toBe(true);
    expect(mergeLines('a\nb\nc', 'a\n1\nc', 'a\n2\nc', 'x')).toEqual({ text: 'a\n<<<<<<< HEAD\n1\n=======\n2\n>>>>>>> x\nc', conflict: true });
    expect(mergeLines('a\nb', 'a\nz', 'a\nz', 'x')).toEqual({ text: 'a\nz', conflict: false });
  });
});

describe('the drawing', () => {
  it('gives each branch a column, and keeps it after the branch is deleted', () => {
    const { repo } = type(begun(), 'git switch -c dark', 'echo dark > style.css', 'git add .', 'git commit -m Dark', 'git switch main', 'echo two > index.html', 'git commit -am Two', 'git merge dark', 'git branch -d dark').shell;
    const rows = drawHistory(repo!.commits, [repo!.branches.main]);
    expect(rows.map(({ commit, lane }) => [commit.message, lane])).toEqual([["Merge branch 'dark'", 0], ['Dark', 1], ['Two', 0], ['First page', 0]]);
  });
});

describe('a published site', () => {
  it('needs index.html and exact names', () => {
    expect(publishedSite({ 'home.html': 'x' }, 'cakes')).toEqual({ broken: [] });
    const html = '<link rel="stylesheet" href="/style.css"><img src="Cake.jpg">';
    expect(publishedSite({ 'index.html': html, 'style.css': '', 'cake.jpg': '' }, 'cakes').broken).toEqual(['/style.css', 'Cake.jpg']);
    expect(publishedSite({ 'index.html': html.replace('/style', '/cakes/style'), 'style.css': '', 'Cake.jpg': '' }, 'cakes').broken).toEqual([]);
  });
});

describe('the Git exercises', () => {
  const lessons = frontendStages.find(({ id }) => id === 'git')!.lessons;

  it.each(lessons.map(({ id }) => id))('%s starts with nothing done and can be solved', async (id) => {
    const { exercise } = await loadLesson(id);
    if (exercise.type !== 'git') throw new Error('Expected a Git exercise');
    let shell = openScene(exercise);
    const reached = exercise.goals.map((goal) => goal.test(shell, ''));
    expect(reached).toEqual(exercise.goals.map(() => false));
    const order: number[] = [];
    for (const act of exercise.solution) {
      shell = perform(shell, act, exercise.github);
      exercise.goals.forEach((goal, i) => {
        if (order.includes(i) || !goal.test(shell, typeof act === 'string' ? act : '')) return;
        order.push(i);
      });
    }
    expect(order).toEqual(exercise.goals.map((_, i) => i));
  });

  it('do not count a saved password', async () => {
    const { exercise } = await loadLesson('git-basics');
    if (exercise.type !== 'git') throw new Error('Expected a Git exercise');
    const { shell } = type(openScene(exercise), 'git init', 'git add .', 'git commit -m All', 'rm passwords.txt', 'git add .', 'git commit -m Gone');
    expect(exercise.goals.map((goal) => goal.test(shell, ''))).toEqual([true, false, false, false]);
  });
});
