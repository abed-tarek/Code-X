import { git } from '../git/commands';
import type { Hub, Repo } from '../git/repo';

/** A small pretend computer for lessons: files kept in memory and a few real
 *  commands. Nothing here touches the student's own files. */
export interface Folder {
  [name: string]: Folder | string;
}

export interface Shell {
  root: Folder;
  /** Names from the root down to the current folder. */
  cwd: string[];
  /** There is room for one repository. */
  repo?: Repo;
  /** The repositories on the pretend GitHub, by address. */
  hub?: Hub;
}

/** What a command does: change something, say something, or both. */
export type Answer = Shell | string | { shell: Shell; output: string };

export interface Result {
  shell: Shell;
  output: string;
  clear?: true;
}

export const HOME = ['home', 'student'];

export const startShell = (home: Folder): Shell => ({ root: { home: { student: home } }, cwd: HOME });

/** Turns a written path into names from the root. ".." at the root stays there, as on a real computer. */
export function resolvePath(path: string, cwd: string[]): string[] {
  const names = path.startsWith('/') ? [] : path === '~' || path.startsWith('~/') ? [...HOME] : [...cwd];
  for (const part of path.replace(/^~/, '').split('/')) {
    if (part === '..') names.pop();
    else if (part !== '' && part !== '.') names.push(part);
  }
  return names;
}

export function find(root: Folder, names: string[]): Folder | string | undefined {
  let node: Folder | string | undefined = root;
  for (const name of names) {
    if (typeof node !== 'object' || !Object.hasOwn(node, name)) return undefined;
    node = node[name];
  }
  return node;
}

/** A copy of the files with one place changed, or removed when there is no node. */
export function change(folder: Folder, [name, ...rest]: string[], node?: Folder | string): Folder {
  const { [name]: old, ...others } = folder;
  if (rest.length > 0) return { ...others, [name]: change(old as Folder, rest, node) };
  return node === undefined ? others : { ...others, [name]: node };
}

export const showPath = (names: string[]) => `/${names.join('/')}`;

/** The current folder as the prompt shows it, with "~" for the home folder. */
export function promptPath(cwd: string[]): string {
  const inHome = HOME.every((name, i) => cwd[i] === name);
  return inHome ? ['~', ...cwd.slice(HOME.length)].join('/') : showPath(cwd);
}

export const isFolder = (node: Folder | string | undefined): node is Folder => typeof node === 'object';

function list(folder: Folder): string {
  return Object.keys(folder).sort().map((name) => (isFolder(folder[name]) ? `${name}/` : name)).join('  ');
}

/** Splits a line at spaces, keeping "quoted names" together. */
const words = (line: string) => [...line.matchAll(/"([^"]*)"|'([^']*)'|[^\s"']+/g)].map((match) => match[1] ?? match[2] ?? match[0]);

type Command = (shell: Shell, args: string[]) => Answer;

