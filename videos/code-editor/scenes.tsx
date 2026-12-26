import type { Localized } from '../../src/i18n';
import { Code, during, Editor, Files, typed, type FileRow } from '../code';
import { ease, glide, mix, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Browser, summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Code is plain text', ar: 'الشيفرة نص بسيط' },
  { en: 'Open the whole folder', ar: 'افتح المجلد كله' },
  { en: 'Save before you look', ar: 'احفظ قبل أن تنظر' },
];

export const scenes: SceneList = [
  { Scene: Document },
  { from: 'title', Scene: titleScene({ en: 'Your code editor', ar: 'محرر الشيفرة' }, 'monitor', 5) },
  { from: 'free', Scene: Tour },
  { from: 'one', Scene: Folder },
  { from: 'change', Scene: Save },
  { from: 'sum', Scene: summaryScene(points, 'monitor', 5) },
];

export const sounds = (m: Version): Sound[] => [
  ...pops(m, 'plain', 'files', 'write', 'color', 'sum1', 'sum2', 'sum3'),
  { t: picked(m), kind: 'good' },
  { t: m.start('mark') + 0.3, kind: 'bad' },
  { t: m.start('one') + 0.5, kind: 'pop' },
  ...[1, 2].map((i): Sound => ({ t: m.start('parts') + i * 0.7, kind: 'pop' })),
  { t: m.start('folder') + 0.9, kind: 'step' },
  { t: m.start('open') + 0.2, kind: 'good' },
  { t: m.start('dot'), kind: 'bad' },
  { t: pressed(m), kind: 'step' },
  { t: refreshed(m), kind: 'good' },
];

// ---------- What a Word file holds ----------

const hidden = [
  '<w:document xmlns:w="http://schemas...">',
  '<w:pgMar w:top="1440" w:right="1440"/>',
  '<w:pPr><w:spacing w:after="160"/></w:pPr>',
  '<w:rFonts w:ascii="Calibri"/>',
  '<w:color w:val="1F1F1F"/><w:sz w:val="48"/>',
  '<w:t>Hello</w:t>',
  '<w:lang w:val="en-US"/></w:rPr></w:r>',
  '<w:sectPr w:rsidR="00A77B3E"><w:pgSz/>',
  '</w:p></w:body></w:document>',
];

function Document({ t, start }: Moment) {
  const inside = glide(t, start('hidden') - 0.1, 0.8);
  const plain = glide(t, start('plain'), 0.8);
  return (
    <div className="word" dir="ltr" style={{ opacity: ease(t, 0.3, 0.7), background: `color-mix(in srgb, #fff ${(1 - inside) * 100}%, var(--code-bg))` }}>
      <p className="word-page" style={{ opacity: 1 - inside }}>Hello</p>
      <div className="word-inside" style={{ opacity: inside }}>
        {hidden.map((line, i) => (
          <p key={i} style={{ opacity: ease(t, start('hidden') + 0.3 + i * 0.22, 0.4) * (1 - plain) }}>{line.split('Hello')[0]}{line.includes('Hello') && <><b>Hello</b>{'</w:t>'}</>}</p>
        ))}
      </div>
      <p className="word-plain" style={{ opacity: plain, transform: `scale(${mix(0.4, 1, plain)})` }}>Hello</p>
    </div>
  );
}

// ---------- The window ----------

const site: FileRow[] = [
  { name: 'my-first-site', folder: true },
  { name: 'app.js', depth: 1 },
  { name: 'index.html', depth: 1 },
  { name: 'style.css', depth: 1 },
];
const picked = (m: Version) => m.start('finish') + 1.5;

function Tour(m: Moment) {
  const { t, start } = m;
  const type = start('finish') + 0.2;
  const third = t > picked(m) ? `console${typed('.log(price * tickets);', t, picked(m) + 0.3, 24)}` : typed('cons', t, type, 5);
  const mistake = start('mark') - 0.2;
  const lines = [{ code: 'const price = 20;' }, { code: 'const tickets = 3;' }, { code: third }, { code: t > mistake ? 'const total = ;' : '', at: mistake, mark: t > mistake + 0.5 && ('bad' as const) }];
  const color = t > start('color') + 0.2;
  return (
    <>
      <h2 className="heading">Visual Studio Code</h2>
      <div className="tool" style={{ opacity: ease(t, start('free') - 0.3), transform: `translateY(${(1 - ease(t, start('free') - 0.3)) * 60}px)` }}>
        <Editor tab="app.js" glow={during(m, 'files') ? 'files' : during(m, 'write') && 'text'} files={<Files t={t} rows={site.map((row) => ({ ...row, mark: row.name === 'app.js' && 'on' }))} />}>
          <Code t={t} language="javascript" plain={!color} lines={lines} />
          {t > type + 0.6 && t < picked(m) && <div className="popup"><p className="active">console</p><p>const</p><p>constructor</p></div>}
          {t > mistake + 0.5 && <p className="squiggle" style={{ opacity: ease(t, mistake + 0.5) }}>Expression expected.</p>}
        </Editor>
      </div>
    </>
  );
}

