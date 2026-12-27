import type { Localized } from '../../src/i18n';
import { answered, Files, Terminal, type Entry, type FileRow } from '../code';
import { ease, glide, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'You are always inside a folder', ar: 'أنت دائمًا داخل مجلد' },
  { en: 'ls looks around, cd moves you', ar: 'ls ينظر حولك، وcd ينقلك' },
  { en: 'Read an rm line twice', ar: 'اقرأ سطر rm مرتين' },
];

export const scenes: SceneList = [
  { Scene: Movie },
  { from: 'title', Scene: titleScene({ en: 'The terminal', ar: 'الطرفية' }, 'servers', 3) },
  { from: 'inside', Scene: Look },
  { from: 'make', Scene: Make },
  { from: 'tab', Scene: Keys },
  { from: 'sum', Scene: summaryScene(points, 'servers', 3) },
];

export const sounds = (m: Version): Sound[] => [
  { t: answered(hello(m)), kind: 'good' },
  ...[...looking(m), ...making(m)].map((entry): Sound => ({ t: answered(entry), kind: entry.command.startsWith('rm') ? 'bad' : 'pop' })),
  { t: pressedTab(m), kind: 'step' },
  { t: m.start('arrow') + 0.8, kind: 'step' },
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- Films and real life ----------

const film = ['01001 >> access node 7F:3A', 'decrypt --all --force', '#### 38% ########', 'TRACE DETECTED !!', '9F 2C 00 A1 7E 44 D0', 'override firewall...', '>> 192.0.2.77 breached', '#### 74% ##############', 'ACCESS GRANTED'];
const hello = (m: Version): Entry => ({ place: '~', command: 'echo Hello', at: m.start('talk') + 0.2, answer: 'Hello' });

function Movie(m: Moment) {
  const calm = glide(m.t, m.start('calm') - 0.2, 1);
  return (
    <div className="movie-term" dir="ltr">
      <div className="term hacker" style={{ opacity: ease(m.t, 0.3) * (1 - calm), height: 700 }}>
        {Array.from({ length: 10 }, (_, i) => <p key={i}>{film[(i + Math.floor(m.t * 5)) % film.length]}</p>)}
      </div>
      {calm > 0 && <div style={{ opacity: calm }}><Terminal t={m.t} rows={5} rest="~" entries={[hello(m)]} /></div>}
    </div>
  );
}

// ---------- Walking through folders ----------

/** The terminal, and the folders as you would see them with a mouse. */
function Both({ m, entries, rows, here }: { m: Moment; entries: Entry[]; rows: FileRow[]; here: string }) {
  return (
    <div className="split term-scene" dir="ltr">
      <Terminal t={m.t} entries={entries} rows={10} rest={entries[entries.length - 1].place} />
      <div className="panel"><Files t={m.t} rows={rows.map((row) => ({ ...row, mark: row.mark || (row.name === here && 'on') }))} /></div>
    </div>
  );
}

const looking = (m: Version): Entry[] => [
  { place: '~', command: 'pwd', at: m.start('pwd') + 0.1, answer: '/home/sara' },
  { place: '~', command: 'ls', at: m.start('ls') + 0.1, answer: 'photos   projects' },
  { place: '~', command: 'cd projects', at: m.start('cd') + 0.4 },
  { place: '~/projects', command: 'ls', at: m.start('look') + 0.3, answer: 'ideas.txt   recipes' },
  { place: '~/projects', command: 'cd ..', at: m.start('up') + 0.5 },
];

function Look(m: Moment) {
  const entries = looking(m);
  const inside = m.t > answered(entries[2]) && m.t < answered(entries[4]);
  const listed = answered(entries[1]);
  const second = answered(entries[3]);
  return (
    <Both
      m={m}
      entries={[...entries, { place: '~', command: '', at: 1e9 }]}
      here={inside ? 'projects' : 'sara'}
      rows={[
        { name: 'sara', folder: true, at: m.start('inside') },
        { name: 'photos', depth: 1, folder: true, at: listed },
        { name: 'projects', depth: 1, folder: true, at: listed + 0.15 },
        { name: 'ideas.txt', depth: 2, at: second },
        { name: 'recipes', depth: 2, folder: true, at: second + 0.15 },
      ]}
    />
  );
}

// ---------- Making and deleting ----------

const making = (m: Version): Entry[] => [
  { place: '~', command: 'mkdir recipes', at: m.start('mkdir') + 0.1, speed: 11 },
  { place: '~', command: 'touch cake.txt', at: m.start('touch') + 0.1, speed: 11 },
  { place: '~', command: 'mv cake.txt recipes', at: m.start('mv') + 0.1, speed: 11 },
  { place: '~', command: 'rm recipes/cake.txt', at: m.start('rm') + 0.1, speed: 11 },
];

function Make(m: Moment) {
  const entries = making(m);
  const [folder, file, moved, removed] = entries.map(answered);
  const cake: FileRow[] = m.t > removed ? [] : [{ name: 'cake.txt', depth: m.t > moved ? 2 : 1, at: m.t > moved ? moved : file }];
  return (
    <Both
      m={m}
      entries={entries}
      here="sara"
      rows={[{ name: 'sara', folder: true }, { name: 'photos', depth: 1, folder: true }, { name: 'recipes', depth: 1, folder: true, at: folder }, ...cake]}
    />
  );
}

// ---------- Two keys ----------

const pressedTab = (m: Version) => m.end('tab') - 0.1;

function Keys(m: Moment) {
  const { t, start } = m;
  const tab = pressedTab(m);
  const entered = m.end('done') + 0.1;
  const arrow = start('arrow') + 0.8;
  const lost = start('lost') + 0.4;
  const part = (text: string, at: number) => text.slice(0, Math.max(0, Math.floor((t - at) * 6)));
  const entries: Entry[] = [
    { place: '~', command: 'cd projects/', at: start('tab') + 1.6, enter: entered, text: () => (t > tab ? 'cd projects/' : part('cd pro', start('tab') + 1.6)) },
    { place: '~/projects', command: 'pwd', at: arrow - 0.4, enter: lost + 1.4, text: () => (t < arrow ? '' : t < lost ? 'cd projects/' : part('pwd', lost)), answer: '/home/sara/projects' },
    { place: '~/projects', command: 'ls', at: lost + 2, answer: 'ideas.txt   recipes' },
  ];
  const press = (at: number) => (t > at - 0.12 && t < at + 0.25 ? 12 : 0);
  return (
    <div className="key-scene" dir="ltr">
      <Terminal t={t} rows={6} rest="~/projects" entries={entries} />
      <div className="under">
        <Show t={t} at={start('tab') + 1.2} until={start('arrow') - 0.3} style={{ gridArea: '1/1' }}><p className="keys"><kbd style={{ transform: `translateY(${press(tab)}px)` }}>Tab ⇥</kbd></p></Show>
        <Show t={t} at={start('arrow')} until={start('lost') - 0.1} style={{ gridArea: '1/1' }}><p className="keys"><kbd style={{ transform: `translateY(${press(arrow)}px)` }}>↑</kbd></p></Show>
      </div>
    </div>
  );
}
