import type { ReactNode } from 'react';
import { Island, Land } from '../../src/art/Island';
import { Box } from '../../src/art/iso';
import { Icon } from '../../src/components/Icon';
import type { Localized } from '../../src/i18n';
import { ease, glide, mix, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Browser, Pointer, summaryScene, titleScene, WebPage } from '../parts';

const points: Localized[] = [
  { en: 'The client asks, the server answers', ar: 'العميل يسأل، والخادم يجيب' },
  { en: 'DNS turns a name into a number', ar: 'DNS يحوّل الاسم إلى رقم' },
  { en: 'The browser builds the page', ar: 'المتصفّح يبني الصفحة' },
];

export const scenes: SceneList = [
  { Scene: Hook },
  { from: 'title', Scene: titleScene({ en: 'How the web works', ar: 'كيف يعمل الويب' }, 'houses', 4) },
  { from: 'two', Scene: Journey },
  { from: 'url', Scene: Address },
  { from: 'files', Scene: Files },
  { from: 'code', Scene: Codes },
  { from: 'sum', Scene: summaryScene(points, 'servers', 6) },
];

export const sounds = (m: Version): Sound[] => [
  { t: entered(m), kind: 'step' },
  { t: entered(m) + 0.5, kind: 'pop' },
  ...trips(m).map(({ from }): Sound => ({ t: from, kind: 'pop' })),
  { t: trips(m)[1].to, kind: 'good' },
  { t: trips(m)[5].to, kind: 'good' },
  ...pops(m, 'https', 'domain', 'path', 'html', 'css', 'ok', 'sum1', 'sum2', 'sum3'),
  { t: clicked(m), kind: 'step' },
  { t: m.start('join') + 0.4, kind: 'good' },
  { t: m.start('missing'), kind: 'bad' },
  { t: m.start('broken'), kind: 'bad' },
];

// ---------- A page appears ----------

const site = 'www.example.com';
const entered = (m: Version) => m.start('type') + (m.end('type') - m.start('type')) * 0.55;

function Hook(m: Moment) {
  const typed = Math.min(site.length, Math.max(0, Math.floor(((m.t - 0.5) / (entered(m) - 0.8)) * site.length)));
  const away = glide(m.t, m.start('far') - 0.3, 1);
  const side = m.lang === 'ar' ? 1 : -1;
  return (
    <>
      <div className="wide-window" style={{ transform: `translateX(${side * 400 * away}px) scale(${mix(1, 0.62, away)})` }}>
        <Browser address={site.slice(0, typed)} caret={m.t < entered(m) && Math.sin(m.t * 7) > -0.3}>
          <WebPage m={m} html={ease(m.t, entered(m) + 0.4, 0.9)} css={ease(m.t, entered(m) + 0.4, 0.4)} />
        </Browser>
      </div>
      {away > 0 && (
        <svg className="whole" viewBox="0 0 960 540" style={{ opacity: away }}>
          <path d="M0 0H190" transform={`translate(${side < 0 ? 470 : 300} 270)`} stroke="var(--route)" strokeWidth={5} strokeLinecap="round" strokeDasharray="1 14" />
          <g transform={`translate(${480 - side * (270 + (1 - away) * 120)} 290)`}><Island landmark="servers" seed={6} /></g>
        </svg>
      )}
    </>
  );
}

// ---------- One request across the sea ----------

const places = { client: [180, 330], server: [780, 330], dns: [480, 130] } as const;
type Place = keyof typeof places;
const number = '203.0.113.7';

/** Every journey of the little letter, in order. */
const trips = (m: Version) => {
  const trip = (id: string, from: Place, to: Place, wait: number, length = 1.5) => ({ from: m.start(id) + wait, to: m.start(id) + wait + length, a: places[from], b: places[to] });
  return [
    { ...trip('request', 'client', 'server', 1), label: '', page: false },
    { ...trip('response', 'server', 'client', 1), label: '', page: true },
    { ...trip('dns', 'client', 'dns', 1.4), label: site, page: false },
    { ...trip('number', 'dns', 'client', (m.end('number') - m.start('number')) * 0.55, 1.3), label: number, page: false },
    { ...trip('whole', 'client', 'server', 0.4, 1.7), label: number, page: false, low: true },
    { ...trip('whole', 'server', 'client', (m.end('whole') - m.start('whole')) * 0.62, 1.7), label: '', page: true, low: true },
  ];
};

