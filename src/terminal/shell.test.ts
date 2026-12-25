import { describe, expect, it } from 'vitest';
import { complete, find, promptPath, resolvePath, run, showPath, startShell, type Shell } from './shell';

const home = { projects: { site: { 'index.html': '<h1>Hi</h1>' } }, 'notes.txt': 'milk' };

/** Runs every line and returns the last output with the final state. */
function type(...lines: string[]): { output: string; shell: Shell } {
  let shell = startShell(home);
  let output = '';
  for (const line of lines) ({ shell, output } = run(shell, line));
  return { shell, output };
}

describe('paths', () => {
  it.each([
    ['images/cake.jpg', '/site/images/cake.jpg'],
    ['./a', '/site/a'],
    ['../b', '/b'],
    ['../../../b', '/b'],
    ['/c', '/c'],
    ['~/d', '/home/student/d'],
  ])('%s leads to %s', (path, expected) => {
    expect(showPath(resolvePath(path, ['site']))).toBe(expected);
  });

  it('does not find names every object has', () => {
    expect(find(home, ['constructor'])).toBeUndefined();
    expect(type('constructor').output).toBe('command not found: constructor');
  });
});

describe('commands', () => {
  it('moves around', () => {
    expect(type('pwd').output).toBe('/home/student');
    expect(type('cd projects/site', 'pwd').output).toBe('/home/student/projects/site');
    expect(type('cd projects/site', 'cd ..', 'ls').output).toBe('site/');
    expect(promptPath(type('cd projects').shell.cwd)).toBe('~/projects');
    expect(promptPath(type('cd /').shell.cwd)).toBe('/');
    expect(type('cd projects', 'cd', 'ls').output).toBe('notes.txt  projects/');
  });

  it('makes, writes, reads, moves and removes', () => {
    expect(type('mkdir a', 'touch a/b.txt', 'ls a').output).toBe('b.txt');
    expect(type('echo "buy  eggs" > list.txt', 'cat list.txt').output).toBe('buy  eggs');
    expect(type('touch notes.txt', 'cat notes.txt').output).toBe('milk');
    expect(type('mv notes.txt projects', 'ls projects').output).toBe('notes.txt  site/');
    expect(type('mv notes.txt old.txt', 'cat old.txt').output).toBe('milk');
    expect(type('rm notes.txt', 'ls').output).toBe('projects/');
    expect(type('rm -r projects', 'ls').output).toBe('notes.txt');
  });

  it.each([
    ['cd nowhere', 'cd: no such file or directory: nowhere'],
    ['cd notes.txt', 'cd: not a directory: notes.txt'],
    ['cat projects', 'cat: projects: Is a directory'],
    ['mkdir projects', 'mkdir: projects: File exists'],
    ['mkdir a/b', 'mkdir: a/b: No such file or directory'],
    ['touch notes.txt/a', 'touch: notes.txt/a: No such file or directory'],
    ['echo a > projects', 'echo: projects: File exists'],
    ['rm projects', 'rm: projects: is a directory'],
    ['rm -r /home', 'rm: /home: you are inside this folder'],
    ['mv projects projects/site', 'mv: cannot move projects into itself'],
    ['mv projects projects', 'mv: cannot move projects into itself'],
    ['mv nothing a', 'mv: nothing: No such file or directory'],
    ['LS', 'command not found: LS'],
  ])('%s explains the problem and changes nothing', (line, message) => {
    const { shell, output } = type(line);
    expect(output).toBe(message);
    expect(shell).toEqual(startShell(home));
  });

  it('leaves the starting files alone', () => {
    type('rm -r projects', 'touch new.txt');
    expect(Object.keys(home)).toEqual(['projects', 'notes.txt']);
  });
});

describe('the Tab key', () => {
  it.each([
    ['cd pro', 'cd projects/'],
    ['cat projects/site/in', 'cat projects/site/index.html'],
    ['cat x', null],
    ['cd ', null],
    ['pw', null],
  ])('%s becomes %s', (line, expected) => {
    expect(complete(startShell(home), line)).toBe(expected);
  });
});
