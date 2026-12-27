import type { Localized } from '../../src/i18n';
import { Files, type FileRow } from '../code';
import { ease, glide, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Browser, summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'A path is directions to a file', ar: 'المسار إرشادات إلى ملف' },
  { en: 'Two dots go up one folder', ar: 'نقطتان تصعدان مجلدًا واحدًا' },
  { en: 'Small letters, no spaces', ar: 'حروف صغيرة بلا مسافات' },
];

export const scenes: SceneList = [
  { Scene: Broken },
  { from: 'title', Scene: titleScene({ en: 'Files, folders and paths', ar: 'الملفات والمجلدات والمسارات' }, 'workshop', 4) },
  { from: 'tree', Scene: Tree },
  { from: 'stand', Scene: Walk },
  { from: 'names', Scene: Names },
  { from: 'sum', Scene: summaryScene(points, 'workshop', 4) },
];

export const sounds = (m: Version): Sound[] => [
  { t: m.start('broken') + 2.6, kind: 'bad' },
  ...pops(m, 'there', 'html', 'css', 'jpg', 'then', 'sum1', 'sum2', 'sum3'),
  ...grown(m).map((t): Sound => ({ t, kind: 'step' })),
  { t: found(m, 'into'), kind: 'good' },
  { t: m.start('up') + 1.4, kind: 'step' },
  { t: found(m, 'then'), kind: 'good' },
  { t: m.start('win') + 1.2, kind: 'good' },
  { t: m.end('server') - 0.8, kind: 'bad' },
  { t: m.start('small') + 0.8, kind: 'good' },
];

/** A chocolate cake, 300 by 210. */
const Cake = ({ width }: { width: number }) => (
  <svg viewBox="0 0 300 210" width={width}>
    <rect width={300} height={210} rx={14} fill="#ffc4da" />
    <ellipse cx={150} cy={172} rx={112} ry={20} fill="#fff" />
    <path d="M70 92V160Q150 192 230 160V92Z" fill="#8a4a25" />
    <path d="M70 122Q150 154 230 122V134Q150 166 70 134Z" fill="#ffe3b0" />
    <path d="M66 88Q66 116 82 116T98 124T122 126T150 138T178 126T202 124T218 116T234 88Z" fill="#5c2b14" />
    <ellipse cx={150} cy={88} rx={84} ry={24} fill="#6f361a" />
    <path d="M150 84V50" stroke="#73b6f5" strokeWidth={9} />
    <path d="M150 48Q138 36 150 18Q162 36 150 48Z" fill="#ffd04d" />
    <circle cx={106} cy={84} r={9} fill="#ff5a4a" /><circle cx={194} cy={84} r={9} fill="#ff5a4a" />
  </svg>
);

// ---------- A photo that does not show ----------

function Broken({ t, start }: Moment) {
  const aside = glide(t, start('there') - 0.2, 0.9);
  const wrong = ease(t, start('path') + 1.4);
  return (
    <div className="broken" dir="ltr">
      <div className="broken-page" style={{ transform: `translateX(${(1 - aside) * 390}px)` }}>
        <Browser address="my-site/index.html">
          <div className="page styled">
            <h3>Grandma’s cakes</h3>
            <div className="no-photo" style={{ opacity: ease(t, start('broken') + 2.5, 0.3) }}><b>×</b> A chocolate cake</div>
          </div>
        </Browser>
      </div>
      <div className="photo-file" style={{ opacity: aside, transform: `translateX(${(1 - aside) * 200}px)` }}><Cake width={520} /><p>cake.jpg</p></div>
      <p className="tag-line" style={{ opacity: ease(t, start('path') - 0.1) }}>&lt;img src=<span style={{ background: `rgb(255 125 92 / ${wrong * 100}%)`, color: wrong > 0.5 ? '#2b0c04' : undefined }}>"cake.jpg"</span>&gt;</p>
    </div>
  );
}

// ---------- The tree ----------

