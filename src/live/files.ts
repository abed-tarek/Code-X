import { Prism } from 'prism-react-renderer';

/** One JavaScript file of a small project. The first file is the one the page loads. */
export interface SourceFile {
  name: string;
  code: string;
}

interface Piece {
  type: string;
  text: string;
}

type Token = ReturnType<typeof Prism.tokenize>[number];

const textOf = (token: Token | Token[]): string => {
  if (typeof token === 'string') return token;
  return Array.isArray(token) ? token.map(textOf).join('') : textOf(token.content);
};

/** The code in pieces, so that words in text and comments are not taken for code. */
const piecesOf = (code: string): Piece[] =>
  Prism.tokenize(code, Prism.languages.javascript).map((token) => ({ type: typeof token === 'string' ? '' : token.type, text: textOf(token) }));

const isBlank = ({ type, text }: Piece) => type === 'comment' || !text.trim();

/**
 * Makes every counting and "while" loop ask for permission in each round. A page
 * can't be stopped from outside, so a loop that never ends has to stop itself.
 * Nothing moves to another line.
 */
export function guardLoops(code: string): string {
  const pieces = piecesOf(code);
  const out = pieces.map(({ text }) => text);
  pieces.forEach((piece, i) => {
    if (piece.type !== 'keyword' || (piece.text !== 'while' && piece.text !== 'for')) return;
    let start = i + 1;
    while (pieces[start] && isBlank(pieces[start])) start += 1;
    if (pieces[start]?.text !== '(') return;
    let depth = 0;
    let end = start;
    const parts: number[] = [];
    for (; end < pieces.length; end += 1) {
      const { type, text } = pieces[end];
      if (type !== 'punctuation') continue;
      if ('([{'.includes(text)) depth += 1;
      if (')]}'.includes(text)) depth -= 1;
      if (depth === 0) break;
      if (depth === 1 && text === ';') parts.push(end);
    }
    // Something is missing. The browser will say so.
    if (end === pieces.length) return;
    if (piece.text === 'while') {
      out[start] += 'codexTick() && (';
      out[end] = `)${out[end]}`;
    } else if (parts.length === 2) {
      const [from, to] = parts;
      const empty = pieces.slice(from + 1, to).every(isBlank);
      out[from] += empty ? ' codexTick()' : ' codexTick() && (';
      if (!empty) out[to] = `)${out[to]}`;
    }
  });
  return out.join('');
}

/** The other files this one asks for, with the line of each. */
function requests(pieces: Piece[]) {
  const found: { piece: number; path: string; line: number }[] = [];
  let line = 1;
  pieces.forEach((piece, i) => {
    if (piece.type === 'string') {
      let before = i - 1;
      while (pieces[before] && isBlank(pieces[before])) before -= 1;
      // import(...) has a bracket in between.
      if (pieces[before]?.text === '(') before -= 1;
      if (['from', 'import'].includes(pieces[before]?.text)) found.push({ piece: i, path: piece.text.slice(1, -1), line });
    }
    line += piece.text.split('\n').length - 1;
  });
  return found;
}

/** The name by which the browser finds a file of the project. */
export const placeOf = (name: string) => `codex/${name}`;

/** The file that a path means. In TypeScript, the ending may be left out. */
const fileAt = (path: string, names: string[]) => {
  const name = path.replace(/^\.\//, '');
  return path.startsWith('./') ? names.find((item) => item === name || item.replace(/\.tsx?$/, '') === name) : undefined;
};

/** Points "./prices.js" to our copy of that file. */
export function linkFiles(code: string, names: string[]): string {
  const pieces = piecesOf(code);
  const out = pieces.map(({ text }) => text);
  for (const { piece, path } of requests(pieces)) {
    const name = fileAt(path, names);
    if (name) out[piece] = `'${placeOf(name)}'`;
  }
  return out.join('');
}

export interface Missing {
  /** The path that leads nowhere. */
  path: string;
  file: string;
  line: number;
}

/** The first import of a file that doesn't exist. */
export function missingFile(files: SourceFile[]): Missing | undefined {
  const names = files.map(({ name }) => name);
  for (const file of files) {
    for (const { path, line } of requests(piecesOf(file.code))) {
      if (path.startsWith('./') && !fileAt(path, names)) return { path, file: file.name, line };
    }
  }
}
