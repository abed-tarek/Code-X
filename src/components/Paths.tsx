import { useState } from 'react';
import { site, siteFolder } from '../data/site';
import type { PathsExercise } from '../data/types';
import { useI18n } from '../i18n';
import { find, resolvePath, type Folder } from '../terminal/shell';
import { Icon } from './Icon';
import { RichText } from './RichText';

/** The way from one file to another, as written in a web page. */
export function relativePath(from: string, to: string): string {
  const start = from.split('/').slice(0, -1);
  const end = to.split('/');
  let shared = 0;
  while (shared < start.length && start[shared] === end[shared]) shared++;
  return [...start.slice(shared).map(() => '..'), ...end.slice(shared)].join('/');
}

function Tree({ folder, path = '', here, there, onPick }: { folder: Folder; path?: string; here: string; there?: string; onPick?: (path: string) => void }) {
  const { t } = useI18n();
  return (
    <ul>
      {Object.entries(folder).map(([name, node]) => {
        const full = path + name;
        if (typeof node === 'object') {
          return (
            <li key={name}>
              <span className="tree-row"><Icon name="folder" size={20} /> {name}</span>
              <Tree folder={node} path={`${full}/`} here={here} there={there} onPick={onPick} />
            </li>
          );
        }
        const label = <><Icon name="file" size={20} /> {name}</>;
        return (
          <li key={name}>
            {onPick && full !== here ? (
              <button type="button" className="tree-row" aria-pressed={full === there} onClick={() => onPick(full)}>{label}</button>
            ) : (
              <span className={full === here ? 'tree-row here' : full === there ? 'tree-row there' : 'tree-row'}>
                {label} {full === here && <small>{t('treeHere')}</small>}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const SiteTree = (props: { here: string; there?: string; onPick?: (path: string) => void }) => (
  <div className="tree" dir="ltr">
    <span className="tree-row"><Icon name="folder" size={20} /> recipes</span>
    <Tree folder={site} {...props} />
  </div>
);

const starts = ['index.html', 'pages/about.html'];

/** Pick two files and read the way between them. */
export function TreeFigure() {
  const { t } = useI18n();
  const [here, setHere] = useState(starts[0]);
  const [there, setThere] = useState('images/cake.jpg');
  const path = relativePath(here, there);
  const parts = path.split('/');
  return (
    <figure className="figure">
      <div className="roles" role="group" aria-label={t('treeStart')}>
        <span>{t('treeStart')}</span>
        {starts.map((start) => (
          <button
            key={start}
            type="button"
            aria-pressed={start === here}
            onClick={() => {
              setHere(start);
              if (start === there) setThere('images/cake.jpg');
            }}
          >
            <bdi dir="ltr">{start}</bdi>
          </button>
        ))}
      </div>
      <div className="tree-split">
        <SiteTree here={here} there={there} onPick={setThere} />
        <div aria-live="polite">
          <h3>{t('treeRelative')}</h3>
          <p><code dir="ltr">{path}</code></p>
          <ol>
            {parts.map((part, i) => (
              <li key={i}>
                {part === '..' ? t('treeUp') : t(i < parts.length - 1 ? 'treeInto' : 'treeFile', { name: part })}
              </li>
            ))}
          </ol>
          <h3>{t('treeFull')}</h3>
          <p><code dir="ltr">{`${siteFolder}/${there}`}</code></p>
        </div>
      </div>
    </figure>
  );
}

export function PathsTask({ exercise, onDone }: { exercise: PathsExercise; onDone: () => void }) {
  const { t } = useI18n();
  const [round, setRound] = useState(0);
  const [answer, setAnswer] = useState('');
  const [problem, setProblem] = useState('');
  const { goals } = exercise;
  const solved = round === goals.length;
  const { from, to } = goals[Math.min(round, goals.length - 1)];

  const check = () => {
    const typed = answer.trim();
    if (typed.includes('\\')) return setProblem(t('pathSlash'));
    if (typed.startsWith('/') || typed.startsWith('~')) return setProblem(t('pathRelative'));
    const base = siteFolder.split('/').slice(1);
    const target = resolvePath(typed, [...base, ...from.split('/').slice(0, -1)]);
    const place = target.slice(base.length);
    if (base.some((name, i) => target[i] !== name)) return setProblem(t('pathOutside'));
    if (place.join('/') !== to) {
      const shown = ['recipes', ...place].join('/');
      const node = find(site, place);
      return setProblem(t(node === undefined ? 'pathMissing' : typeof node === 'object' ? 'pathFolder' : 'pathOther', { path: shown }));
    }
    setProblem('');
    setAnswer('');
    setRound(round + 1);
    if (round + 1 === goals.length) onDone();
  };

  return (
    <>
      <SiteTree here={from} there={to} />
      <ul className="path-goals">
        {goals.slice(0, solved ? goals.length : round + 1).map((goal, i) => (
          <li key={i}>
            <span><RichText text={t('pathGoal', { from: goal.from, to: goal.to })} /></span>
            {i < round && <strong className="good"><code dir="ltr">{relativePath(goal.from, goal.to)}</code></strong>}
          </li>
        ))}
      </ul>
      {!solved && (
        <form
          className="path-form"
          onSubmit={(event) => {
            event.preventDefault();
            check();
          }}
        >
          <label htmlFor="path">{t('pathLabel', { n: round + 1, total: goals.length })}</label>
          <input id="path" dir="ltr" value={answer} required autoCapitalize="off" autoComplete="off" autoCorrect="off" spellCheck={false} onChange={(event) => setAnswer(event.target.value)} />
          <button type="submit" className="button">{t('check')}</button>
        </form>
      )}
      <p role="status" className={solved ? 'good' : 'bad'}>{solved ? t('pathRight') : problem}</p>
    </>
  );
}