function Journey(m: Moment) {
  const { t } = m;
  const names = { client: { en: 'Client', ar: 'العميل' }, server: { en: 'Server', ar: 'الخادم' }, less: { en: 'Less than a second', ar: 'أقل من ثانية' } } satisfies Record<string, Localized>;
  const all = trips(m);
  const now = all.find(({ from, to }) => t > from - 0.25 && t < to + 0.25);
  const lit = (a: Place, b: Place) => now && [now.a, now.b].every((spot) => spot === places[a] || spot === places[b]);
  const dns = ease(t, m.start('dns') - 0.2, 0.7);
  const arrive = [ease(t, m.start('two') - 0.6, 0.8), ease(t, m.start('two') - 0.3, 0.8)];
  const line = (on: unknown) => ({ stroke: on ? '#ffd04d' : 'var(--route)', strokeWidth: 5, strokeLinecap: 'round', strokeDasharray: '1 14', strokeDashoffset: on ? -t * 45 : 0, fill: 'none' }) as const;
  const asking = ease(t, m.start('find'), 0.4) * (1 - ease(t, m.start('dns'), 0.4));
  const numbers = ease(t, m.start('numbers') + 0.8, 0.5);
  return (
    <>
      <svg className="whole" viewBox="0 0 960 540">
        <path d="M300 342H660" {...line(lit('client', 'server'))} />
        {dns > 0 && <path d="M255 235L395 160" {...line(lit('client', 'dns'))} opacity={dns} />}
        <g transform={`translate(${places.client[0]} ${places.client[1] + (1 - arrive[0]) * 60})`} opacity={arrive[0]}><Island landmark="monitor" seed={3} /></g>
        <g transform={`translate(${places.server[0]} ${places.server[1] + (1 - arrive[1]) * 60})`} opacity={arrive[1]}><Island landmark="servers" seed={6} /></g>
        <g transform={`translate(${places.dns[0]} ${places.dns[1] + (1 - dns) * -50}) scale(.72)`} opacity={dns}>
          <Land seed={8}>
            <Box at={[-34, -28]} size={[66, 50, 15]} tone="pink" left={<Pages />} />
            <Box at={[-30, -26, 15]} size={[62, 48, 15]} tone="sun" left={<Pages />} />
            <Box at={[-34, -28, 30]} size={[64, 50, 15]} tone="sky" left={<Pages />} top={<text x={32} y={31} fontSize={20} fontWeight={800} textAnchor="middle" fill="#06223d" fontFamily="JetBrains Mono Variable">DNS</text>} />
          </Land>
        </g>
        <g className="tags" textAnchor="middle">
          <Tag x={places.client[0]} y={419} show={ease(t, m.start('client') + 0.3)}>{names.client[m.lang]}</Tag>
          <Tag x={places.server[0]} y={419} show={ease(t, m.start('server') + 0.3)}>{names.server[m.lang]}</Tag>
          <Tag x={places.dns[0] + 150} y={138} show={dns}>DNS</Tag>
          <Tag x={places.server[0]} y={196} show={numbers} code>{number}</Tag>
        </g>
        {asking > 0 && <text x={places.client[0] + 74} y={236 + Math.sin(t * 4) * 4} fontSize={76} fontWeight={800} fill="#ffd04d" opacity={asking} fontFamily="Alexandria Variable">{m.lang === 'ar' ? '؟' : '?'}</text>}
        {now && <Letter t={t} trip={now} />}
      </svg>
      <Show t={t} at={m.start('fast') + (m.end('fast') - m.start('fast')) * 0.5} style={{ position: 'absolute', insetInline: 0, insetBlockStart: 560 }}>
        <p className="stamp"><span>{names.less[m.lang]}</span></p>
      </Show>
    </>
  );
}

