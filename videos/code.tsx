import { Highlight } from 'prism-react-renderer';
import type { ReactNode } from 'react';
import { codeTheme } from '../src/components/CodeBlock';
import { Icon } from '../src/components/Icon';
import { ease, type Moment } from './kit';

// Code, files and a terminal, for the videos that show real tools. They are
// written from left to right in every language.

/** Part of a text, as if somebody were typing it. */
export const typed = (text: string, t: number, at: number, speed = 16) => text.slice(0, Math.max(0, Math.floor((t - at) * speed)));
/** When `typed` has finished. */
export const typedBy = (text: string, at: number, speed = 16) => at + text.length / speed;

/** True while one of the lines of the narrator is spoken, and shortly after. */
export const during = (m: Moment, first: string, last = first) => m.t > m.start(first) - 0.1 && m.t < m.end(last) + 0.35;

export interface CodeLine {
  code: string;
  /** Seconds at which the line appears. */
  at?: number;
  mark?: 'on' | 'bad' | 'good' | false;
}

export function Code({ t, lines, language = 'markup', first = 1, plain = false }: { t: number; lines: CodeLine[]; language?: string; first?: number; plain?: boolean }) {
  return (
    <Highlight code={lines.map(({ code }) => code || ' ').join('\n')} language={plain ? 'text' : language} theme={codeTheme}>
      {({ tokens, getTokenProps }) => (
        <div className="lines" dir="ltr">
          {tokens.map((line, i) => (
            <div key={i} className={lines[i].mark ? `line ${lines[i].mark}` : 'line'} style={{ opacity: lines[i].at === undefined ? 1 : ease(t, lines[i].at, 0.35) }}>
              <i>{i + first}</i>
              <span>{line.map((token, j) => <span key={j} {...getTokenProps({ token })} />)}</span>
            </div>
          ))}
        </div>
      )}
    </Highlight>
  );
}

export interface FileRow {
  name: string;
  depth?: number;
  folder?: boolean;
  at?: number;
  mark?: 'on' | 'goal' | false;
}

export const Files = ({ t, rows }: { t: number; rows: FileRow[] }) => (
  <div className="tree" dir="ltr">
    {rows.map(({ name, depth = 0, folder, at = -9, mark }) => {
      const come = ease(t, at, 0.45);
      return (
        <div key={`${depth}${name}`} className={`row ${folder ? 'folder' : name.split('.').pop()} ${mark || ''}`} style={{ marginInlineStart: `${depth * 1.6}em`, opacity: come, transform: `translateX(${(come - 1) * 40}px)` }}>
          <Icon name={folder ? 'folder' : 'file'} size={44} /> {name}
        </div>
      );
    })}
  </div>
);

/** The window of a code editor. */
export const Editor = ({ files, tab, unsaved = false, glow, children }: { files: ReactNode; tab: string; unsaved?: boolean; glow?: 'files' | 'text' | 'tab' | false; children: ReactNode }) => (
  <div className="editor" dir="ltr">
    <div className={glow === 'files' ? 'editor-files glow' : 'editor-files'}>{files}</div>
    <div className="editor-main">
      <div className="editor-tabs"><span className={glow === 'tab' ? 'glow' : undefined}>{tab} <b className={unsaved ? 'dot' : undefined}>{unsaved ? '' : '×'}</b></span></div>
      <div className={glow === 'text' ? 'editor-text glow' : 'editor-text'}>{children}</div>
    </div>
  </div>
);

export interface Entry {
  /** The folder in front of the `$`. */
  place: string;
  command: string;
  at: number;
  answer?: ReactNode;
  speed?: number;
  /** For a line that is not simply typed: what it says at a moment, and when Enter is pressed. */
  text?: (t: number) => string;
  enter?: number;
}

const ANSWER = 0.35;
/** When the answer to a command appears. */
export const answered = ({ command, at, speed, enter }: Entry) => (enter ?? typedBy(command, at, speed ?? 9)) + ANSWER;

/** A terminal in which commands are typed. Old lines move up when it is full. */
export function Terminal({ t, entries, rows = 9, rest }: { t: number; entries: Entry[]; rows?: number; rest: string }) {
  let height = 0;
  const lines: ReactNode[] = [];
  const prompt = (place: string, text: string, key: string) => <p key={key}><b>{place}</b> <u>$</u> {text}{key === 'last' && <s style={{ opacity: Math.floor(t * 2) % 2 ? 0 : 1 }} />}</p>;
  const started = entries.filter((entry) => t >= entry.at);
  for (const [i, entry] of started.entries()) {
    const done = t >= answered(entry);
    lines.push(prompt(entry.place, done ? entry.command : entry.text?.(t) ?? typed(entry.command, t, entry.at, entry.speed ?? 9), done || i < started.length - 1 ? `c${i}` : 'last'));
    height += 1;
    if (done && entry.answer) {
      lines.push(<p key={`a${i}`} className="answer">{entry.answer}</p>);
      height += 1;
    }
  }
  const newest = started[started.length - 1];
  if (!newest || t >= answered(newest)) {
    lines.push(prompt(entries[started.length]?.place ?? rest, '', 'last'));
    height += 1;
  }
  return (
    <div className="term" dir="ltr" style={{ height: rows * 68 + 60 }}>
      <div style={{ transform: `translateY(${Math.min(0, rows - height) * 68}px)` }}>{lines}</div>
    </div>
  );
}
