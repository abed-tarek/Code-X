import { useRef, useState } from 'react';
import { site } from '../data/site';
import type { TerminalExercise } from '../data/types';
import { useI18n } from '../i18n';
import { complete, promptPath, run, startShell, type Folder, type Shell } from '../terminal/shell';
import { Goals } from './Goals';

interface Entry {
  path: string;
  line: string;
  output: string;
}

const Prompt = ({ path }: { path: string }) => (
  <span className="prompt"><span>{path}</span> $</span>
);

/** A working terminal on a pretend computer, which can be put back as it was. */
function Terminal({ files, onRun }: { files: Folder; onRun?: (shell: Shell, line: string) => void }) {
  const { t } = useI18n();
  const [attempt, setAttempt] = useState(0);
  const [shell, setShell] = useState(() => startShell(files));
  return (
    <>
      <Screen
        key={attempt}
        shell={shell}
        onRun={(next, line) => {
          setShell(next);
          onRun?.(next, line);
        }}
      />
      <button
        type="button"
        className="terminal-reset"
        onClick={() => {
          setShell(startShell(files));
          setAttempt(attempt + 1);
        }}
      >
        {t('terminalReset')}
      </button>
    </>
  );
}

/** What has been typed and answered. The computer itself belongs to whoever shows the screen. */
export function Screen({ shell, onRun }: { shell: Shell; onRun: (shell: Shell, line: string) => void }) {
  const { t } = useI18n();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [line, setLine] = useState('');
  // Every line typed so far, and how far back the up arrow has gone.
  const [typed, setTyped] = useState<string[]>([]);
  const [back, setBack] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const recall = (steps: number) => {
    const next = Math.min(Math.max(steps, 0), typed.length);
    setBack(next);
    setLine(next === 0 ? '' : typed[typed.length - next]);
  };

  const enter = () => {
    const result = run(shell, line);
    setEntries(result.clear ? [] : [...entries, { path: promptPath(shell.cwd), line, output: result.output }]);
    if (line.trim()) setTyped([...typed, line]);
    setBack(0);
    setLine('');
    onRun(result.shell, line.trim());
    requestAnimationFrame(() => screen.current?.scrollTo({ top: screen.current.scrollHeight }));
  };

  return (
    <div className="terminal" dir="ltr" ref={screen} onClick={() => {
      // Selecting text to copy must not be undone by moving the focus.
      if (window.getSelection()?.isCollapsed) input.current?.focus({ preventScroll: true });
    }}>
      <div role="log">
        {entries.map((entry, i) => (
          <div key={i}>
            <Prompt path={entry.path} /> {entry.line}
            {entry.output && <p>{entry.output}</p>}
          </div>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          enter();
        }}
      >
        <Prompt path={promptPath(shell.cwd)} />
        <input
          ref={input}
          value={line}
          aria-label={t('terminalInput')}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          onChange={(event) => setLine(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
              event.preventDefault();
              recall(back + (event.key === 'ArrowUp' ? 1 : -1));
            } else if (event.key === 'Tab' && !event.shiftKey) {
              // With nothing to finish, Tab moves on through the page as usual.
              const finished = complete(shell, line);
              if (finished === null) return;
              event.preventDefault();
              setLine(finished);
            }
          }}
        />
        <button type="submit">{t('terminalRun')}</button>
      </form>
    </div>
  );
}

export const TerminalFigure = () => (
  <figure className="figure">
    <Terminal files={{ projects: { recipes: site }, 'notes.txt': 'Buy flour and eggs.' }} />
  </figure>
);

export function TerminalTask({ exercise, onDone }: { exercise: TerminalExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const [reached, setReached] = useState<number[]>([]);
  const solved = reached.length === exercise.goals.length;
  return (
    <>
      <Terminal
        files={exercise.files}
        onRun={(shell, line) => {
          const now = exercise.goals.flatMap((goal, i) => (reached.includes(i) || goal.test(shell, line) ? [i] : []));
          setReached(now);
          if (!solved && now.length === exercise.goals.length) onDone();
        }}
      />
      <Goals goals={exercise.goals.map((goal, i) => ({ label: l(goal.label), done: reached.includes(i) }))} />
      <p role="status" className="good">{solved && t('terminalRight')}</p>
    </>
  );
}