const Pages = () => <path d="M4 4H60M4 8H60M4 12H60" stroke="#fff" strokeWidth={1.6} opacity={0.75} />;

function Tag({ x, y, show, code = false, children }: { x: number; y: number; show: number; code?: boolean; children: string }) {
  if (!show) return null;
  const width = children.length * (code ? 11.5 : 14) + 34;
  return (
    <g transform={`translate(${x} ${y + (1 - show) * 16})`} opacity={show}>
      <rect x={-width / 2} y={-21} width={width} height={42} rx={21} fill={code ? '#ffd04d' : 'var(--surface)'} />
      <text y={7.5} fontSize={code ? 18 : 22} fill={code ? '#2b1c00' : 'var(--ink)'} fontFamily={code ? 'JetBrains Mono Variable' : undefined}>{children}</text>
    </g>
  );
}

function Letter({ t, trip }: { t: number; trip: ReturnType<typeof trips>[number] }) {
  const way = glide(t, trip.from, trip.to - trip.from);
  const shown = ease(t, trip.from - 0.25, 0.25) * (1 - ease(t, trip.to, 0.25));
  const height = (y: number) => (y < 200 ? y - 78 : y - 118);
  const x = mix(trip.a[0], trip.b[0], way);
  const y = mix(height(trip.a[1]), height(trip.b[1]), way) + Math.sin(way * Math.PI) * ('low' in trip ? 58 : -26); // low: under the DNS island
  return (
    <g transform={`translate(${x} ${y}) scale(${1.25 * shown})`}>
      {trip.page ? (
        <g><rect x={-19} y={-23} width={38} height={46} rx={4} fill="#fff" /><rect x={-14} y={-17} width={28} height={7} rx={2} fill="#ff7d5c" /><path d="M-14 -4H14M-14 3H14M-14 10H6" stroke="#8fb0b8" strokeWidth={3} /></g>
      ) : (
        <g><rect x={-23} y={-15} width={46} height={31} rx={4} fill="#ff7d5c" stroke="#fff" strokeWidth={3} /><path d="M-20 -12L0 4 20 -12" fill="none" stroke="#fff" strokeWidth={3} /></g>
      )}
      {trip.label && (
        <g transform="translate(0 -36)">
          <rect x={-trip.label.length * 5 - 12} y={-15} width={trip.label.length * 10 + 24} height={30} rx={15} fill="#04161d" />
          <text y={5.5} fontSize={16} textAnchor="middle" fill="#ffd873" fontFamily="JetBrains Mono Variable">{trip.label}</text>
        </g>
      )}
    </g>
  );
}

// ---------- The parts of an address ----------

function Address(m: Moment) {
  const parts: { id: string; code: string; color: string; name: Localized; text: Localized }[] = [
    { id: 'https', code: 'https://', color: 'coral', name: { en: 'How to talk', ar: 'كيف نتحدّث' }, text: { en: 'Encrypted, so others can’t read it', ar: 'محادثة مشفّرة لا يقرؤها أحد' } },
    { id: 'domain', code: 'www.example.com', color: 'sun', name: { en: 'Who to talk to', ar: 'مع من نتحدّث' }, text: { en: 'The domain name', ar: 'اسم النطاق' } },
    { id: 'path', code: '/books/history', color: 'aqua', name: { en: 'Which page', ar: 'أي صفحة' }, text: { en: 'The path', ar: 'المسار' } },
  ];
  const active = parts.findLast(({ id }) => m.t >= m.start(id) - 0.1)?.id;
  return (
    <div className="address">
      <p className="url" dir="ltr" style={{ opacity: ease(m.t, m.start('url') - 0.5) }}>
        {parts.map(({ id, code, color }) => (
          <span key={id} className={m.t >= m.start(id) - 0.1 ? `on ${color}` : undefined} style={{ opacity: active && active !== id && m.t < m.end('path') ? 0.45 : 1 }}>{code}</span>
        ))}
      </p>
      <div className="meanings" dir="ltr">
        {parts.map(({ id, color, name, text }) => (
          <div key={id}><Show t={m.t} at={m.start(id)}><div className={`meaning ${color}`} dir="auto">
            <h3>{name[m.lang]}</h3>
            <p>{text[m.lang]}</p>
          </div></Show></div>
        ))}
      </div>
    </div>
  );
}