const commands: Record<string, Command> = {
  help: () => 'pwd  ls  cd  mkdir  touch  echo  cat  mv  rm  git  clear',

  git,

  pwd: ({ cwd }) => showPath(cwd),

  ls({ root, cwd }, args) {
    const path = args.find((arg) => !arg.startsWith('-'));
    const node = find(root, resolvePath(path ?? '.', cwd));
    if (node === undefined) return `ls: ${path}: No such file or directory`;
    return isFolder(node) ? list(node) : path!;
  },

  cd(shell, [path = '~']) {
    const names = resolvePath(path, shell.cwd);
    const node = find(shell.root, names);
    if (node === undefined) return `cd: no such file or directory: ${path}`;
    return isFolder(node) ? { ...shell, cwd: names } : `cd: not a directory: ${path}`;
  },

  mkdir: (shell, args) =>
    create('mkdir', shell, args, (old) => (old === undefined ? {} : null)),

  // On an existing file, the real command only updates its date.
  touch: (shell, args) => create('touch', shell, args, (old) => old ?? ''),

  echo(shell, args) {
    // One arrow replaces the file, two add a line at its end.
    const arrow = args.findIndex((arg) => arg === '>' || arg === '>>');
    if (arrow === -1) return args.join(' ');
    const path = args[arrow + 1];
    if (!path) return `echo: write a file name after ${args[arrow]}`;
    const text = args.slice(0, arrow).join(' ');
    return create('echo', shell, [path], (old) => (isFolder(old) ? null : args[arrow] === '>>' && old ? `${old}\n${text}` : text));
  },

  cat({ root, cwd }, [path]) {
    if (!path) return 'cat: write the name of a file after cat';
    const node = find(root, resolvePath(path, cwd));
    if (node === undefined) return `cat: ${path}: No such file or directory`;
    return isFolder(node) ? `cat: ${path}: Is a directory` : node;
  },

  mv(shell, [from, to]) {
    if (!from || !to) return 'mv: write the old name, then the new name or folder';
    const source = resolvePath(from, shell.cwd);
    const node = find(shell.root, source);
    if (node === undefined || source.length === 0) return `mv: ${from}: No such file or directory`;
    let target = resolvePath(to, shell.cwd);
    if (isFolder(find(shell.root, target))) target = [...target, source.at(-1)!];
    if (!isFolder(find(shell.root, target.slice(0, -1)))) return `mv: ${to}: No such file or directory`;
    if (contains(source, target)) return `mv: cannot move ${from} into itself`;
    if (contains(source, shell.cwd)) return `mv: ${from}: you are inside this folder`;
    if (isFolder(find(shell.root, target))) return `mv: ${to}: Directory not empty`;
    return { ...shell, root: change(change(shell.root, source), target, node) };
  },

  rm(shell, args) {
    const everything = args.some((arg) => /^-\w*r/i.test(arg));
    const paths = args.filter((arg) => !arg.startsWith('-'));
    if (paths.length === 0) return 'rm: write the name of a file after rm';
    let { root } = shell;
    for (const path of paths) {
      const names = resolvePath(path, shell.cwd);
      const node = find(root, names);
      if (node === undefined) return `rm: ${path}: No such file or directory`;
      if (isFolder(node) && !everything) return `rm: ${path}: is a directory`;
      if (contains(names, shell.cwd)) return `rm: ${path}: you are inside this folder`;
      root = change(root, names);
    }
    return { ...shell, root };
  },
};

// Windows PowerShell has no touch. Its short name for "new item" does the same job.
commands.ni = commands.touch;

const contains = (outer: string[], inner: string[]) => outer.every((name, i) => inner[i] === name);

/** Puts something new at every path. The callback returns null when the place is taken. */
function create(command: string, shell: Shell, paths: string[], make: (old: Folder | string | undefined) => Folder | string | null): Shell | string {
  if (paths.length === 0) return `${command}: write a name after ${command}`;
  let { root } = shell;
  for (const path of paths) {
    const names = resolvePath(path, shell.cwd);
    if (!isFolder(find(root, names.slice(0, -1)))) return `${command}: ${path}: No such file or directory`;
    const node = names.length === 0 ? null : make(find(root, names));
    if (node === null) return `${command}: ${path}: File exists`;
    root = change(root, names, node);
  }
  return { ...shell, root };
}

export function run(shell: Shell, line: string): Result {
  const [name, ...args] = words(line);
  if (name === undefined) return { shell, output: '' };
  if (name === 'clear') return { shell, output: '', clear: true };
  if (!Object.hasOwn(commands, name)) return { shell, output: `command not found: ${name}` };
  const result = commands[name](shell, args);
  if (typeof result === 'string') return { shell, output: result };
  return 'output' in result ? result : { shell: result, output: '' };
}

/** What the Tab key does: finishes the last name in the line, if only one name fits. */
export function complete({ root, cwd }: Shell, line: string): string | null {
  const last = /[^\s"']+$/.exec(line)?.[0];
  if (!last || last === line) return null;
  const slash = last.lastIndexOf('/') + 1;
  const folder = find(root, resolvePath(last.slice(0, slash) || '.', cwd));
  if (!isFolder(folder)) return null;
  const start = last.slice(slash);
  const fits = Object.keys(folder).filter((name) => name.startsWith(start));
  if (start === '' || fits.length !== 1) return null;
  const ending = fits[0].slice(start.length) + (isFolder(folder[fits[0]]) ? '/' : '');
  return ending ? line + ending : null;
}
