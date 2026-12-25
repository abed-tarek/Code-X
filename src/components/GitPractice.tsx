import { useState } from 'react';
import type { GitExercise, GitSetting } from '../data/types';
import { joinPull, mergePull, openPull, publishSite } from '../git/commands';
import { drawHistory } from '../git/graph';
import { lineChanges } from '../git/lines';
import { compare, flatten, meeting, stateOf, type Commit, type Files, type HubRepo, type Repo } from '../git/repo';
import { openScene, publishedSite, waitingBranch, writeFile, type Act } from '../git/scene';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import { find, isFolder, type Shell } from '../terminal/shell';
import { CodeBlock } from './CodeBlock';
import { CodeEditor } from './CodeEditor';
import { Goals } from './Goals';
import { RichText } from './RichText';
import { Screen } from './Terminal';

const languageOf = (name: string) => (name.endsWith('.html') ? 'markup' : name.endsWith('.css') ? 'css' : name.endsWith('.js') ? 'javascript' : 'text');

/** Files kept as text can be edited. Photos can't. */
const editable = (name: string) => !/\.(jpe?g|png)$/i.test(name);

function FileEditor({ shell, onChange }: { shell: Shell; onChange: (shell: Shell) => void }) {
  const { t } = useI18n();
  const [picked, setPicked] = useState('');
  const place = shell.repo?.place ?? shell.cwd;
  const folder = find(shell.root, place);
  const files = isFolder(folder) ? flatten(folder) : {};
  const names = Object.keys(files).filter(editable).sort();
  const open = names.includes(picked) ? picked : (names.find((name) => name.endsWith('.html')) ?? names[0]);
  return (
    <div>
      <span className="editor-title">{t('gitFiles')}</span>
      {open === undefined ? <p>{t('gitNoFiles')}</p> : (
        <>
          <div className="choices" role="group" aria-label={t('gitFiles')} dir="ltr">
            {names.map((name) => (
              <button key={name} type="button" aria-pressed={name === open} onClick={() => setPicked(name)}><code>{name}</code></button>
            ))}
          </div>
          <CodeEditor
            value={files[open]}
            label={`${t('gitFiles')}: ${open}`}
            language={languageOf(open)}
            onChange={(text) => onChange(writeFile(shell, [...place, ...open.split('/')], text))}
          />
          <p className="small">{t('gitFilesSaved')}</p>
        </>
      )}
    </div>
  );
}

function Area({ title, items, className }: { title: string; items: [string, 'new' | 'changed' | 'deleted' | 'conflict'][]; className?: string }) {
  const { t } = useI18n();
  return (
    <div className={className}>
      <strong>{title}</strong>
      {items.length === 0 ? <p>{t('gitNothing')}</p> : (
        <ul>
          {items.map(([path, kind]) => (
            <li key={path}><code dir="ltr">{path}</code> <span className={kind}>{t(`gitKind_${kind}`)}</span></li>
          ))}
        </ul>
      )}
    </div>
  );
}

const colors = ['#ff7d5c', '#4cd9c5', '#e0a800', '#e0689a', '#8f9bff'];
const ROW = 62;
const LANE = 24;