// ---------- Three files become one page ----------

const clicked = (m: Version) => m.start('js') + (m.end('js') - m.start('js')) * 0.85;

function Files(m: Moment) {
  const { t } = m;
  const files: { id: string; name: string; color: string; text: Localized }[] = [
    { id: 'html', name: 'HTML', color: 'coral', text: { en: 'The content', ar: 'المحتوى' } },
    { id: 'css', name: 'CSS', color: 'aqua', text: { en: 'The look', ar: 'الشكل' } },
    { id: 'js', name: 'JavaScript', color: 'sun', text: { en: 'The behavior', ar: 'السلوك' } },
  ];
  const active = files.findLast(({ id }) => t >= m.start(id) - 0.1)?.id;
  const joined = t > m.start('join');
  const press = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - clicked(m)) / 0.35)));
  const come = glide(t, m.start('js') + 0.4, 1.2);
  const leave = ease(t, m.start('join'), 0.5);
  // The button stands at the end of the page's text, on the side where reading starts.
  const x = m.lang === 'ar' ? 745 : 170;
  return (
    <div className="split files-scene">
      <div className="window">
        <Browser address="www.example.com/books/history">
          <WebPage m={m} html={ease(t, m.start('html') + 0.3, 1.8)} css={ease(t, m.start('css') + 0.5, 0.8)} likes={t > clicked(m) + 0.1 ? 13 : 12} pressed={press} />
        </Browser>
        {come > 0 && leave < 1 && <div style={{ opacity: ease(come, 0, 0.3) * (1 - leave) }}><Pointer x={mix(560, x, come)} y={mix(330, 626, come)} press={press} /></div>}
      </div>
      <div className="files">
        {files.map(({ id, name, color, text }, i) => (
          <Show key={id} t={t} at={m.start('files') + 0.3 + i * 0.3}>
            <div className={`file ${color}${id === active && !joined ? ' active' : ''}`} style={{ transform: `scale(${1 + 0.05 * Math.sin(Math.PI * glide(t, m.start('join') + i * 0.12, 0.6))})` }}>
              <b dir="ltr">{name}</b>
              <span style={{ opacity: ease(t, m.start(id) + 0.3) }}>{text[m.lang]}</span>
            </div>
          </Show>
        ))}
      </div>
    </div>
  );
}

// ---------- Status codes ----------

function Codes(m: Moment) {
  const codes: { id: string; code: string; color: string; text: Localized; icon: ReactNode }[] = [
    { id: 'ok', code: '200', color: 'aqua', text: { en: 'All good', ar: 'تمّ بنجاح' }, icon: <Icon name="check" size={110} /> },
    { id: 'missing', code: '404', color: 'sun', text: { en: 'No such page', ar: 'الصفحة غير موجودة' }, icon: <b>{m.lang === 'ar' ? '؟' : '?'}</b> },
    { id: 'broken', code: '500', color: 'coral', text: { en: 'Server problem', ar: 'مشكلة في الخادم' }, icon: <b>!</b> },
  ];
  return (
    <div className="codes">
      {codes.map(({ id, code, color, text, icon }, i) => {
        const on = ease(m.t, m.start(id), 0.45);
        return (
          <div key={id} className={`code ${color}`} style={{ opacity: ease(m.t, m.start('code') - 0.3 + i * 0.2) * mix(0.35, 1, on), transform: `translateY(${(1 - on) * 26}px)` }}>
            <span className="sign-icon" style={{ opacity: on }}>{icon}</span>
            <strong>{code}</strong>
            <p style={{ opacity: on }}>{text[m.lang]}</p>
          </div>
        );
      })}
    </div>
  );
}
