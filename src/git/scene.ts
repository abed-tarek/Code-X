import { change, find, isFolder, resolvePath, run, startShell, type Folder, type Shell } from '../terminal/shell';
import { mergePull, openPull, publishSite } from './commands';
import { historyOf, type Files, type Hub } from './repo';

/** Something a student can do: type a command, write a file, or press a button on the pretend GitHub. */
export type Act = string | { file: string; text: string } | { press: 'open' | 'merge' | 'publish' };

export interface GitScene {
  /** What is in the home folder. */
  files: Folder;
  hub?: Hub;
  /** The address of the repository to show on the pretend GitHub. */
  github?: string;
  /** What happened before the student arrives. */
  start?: Act[];
  /** Offer to publish the repository as a website. */
  pages?: true;
}

export function writeFile(shell: Shell, names: string[], text: string): Shell {
  return isFolder(find(shell.root, names.slice(0, -1))) ? { ...shell, root: change(shell.root, names, text) } : shell;
}

export function perform(shell: Shell, act: Act, url = ''): Shell {
  if (typeof act === 'string') return run(shell, act).shell;
  if ('file' in act) return writeFile(shell, resolvePath(act.file, shell.cwd), act.text);
  if (act.press === 'publish') return publishSite(shell, url);
  if (act.press === 'merge') return mergePull(shell, url);
  return openPull(shell, url, waitingBranch(shell, url)!);
}

export function openScene({ files, hub, github, start = [] }: GitScene): Shell {
  return start.reduce<Shell>((shell, act) => perform(shell, act, github), { ...startShell(files), hub });
}

/** A pushed branch with something new that has no open pull request yet. */
export function waitingBranch({ hub }: Shell, url: string): string | undefined {
  const there = hub?.[url];
  if (!there?.branches.main || (there.pull && !there.pull.merged)) return undefined;
  const merged = new Set(historyOf(there.commits, there.branches.main).map(({ id }) => id));
  return Object.keys(there.branches).find((name) => !merged.has(there.branches[name]));
}

export interface PublishedSite {
  /** The finished page, or undefined when there is no index.html. */
  page?: string;
  /** Addresses in the page that lead nowhere. */
  broken: string[];
}

/** What a visitor of the published website gets. The server is strict about
 *  capital letters, and the site lives in a folder with the repository's name. */
export function publishedSite(files: Files, name: string): PublishedSite {
  const html = files['index.html'];
  if (html === undefined) return { broken: [] };
  const page = new DOMParser().parseFromString(html, 'text/html');
  const broken: string[] = [];
  const fileAt = (address: string) => {
    const text = files[address.replace(/^\.\//, '').replace(`/${name}/`, '')];
    if (text === undefined) broken.push(address);
    return text;
  };
  for (const link of page.querySelectorAll('link[rel="stylesheet"]')) {
    const css = fileAt(link.getAttribute('href') ?? '');
    const style = page.createElement('style');
    style.textContent = css ?? '';
    link.replaceWith(style);
  }
  for (const image of page.querySelectorAll('img')) {
    const found = fileAt(image.getAttribute('src') ?? '') !== undefined;
    image.setAttribute('src', found ? PHOTO : 'data:,');
  }
  return { page: `<!doctype html>${page.documentElement.outerHTML}`, broken };
}

/** Stands in for every photo, as the pretend computer only keeps text. */
const PHOTO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#ffd873"/><circle cx="160" cy="104" r="62" fill="#fff"/><circle cx="160" cy="104" r="46" fill="#c8733a"/><path d="M128 92q32-34 64 0-10 34-32 34t-32-34" fill="#f3e2b8"/><path d="M142 92q18-16 36 0" fill="none" stroke="#a93614" stroke-width="7" stroke-linecap="round"/></svg>')}`;