// ---------- One folder for a project ----------

function Folder({ t, start }: Moment) {
  const into = glide(t, start('folder') + 0.2, 0.9);
  const open = glide(t, start('open') - 0.1, 0.7);
  const names = [['index.html', 'coral'], ['style.css', 'sky'], ['cake.jpg', 'pink']] as const;
  const what = ['Page', 'Style', 'Image'];
  return (
    <>
      <div className="together" dir="ltr" style={{ opacity: 1 - open, transform: `scale(${1 - open * 0.15})` }}>
        <div className="folder-shape" style={{ opacity: into }}><b>my-first-site</b></div>
        {names.map(([name, color], i) => {
          const come = ease(t, i === 0 ? start('one') + 0.5 : start('parts') + i * 0.7 - 0.1);
          return (
            <div key={name} className={`paper ${color}`} style={{ opacity: come, transform: `translateY(${(1 - come) * 80 + into * 40}px) scale(${mix(1, 0.86, into)})` }}>
              <strong>.{name.split('.')[1]}</strong><p>{what[i]}</p><small>{name}</small>
            </div>
          );
        })}
      </div>
      {open > 0 && (
        <div className="tool" style={{ opacity: open, transform: `scale(${mix(0.85, 1, open)})` }}>
          <Editor tab="index.html" glow="files" files={<Files t={t} rows={[{ name: 'my-first-site', folder: true }, ...names.map(([name], i): FileRow => ({ name, depth: 1, at: start('open') + 0.7 + i * 0.25, mark: i === 0 && 'on' }))]} />}>
            <Code t={t} lines={['<!doctype html>', '<title>My cakes</title>', '<h1>Hello</h1>', '<img src="cake.jpg" alt="A cake">'].map((code) => ({ code }))} />
          </Editor>
        </div>
      )}
    </>
  );
}

// ---------- Save, then look ----------

const pressed = (m: Version) => m.start('save') + 0.9;
const refreshed = (m: Version) => m.start('refresh') + 0.6;

function Save(m: Moment) {
  const { t, start, end } = m;
  const at = start('change') + 1.6;
  const text = t < at ? 'Hello' : typed('Good morning', t, at, 11);
  const unsaved = t > at && t < pressed(m);
  const flash = glide(t, refreshed(m) - 0.3, 0.3) - glide(t, refreshed(m), 0.4);
  const steps = ['Write', 'Save', 'Refresh'];
  const step = Math.floor((t - start('loop')) / 0.75);
  return (
    <div className="save-scene" dir="ltr">
      <div className="editor small">
        <div className="editor-main">
          <div className="editor-tabs"><span className={t > start('dot') - 0.1 && unsaved ? 'glow' : undefined}>index.html <b className={unsaved ? 'dot' : undefined}>{unsaved ? '' : '×'}</b></span></div>
          <div className="editor-text"><Code t={t} lines={[{ code: '<h1>' }, { code: `  ${text}` }, { code: '</h1>' }]} /></div>
        </div>
      </div>
      <div className="save-page">
        <Browser address="index.html">
          <div className="page"><h3 style={{ opacity: 1 - flash }}>{t > refreshed(m) ? 'Good morning' : 'Hello'}</h3></div>
        </Browser>
      </div>
      <div className="under">
        <Show t={t} at={start('save') + 0.1} until={end('save') + 0.6} style={{ gridArea: '1/1' }}>
          <p className="keys"><kbd style={{ transform: `translateY(${t > pressed(m) - 0.2 && t < pressed(m) + 0.3 ? 10 : 0}px)` }}>Ctrl</kbd> + <kbd style={{ transform: `translateY(${t > pressed(m) - 0.1 && t < pressed(m) + 0.3 ? 10 : 0}px)` }}>S</kbd></p>
        </Show>
        <Show t={t} at={start('loop') - 0.2} style={{ gridArea: '1/1' }}>
          <p className="steps">{steps.map((name, i) => <span key={name} className={step >= 0 && step % 3 === i ? 'active' : undefined}>{name}</span>)}</p>
        </Show>
      </div>
    </div>
  );
}
