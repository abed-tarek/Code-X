import type { CSSProperties, ReactNode } from 'react';
import type { ToneName } from '../src/art/iso';
import { Code, type CodeLine } from './code';
import { ease, glide, Show, type Moment } from './kit';

// A program that runs line by line, for the videos about programming.

/** What a name holds: values, each from a line of the narrator or a second on. */
export interface Holder {
  name: string;
  tone: ToneName;
  values: [value: string, at: string | number][];
}

export interface ProgramProps {
  m: Moment;
  lines: (string | CodeLine)[];
  /** Which line the computer is at, counted from 1, when the narrator says something. 0 is none. */
  at?: [id: string, line: number, mark?: 'on' | 'bad' | 'good'][];
  holders?: Holder[];
  prints?: [text: string, at: string | number, bad?: boolean][];
  /** Lines of the output that fit. */
  rows?: number;
  aside?: ReactNode;
}

export function Program({ m, lines, at = [], holders = [], prints = [], rows = 2, aside }: ProgramProps) {
  const when = (at: string | number) => (typeof at === 'number' ? at : m.start(at));
  const now = at.findLast(([id]) => m.t > m.start(id) - 0.1);
  // Everything has to fit above the caption.
  const output = prints.length > 0 ? rows * 62 + 74 : 0;
  const line = Math.min(80, (670 - output) / lines.length);
  const printed = prints.filter(([, from]) => m.t >= when(from));
  return (
    <div className={holders.length || aside ? 'program-scene' : 'program-scene alone'} dir="ltr">
      <div className="panel" style={{ '--line': `${line}px` } as CSSProperties}>
        <Code
          t={m.t}
          language="javascript"
          lines={lines.map((line, i) => ({ mark: now?.[1] === i + 1 && (now[2] ?? 'on'), ...(typeof line === 'string' ? { code: line } : line) }))}
        />
      </div>
      {prints.length > 0 && (
        <div className="printed" style={{ height: output }}>
          <span>Output</span>
          {printed.slice(-rows).map(([text, from, bad], i) => <p key={`${i}${text}`} className={bad ? 'bad' : undefined} style={{ opacity: ease(m.t, when(from), 0.25) }}>{text}</p>)}
        </div>
      )}
      <div className="holders">
        {aside}
        {holders.map(({ name, tone, values }) => {
          const known = values.filter(([, from]) => m.t >= when(from));
          const newest = known[known.length - 1];
          const appear = ease(m.t, when(values[0][1]) - 0.3);
          const drop = newest ? ease(m.t, when(newest[1]), 0.45) : 0;
          return (
            <div key={name} className={`holder ${tone}`} style={{ opacity: appear, transform: `translateY(${(1 - appear) * 40}px)` }}>
              <b>{name}</b>
              <strong style={{ opacity: drop, transform: `translateY(${(1 - drop) * -70}px)`, fontSize: newest && newest[0].length > 6 ? 50 : undefined }}>{newest?.[0]}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export interface ChoiceCard {
  at: string | number;
  tone: ToneName;
  title: string;
  code?: string;
  text?: string;
  /** What comes out, in large letters. */
  result?: string;
  resultAt?: string | number;
}

/** Two to four cards next to each other. */
export function Cards({ m, cards, heading }: { m: Moment; cards: ChoiceCard[]; heading?: string }) {
  const when = (at: string | number) => (typeof at === 'number' ? at : m.start(at));
  return (
    <div className="cards-scene" dir="ltr">
      {heading && <h2>{heading}</h2>}
      <div style={{ gridTemplateColumns: `repeat(${cards.length}, 1fr)` }}>
        {cards.map(({ at, tone, title, code, text, result, resultAt = at }) => (
          <Show key={title} t={m.t} at={when(at) - 0.1}>
            <div className={`choice ${tone}`}>
              <h3>{title}</h3>
              {code && <pre>{code}</pre>}
              {text && <p>{text}</p>}
              {result && <strong style={{ opacity: ease(m.t, when(resultAt), 0.3) }}>{result}</strong>}
            </div>
          </Show>
        ))}
      </div>
    </div>
  );
}

/** Goes from 0 to `length` in whole steps between two moments. */
export const steps = (t: number, from: number, to: number, length: number) => Math.round(glide(t, from, to - from) * length);