const site: FileRow[] = [
  { name: 'my-site', folder: true },
  { name: 'index.html', depth: 1 },
  { name: 'style.css', depth: 1 },
  { name: 'images', depth: 1, folder: true },
  { name: 'cake.jpg', depth: 2 },
  { name: 'pages', depth: 1, folder: true },
  { name: 'about.html', depth: 2 },
];
const grown = (m: Version) => [0, 0.9, 1.3, 2.3, m.start('grow') - m.start('tree'), m.start('grow') - m.start('tree') + 0.5, m.start('grow') - m.start('tree') + 1].map((delay) => m.start('tree') + delay + 0.1);

function Tree(m: Moment) {
  const { t, start } = m;
  const at = grown(m);
  const kinds = [['html', 'Page', 'coral'], ['css', 'Design', 'sky'], ['jpg', 'Photo', 'pink']] as const;
  const said = kinds.findLast(([kind]) => t > start(kind) - 0.1)?.[0];
  return (
    <div className="split" dir="ltr">
      <div className="panel"><Files t={t} rows={site.map((row, i) => ({ ...row, at: at[i], mark: said !== undefined && row.name.endsWith(`.${said}`) && 'on' }))} /></div>
      <div className="kinds">
        {kinds.map(([kind, what, color]) => (
          <p key={kind} className={color} style={{ opacity: ease(t, start(kind) - 0.1), transform: `translateX(${(1 - ease(t, start(kind) - 0.1)) * 60}px)` }}><b>.{kind}</b> {what}</p>
        ))}
      </div>
    </div>
  );
}

// ---------- Two ways to the same cake ----------

const found = (m: Version, id: string) => m.end(id) - 0.9;

function Walk(m: Moment) {
  const { t, start } = m;
  const second = t > start('move') - 0.1;
  const here = !second
    ? t < start('into') + 0.3 ? 'index.html' : t < found(m, 'into') ? 'images' : 'cake.jpg'
    : t < start('up') + 1.4 ? 'about.html' : t < start('then') + 0.3 ? 'my-site' : t < found(m, 'then') ? 'images' : 'cake.jpg';
  const all = t > start('same') - 0.2;
  const step = (text: string, at: number) => <span style={{ opacity: ease(t, at, 0.4) }}>{text}</span>;
  return (
    <div className="split" dir="ltr">
      <div className="panel"><Files t={t} rows={site.map((row) => ({ ...row, mark: all ? row.name === 'cake.jpg' && 'goal' : row.name === here ? 'on' : row.name === 'cake.jpg' && t > start('stand') + 2 && 'goal' }))} /></div>
      <div className="routes">
        <div style={{ opacity: second && !all ? 0.35 : 1 }}>
          <p>From <b>index.html</b></p>
          <strong>{step('images/', start('into') + 0.3)}{step('cake.jpg', found(m, 'into'))}</strong>
        </div>
        <div style={{ opacity: ease(t, start('move') - 0.1) }}>
          <p>From <b>pages/about.html</b></p>
          <strong>{step('../', start('up') + 1.4)}{step('images/', start('then') + 0.3)}{step('cake.jpg', found(m, 'then'))}</strong>
        </div>
      </div>
    </div>
  );
}

// ---------- Names ----------

function Names({ t, start, end }: Moment) {
  const better = glide(t, start('small') + 0.4, 0.6);
  const apart = glide(t, end('server') - 1, 0.5);
  return (
    <div className="names" dir="ltr">
      <div className="two-names" style={{ opacity: ease(t, start('names')) }}>
        {better < 0.5
          ? <div style={{ opacity: 1 - better * 2 }}><span><mark>C</mark>ake.jpg</span><span><mark>c</mark>ake.jpg</span></div>
          : <div style={{ opacity: better * 2 - 1 }}><span className="right">chocolate-cake.jpg</span></div>}
      </div>
      <div className="places">
        <Show t={t} at={start('win') - 0.1}><div className="place-card aqua"><h3>Your Windows computer</h3><Cake width={330} /><p>One file</p></div></Show>
        <Show t={t} at={start('server') - 0.1}>
          <div className={`place-card ${better > 0.5 ? 'aqua' : 'coral'}`}><h3>A web server</h3>{better > 0.5 || apart < 0.5 ? <Cake width={330} /> : <div className="gone">404</div>}<p>{better > 0.5 ? 'Works everywhere' : 'Two different files'}</p></div>
        </Show>
      </div>
    </div>
  );
}