/** The commits as dots, the newest at the top, joined to the commits they came from. */
function History({ commits, branches, head, remote = {} }: { commits: Record<string, Commit>; branches: Record<string, string | null>; head?: string; remote?: Record<string, string> }) {
  const { t } = useI18n();
  const names = ['main', ...Object.keys(branches).filter((name) => name !== 'main')];
  const rows = drawHistory(commits, [...names.map((name) => branches[name]), ...Object.values(remote)]);
  const place = new Map(rows.map((row, i) => [row.commit.id, { x: 12 + row.lane * LANE, y: ROW / 2 + i * ROW, lane: row.lane }]));
  const width = 24 + Math.max(0, ...rows.map(({ lane }) => lane)) * LANE;
  if (rows.length === 0) return <div className="git-history"><p>{t('gitNoCommits')}</p></div>;
  return (
    <div className="git-history" dir="ltr" tabIndex={0} role="group" aria-label={t('gitHistory')}>
      <div>
        <svg width={width} height={rows.length * ROW} aria-hidden="true">
          {rows.flatMap(({ commit }) => commit.parents.map((parent) => {
            const [from, to] = [place.get(commit.id)!, place.get(parent)!];
            // Lines bend next to the commit where the branch leaves or arrives.
            const bend = from.lane < to.lane ? from.y + ROW : to.y - ROW;
            const path = from.x === to.x ? `V${to.y}` : from.lane < to.lane
              ? `C${from.x} ${from.y + ROW / 2} ${to.x} ${from.y + ROW / 2} ${to.x} ${bend}V${to.y}`
              : `V${bend}C${from.x} ${to.y - ROW / 2} ${to.x} ${to.y - ROW / 2} ${to.x} ${to.y}`;
            return <path key={`${commit.id}${parent}`} d={`M${from.x} ${from.y}${path}`} fill="none" stroke={colors[Math.max(from.lane, to.lane) % colors.length]} strokeWidth="4" />;
          }))}
          {[...place].map(([id, { x, y, lane }]) => <circle key={id} cx={x} cy={y} r="8" fill={colors[lane % colors.length]} />)}
        </svg>
        <ol style={{ paddingLeft: width + 12 }}>
          {rows.map(({ commit: { id, message } }) => (
            <li key={id}>
              <span dir="auto">{message}</span>
              <div>
                {names.filter((name) => branches[name] === id).map((name) => (
                  <span key={name} className={name === head ? 'git-name here' : 'git-name'}>{name === head ? `HEAD → ${name}` : name}</span>
                ))}
                {Object.keys(remote).filter((name) => remote[name] === id).map((name) => <span key={name} className="git-name far">origin/{name}</span>)}
                <code>{id}</code>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function RepoView({ shell, repo }: { shell: Shell; repo: Repo }) {
  const { t } = useI18n();
  const { staged, changed, untracked } = stateOf(shell, repo);
  const conflicts = repo.merging?.conflicts ?? [];
  const clear = ([path]: [string, unknown]) => !conflicts.includes(path);
  const chosen = Object.entries(staged).filter(clear);
  return (
    <>
      <div className="git-areas">
        <Area
          title={t('gitChanged')}
          items={[
            ...conflicts.map((path): [string, 'conflict'] => [path, 'conflict']),
            ...Object.entries(changed).filter(clear),
            ...untracked.map((path): [string, 'new'] => [path, 'new']),
          ]}
        />
        <Area title={t('gitStaged')} items={chosen} className={chosen.length > 0 ? 'staged' : undefined} />
      </div>
      <span className="editor-title">{t('gitHistory')}</span>
      <History commits={repo.commits} branches={repo.branches} head={repo.head} remote={repo.remote} />
    </>
  );
}

/** What changed between two versions, with the old and new lines. */
function Changes({ before, after }: { before: Files; after: Files }) {
  return (
    <div className="changes" dir="ltr" tabIndex={0}>
      {Object.keys(compare(before, after)).map((path) => (
        <div key={path}>
          <div className="name">{path}</div>
          {lineChanges(before[path], after[path]).map((line, i) => (
            <div key={i} className={line.startsWith('+') ? 'plus' : line.startsWith('-') ? 'minus' : undefined}>{line}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

function PullView({ there, review, onMerge }: { there: HubRepo; review: GitSetting['review']; onMerge: () => void }) {
  const { t, l } = useI18n();
  const { branch, merged } = there.pull!;
  if (merged) return <div className="pull"><strong>{t('hubPull', { branch })}</strong><p role="status" className="good">{t('hubMerged')}</p></div>;
  const tip = there.commits[there.branches[branch]];
  const start = meeting(there.commits, there.branches.main, tip.id);
  const approved = !review || review.passes(tip.files);
  const conflict = joinPull(there).conflicts.length > 0;
  return (
    <div className="pull">
      <strong>{t('hubPull', { branch })}</strong>
      <Changes before={start?.files ?? {}} after={tip.files} />
      {review && <blockquote role="status"><strong><bdi>{review.author}</bdi></strong><p><RichText text={l(approved ? review.thanks : review.ask)} /></p></blockquote>}
      {conflict ? <p>{t('hubConflict')}</p> : !approved && <p className="small">{t('hubWaits', { author: review.author })}</p>}
      <button type="button" className="button" disabled={!approved || conflict} onClick={onMerge}>{t('hubMerge')}</button>
    </div>
  );
}

function SiteView({ files, owner, name }: { files: Files; owner: string; name: string }) {
  const { t } = useI18n();
  const { page, broken } = publishedSite(files, name);
  return (
    <div>
      <strong>{t('hubSite')}</strong>
      <code className="hub-address" dir="ltr">{`https://${owner}.github.io/${name}/`}</code>
      <div className="browser">
        <iframe title={t('hubSite')} sandbox="" srcDoc={page ?? `<body style="font:700 2rem sans-serif;display:grid;place-items:center;height:90vh;color:#07313d">404`} />
      </div>
      <p role="status">
        {page === undefined ? t('hubNoIndex') : broken.length > 0 && t('hubBroken', { files: broken.map((path) => `\u2068${path}\u2069`).join(', ') })}
      </p>
    </div>
  );
}

function HubView({ shell, url, pages, review, onChange }: { shell: Shell; url: string; pages?: true; review: GitSetting['review']; onChange: (shell: Shell) => void }) {
  const { t } = useI18n();
  const there = shell.hub![url];
  const main = there.commits[there.branches.main];
  const waiting = waitingBranch(shell, url);
  const [, owner, name] = /github\.com\/([^/]+)\/(.+)$/.exec(url)!;
  return (
    <section className="hub" aria-label={t('hubTitle')}>
      <div>
        <strong>{t('hubTitle')}</strong>
        <code className="hub-address" dir="ltr">{url}</code>
      </div>
      {!main ? <p>{t('hubEmpty')}</p> : (
        <>
          <div>
            <strong>{t('hubFiles')}</strong>
            <ul className="hub-files" dir="ltr">{Object.keys(main.files).sort().map((path) => <li key={path}><code>{path}</code></li>)}</ul>
          </div>
          <History commits={there.commits} branches={there.branches} />
          {waiting && <button type="button" className="button" onClick={() => onChange(openPull(shell, url, waiting))}>{t('hubOpen', { branch: waiting })}</button>}
          {there.pull && !waiting && <PullView there={there} review={review} onMerge={() => onChange(mergePull(shell, url))} />}
          {pages && !there.site && <button type="button" className="button" onClick={() => onChange(publishSite(shell, url))}>{t('hubPublish')}</button>}
          {there.site && <SiteView files={main.files} owner={owner} name={name} />}
        </>
      )}
    </section>
  );
}

/** Files, their history, a terminal, and GitHub if the lesson needs it. */
function GitPractice({ setting, onChange }: { setting: GitSetting; onChange?: (shell: Shell, line: string) => void }) {
  const { t } = useI18n();
  const [attempt, setAttempt] = useState(0);
  const [shell, setShell] = useState(() => openScene(setting));
  const change = (next: Shell, line = '') => {
    setShell(next);
    onChange?.(next, line);
  };
  return (
    <div className="git-practice">
      <div className="git-split">
        <FileEditor shell={shell} onChange={change} />
        <div>{shell.repo ? <RepoView shell={shell} repo={shell.repo} /> : <><span className="editor-title">{t('gitHistory')}</span><p>{t('gitNoRepo')}</p></>}</div>
      </div>
      <div>
        <Screen key={attempt} shell={shell} onRun={change} />
        <button
          type="button"
          className="terminal-reset"
          onClick={() => {
            setShell(openScene(setting));
            setAttempt(attempt + 1);
          }}
        >
          {t('gitReset')}
        </button>
      </div>
      {setting.github && <HubView shell={shell} url={setting.github} pages={setting.pages} review={setting.review} onChange={change} />}
    </div>
  );
}

export function GitPlayground({ setting, caption }: { setting: GitSetting; caption?: string }) {
  return (
    <figure className="play">
      <GitPractice setting={setting} />
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

/** The solution as a list: commands together, files and buttons in between. */
function Way({ acts }: { acts: Act[] }) {
  const { t } = useI18n();
  const groups: (string[] | Exclude<Act, string>)[] = [];
  for (const act of acts) {
    const last = groups.at(-1);
    if (typeof act !== 'string') groups.push(act);
    else if (Array.isArray(last)) last.push(act);
    else groups.push([act]);
  }
  return (
    <div className="task-way">
      {groups.map((group, i) =>
        Array.isArray(group) ? <CodeBlock key={i} code={group.join('\n')} language="text" />
        : 'file' in group ? <CodeBlock key={i} code={group.text} language={languageOf(group.file)} caption={t('gitWayFile', { file: `\`${group.file}\`` })} />
        : <p key={i}>{t(`gitWay_${group.press}` satisfies StringKey)}</p>)}
    </div>
  );
}

export function GitTask({ exercise, onDone }: { exercise: GitExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const [reached, setReached] = useState<number[]>([]);
  const [shown, setShown] = useState(false);
  const solved = reached.length === exercise.goals.length;
  return (
    <>
      {exercise.steps && (
        <ol className="task-steps">
          {l(exercise.steps).map((step) => <li key={step}><RichText text={step} /></li>)}
        </ol>
      )}
      <GitPractice
        setting={exercise}
        onChange={(shell, line) => {
          const now = exercise.goals.flatMap((goal, i) => (reached.includes(i) || goal.test(shell, line) ? [i] : []));
          setReached(now);
          if (!solved && now.length === exercise.goals.length) onDone();
        }}
      />
      <Goals goals={exercise.goals.map((goal, i) => ({ label: l(goal.label), done: reached.includes(i) }))} />
      <p role="status" className="good">{solved && t('gitRight')}</p>
      <div className="actions">
        <button type="button" className="button quiet" aria-expanded={shown} onClick={() => setShown(!shown)}>{t('gitWay')}</button>
      </div>
      {shown && <Way acts={exercise.solution} />}
    </>
  );
}
