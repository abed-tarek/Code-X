import { newNonce, parsePage, placePictures } from '../html/page';
import { MAX_LINES, show, withoutComments } from '../runner/program';
import { guardLoops, linkFiles, placeOf, type SourceFile } from './files';

/** What the pretend server says to an address that starts with `url`. */
export interface Reply {
  url: string;
  /** Only if the address also has this in it, in small letters. */
  has?: string;
  body: unknown;
  status?: number;
  /** How long it takes, in milliseconds. */
  wait?: number;
}

/** What can go wrong between the page and the server. */
export type Trouble = 'none' | 'slow' | 'error' | 'offline';

/** What a check of an exercise can do with the page, as a visitor would. */
export interface LivePage {
  one: <T extends HTMLElement = HTMLElement>(selector: string) => T | null;
  all: <T extends HTMLElement = HTMLElement>(selector: string) => T[];
  /** The text of the first element, without spaces around it. Empty if there is none. */
  text: (selector: string) => string;
  click: (selector: string) => void;
  /** Writes in a field. */
  type: (selector: string, value: string) => void;
  /** Sends a form. */
  send: (selector: string) => void;
  /** Waits until something is true, but not forever. */
  until: (test: () => unknown, limit?: number) => Promise<boolean>;
  wait: (time: number) => Promise<void>;
  /** The console. */
  lines: string[];
  /** The addresses that were asked for. */
  asked: string[];
  /** True once a form has reloaded the page. */
  reloaded: () => boolean;
  /** What the browser remembers. */
  stored: () => Record<string, string>;
  /** What a file of the project exports. */
  load: (name: string) => Promise<Record<string, any>>;
  /** The names of the rules that the accessibility checker finds broken. */
  audit: () => Promise<string[]>;
  /** All files without their comments. */
  code: string;
}

/** Runs inside the page, where it is sent as text. So it can only use `page`. */
export type LiveTest = (page: LivePage) => boolean | Promise<boolean>;

export type LiveProblem = { kind: 'error'; message: string; file?: string; line?: number } | { kind: 'endless' };

/** What became of one of the student's tests. */
export interface TestResult {
  name: string;
  passed: boolean;
  message?: string;
  file?: string;
  line?: number;
}

/** Something the accessibility checker found. */
export interface AuditIssue {
  rule: string;
  help: string;
  /** The HTML of the elements. */
  places: string[];
}

/** Everything a page can tell the lesson. */
export type LiveMessage =
  | { type: 'line'; text: string }
  | { type: 'problem'; problem: LiveProblem }
  | { type: 'stored'; stored: Record<string, string> }
  /** A form was sent, which loads the page again. */
  | { type: 'reload' }
  | { type: 'tests'; results: TestResult[] }
  | { type: 'audit'; issues: AuditIssue[] }
  | { type: 'checked'; passed: boolean; stored: Record<string, string> };

interface Setup {
  files: { place: string; name: string; code: string }[];
  code: string;
  maxLines: number;
  server: Reply[];
  trouble: Trouble;
  stored: Record<string, string>;
  /** The page starts with React, which puts the first file on it. */
  react: boolean;
  /** The page runs the student's tests instead of the app. */
  tests: boolean;
  /** The page looks for accessibility problems in itself. */
  audit: boolean;
  /** Sent back with every message, so that answers of an older page are not mixed up. */
  run: string;
}

/** Runs first inside the frame, where it is sent as text. */
function boot(setup: Setup, show: (value: any, inside: any[]) => string, load: (place: string) => Promise<Record<string, any>>, test?: LiveTest) {
  const scope = window as any;
  const post = (message: LiveMessage) => parent.postMessage({ codexLive: setup.run, ...message }, '*');
  const natural = { fetch: scope.fetch, setTimeout: scope.setTimeout.bind(window) };
  const wait = (time: number) => new Promise<void>((done) => natural.setTimeout(done, time));

  // The console
  const lines: string[] = [];
  const log = (...all: any[]) => {
    // "%s" stands for the next value.
    const rest = all.slice(1);
    const values = typeof all[0] === 'string' && /%[sdo]/.test(all[0]) ? [all[0].replace(/%[sdo]/g, () => show(rest.shift() ?? '', [])), ...rest] : all;
    if (lines.length > setup.maxLines) return;
    lines.push(values.map((value) => show(value, [])).join(' '));
    post(lines.length > setup.maxLines ? { type: 'problem', problem: { kind: 'endless' } } : { type: 'line', text: lines.at(-1)! });
  };
  // The rest stays, because React uses some of it.
  scope.console = { ...scope.console, log, info: log, warn: log, error: log, debug: log, table: log };

  // Files. Each gets an address of its own, so that errors name the right line.
  const names = new Map<string, string>();
  const imports: Record<string, string> = {};
  for (const { place, name, code } of setup.files) {
    imports[place] = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    names.set(imports[place], name);
  }
  if (scope.codexModules) {
    const modules: Record<string, Record<string, unknown>> = scope.codexModules;
    for (const [name, content] of Object.entries(modules)) {
      const names = Object.keys(content).filter((key) => /^[A-Za-z_$][\w$]*$/.test(key) && key !== 'default');
      const code = `const all = codexModules[${JSON.stringify(name)}];\nexport default all.default ?? all;\n${names.map((key) => `export const ${key} = all.${key};`).join('\n')}`;
      imports[name] = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    }
  }
  const map = document.createElement('script');
  map.type = 'importmap';
  map.textContent = JSON.stringify({ imports });
  document.head.append(map);

  // A page out of sight must not take the cursor away from the editor. So it only
  // remembers what would have the focus.
  if (test || setup.tests) {
    let current: HTMLElement | null = null;
    const move = (next: HTMLElement | null) => {
      const old = active();
      if (old === next || (!next && !current)) return;
      current = next;
      if (old !== document.body) {
        old.dispatchEvent(new FocusEvent('blur', { relatedTarget: next }));
        old.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: next }));
      }
      if (next && current === next) {
        next.dispatchEvent(new FocusEvent('focus', { relatedTarget: old }));
        next.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: old }));
      }
    };
    const active = () => (current?.isConnected ? current : document.body);
    HTMLElement.prototype.focus = function () {
      if (this.matches('a[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable]') && !this.matches(':disabled, [hidden] *, [inert], [inert] *')) move(this);
    };
    HTMLElement.prototype.blur = function () {
      if (this === current) move(null);
    };
    Object.defineProperty(document, 'activeElement', { get: active });
  }

  // Errors
  const placeIn = (error: any) => [...String(error?.stack ?? '').matchAll(/(blob:[^\s)]+?):(\d+)(?::\d+)?/g)].find(([, address]) => names.has(address));
  let broken = false;
  const report = (message: string, address?: string, line?: number) => {
    if (broken) return;
    broken = true;
    // A place outside the student's files would only confuse.
    const file = names.get(address ?? '');
    post({ type: 'problem', problem: { kind: 'error', message: message.replace(/^Uncaught (\(in promise\) )?/, ''), file, line: file && line ? line : undefined } });
  };
  addEventListener('error', (event) => {
    // A picture that is missing has no message.
    if (!event.message) return;
    // React reports errors itself, so the place is only in the error.
    const place = names.has(event.filename) ? null : placeIn(event.error);
    report(event.error ? show(event.error, []) : event.message, place?.[1] ?? event.filename, place ? Number(place[2]) : event.lineno);
  });
  addEventListener('unhandledrejection', ({ reason }) => {
    const place = placeIn(reason);
    report(show(reason, []), place?.[1], place ? Number(place[2]) : undefined);
  });

  // Loops
  let started = 0;
  let stopped = false;
  scope.codexTick = () => {
    const now = performance.now();
    if (!started) {
      started = now;
      natural.setTimeout(() => (started = 0), 0);
    }
    if (now - started > 1000) stopped = true;
    if (stopped) {
      if (!broken) post({ type: 'problem', problem: { kind: 'endless' } });
      broken = true;
      throw new Error('Stopped');
    }
    return true;
  };

  // The server
  const asked: string[] = [];
  scope.fetch = async (address: any, options?: RequestInit) => {
    const url = String(address?.url ?? address);
    const plain = decodeURIComponent(url.replace(/\+/g, ' ')).toLowerCase();
    asked.push(url);
    const reply = setup.server.find((item) => plain.replace(/^\.?\//, '').startsWith(item.url.toLowerCase()) && plain.includes(item.has ?? ''));
    await wait(setup.trouble === 'slow' ? 3000 : (reply?.wait ?? 400));
    options?.signal?.throwIfAborted();
    // An address nobody has heard of behaves like a broken connection.
    if (setup.trouble === 'offline' || (!reply && /^https?:/.test(url))) throw new TypeError('Failed to fetch');
    if (setup.trouble === 'error') return new Response('{"error":true}', { status: 500, statusText: 'Internal Server Error' });
    if (!reply) return new Response('Not found', { status: 404, statusText: 'Not Found' });
    return new Response(JSON.stringify(reply.body), { status: reply.status ?? 200, headers: { 'content-type': 'application/json' } });
  };

  // The memory of the browser. The real one is closed in a frame like this.
  const stored = new Map(Object.entries(setup.stored));
  const changed = () => post({ type: 'stored', stored: Object.fromEntries(stored) });
  const storage = {
    getItem: (key: string) => stored.get(String(key)) ?? null,
    setItem: (key: string, value: unknown) => {
      stored.set(String(key), String(value));
      changed();
    },
    removeItem: (key: string) => {
      stored.delete(String(key));
      changed();
    },
    clear: () => {
      stored.clear();
      changed();
    },
    key: (i: number) => [...stored.keys()][i] ?? null,
    get length() {
      return stored.size;
    },
  };
  for (const name of ['localStorage', 'sessionStorage']) Object.defineProperty(window, name, { value: storage });

  // Sending a form loads the page again, unless the code prevents it.
  let reloaded = false;
  addEventListener('submit', (event) => {
    if (event.defaultPrevented) return;
    event.preventDefault();
    reloaded = true;
    post({ type: 'reload' });
  });
  // Links would replace the page in the small frame.
  addEventListener('click', (event) => {
    const link = (event.target as Element).closest?.('a[href]');
    if (link && !link.getAttribute('href')!.startsWith('#')) event.preventDefault();
  });

  const one = (selector: string) => document.querySelector<HTMLElement>(selector);
  const must = (selector: string): any => {
    const element = one(selector);
    if (!element) throw new Error(`No ${selector}`);
    return element;
  };
  const until = async (check: () => unknown, limit = 1500) => {
    for (let spent = 0; ; spent += 25) {
      try {
        if (check()) return true;
      } catch {
        // Not there yet.
      }
      if (spent >= limit) return false;
      await wait(25);
    }
  };
  const audit = async (): Promise<AuditIssue[]> => {
    // The practice page has no tab, so its title doesn't matter.
    const { violations } = await scope.axe.run(document, { resultTypes: ['violations'], rules: { 'document-title': { enabled: false } } });
    return violations.map(({ id, help, nodes }: any) => ({ rule: id, help, places: nodes.map(({ html }: any) => html) }));
  };
  const page: LivePage = {
    one: one as LivePage['one'],
    all: ((selector: string) => [...document.querySelectorAll(selector)]) as LivePage['all'],
    text: (selector) => one(selector)?.textContent?.trim() ?? '',
    click: (selector) => must(selector).click(),
    type: (selector, value) => {
      const field = must(selector);
      // Writes past React, which otherwise thinks that nothing has changed.
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value')!.set!.call(field, value);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
    },
    send: (selector) => must(selector).requestSubmit(),
    until,
    wait,
    lines,
    asked,
    reloaded: () => reloaded,
    stored: () => Object.fromEntries(stored),
    load: (name) => load(setup.files.find((file) => file.name === name)!.place),
    audit: async () => (await audit()).map(({ rule }) => rule),
    code: setup.code,
  };
  scope.codexTested = async () => {
    const results: TestResult[] = await scope.codexRunTests((error: unknown) => {
      const place = placeIn(error);
      return place ? { file: names.get(place[1]), line: Number(place[2]) } : {};
    });
    post({ type: 'tests', results });
  };

  addEventListener('DOMContentLoaded', () => {
    let ready = false;
    const main = document.createElement('script');
    main.type = 'module';
    main.src = imports[setup.files.at(setup.react || setup.tests ? -1 : 0)!.place];
    main.onload = main.onerror = () => (ready = true);
    document.body.append(main);
    if (setup.audit) {
      // Effects may still add something.
      void until(() => ready).then(() => wait(200)).then(audit).then((issues) => post({ type: 'audit', issues }));
    }
    if (!test) return;
    void (async () => {
      await until(() => ready);
      let passed = false;
      try {
        passed = (await test(page)) === true;
      } catch {
        // Something the check needs isn't there, so it has not passed.
      }
      post({ type: 'checked', passed: passed && !stopped, stored: Object.fromEntries(stored) });
    })();
  });
}

/** Code can't close its own script element early this way. */
const safe = (text: string) => text.replace(/<(?=\/script|!--)/gi, '\\u003c');

/** Nothing can be loaded or sent. The code may do what it likes with its own page. */
const policy = "default-src 'none'; script-src 'unsafe-inline' blob:; style-src 'unsafe-inline'; img-src data:; form-action 'none'";

const look =
  "body{font:16px/1.6 system-ui,sans-serif;margin:16px;color:#07313d;background:#fff}img{max-width:100%;height:auto}button,input,select,textarea{font:inherit}button{padding:8px 16px;border:0;border-radius:8px;background:#07313d;color:#fff;cursor:pointer}button:disabled{opacity:.5}input,select{max-width:100%;padding:8px 12px;border:2px solid #a9c6cb;border-radius:8px}[hidden]{display:none!important}.codex-address{margin:-16px -16px 16px;padding:8px 16px;background:#dfeef0}.codex-address input{box-sizing:border-box;width:100%;padding:4px 12px;border:0;border-radius:99px;font-family:monospace}";

/** What Vite calls main.tsx. */
const starter = (first: string) => `import { createRoot } from 'react-dom/client';\nimport { jsx } from 'react/jsx-runtime';\nimport App from '${placeOf(first)}';\ncreateRoot(document.querySelector('#root')).render(jsx(App, {}));`;

/** Runs every test file. They have their own way to put the app on the page. */
const testStarter = (names: string[]) => `${names.filter(isTest).map((name) => `import '${placeOf(name)}';`).join('\n')}\nvoid codexTested();`;

export const isTest = (name: string) => /\.test\.[jt]sx?$/.test(name);

export interface LiveSource {
  html: string;
  css?: string;
  files: SourceFile[];
  lang: string;
  /** The script of React, for files that need it. The first file exports the app. */
  react?: string;
  /** The script of the accessibility checker. */
  axe?: string;
}

interface LiveOptions {
  run: string;
  server?: Reply[];
  trouble?: Trouble;
  stored?: Record<string, string>;
  test?: LiveTest;
  /** Run the student's tests. Then `react` has to be the script that can. */
  tests?: true;
  /** Look for accessibility problems. */
  audit?: true;
}

function buildDocument({ html, css = '', lang }: LiveSource, first: string): Document {
  const doc = parsePage(html);
  doc.documentElement.lang = lang;
  doc.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  placePictures(doc);
  doc.head.innerHTML = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${first}<style>${look}${css}</style>`;
  return doc;
}

const write = (doc: Document) => `<!DOCTYPE html>${doc.documentElement.outerHTML}`;

/** A page with the student's files. With `test`, it checks itself and reports. */
export function buildLive(source: LiveSource, options: LiveOptions): string {
  const names = source.files.map(({ name }) => name);
  const setup: Setup = {
    files: [
      ...source.files.map(({ name, code }) => ({ name, place: placeOf(name), code: guardLoops(linkFiles(code, names)) })),
      ...(source.react ? [{ name: 'main.tsx', place: placeOf('main.tsx'), code: options.tests ? testStarter(names) : starter(names[0]) }] : []),
    ],
    react: Boolean(source.react),
    tests: options.tests ?? false,
    audit: options.audit ?? false,
    code: withoutComments(source.files.map(({ code }) => code).join('\n')),
    maxLines: MAX_LINES,
    server: options.server ?? [],
    trouble: options.trouble ?? 'none',
    stored: options.stored ?? {},
    run: options.run,
  };
  const start = `(${boot})(${JSON.stringify(setup)}, ${show}, (place) => import(place)${options.test ? `, ${options.test}` : ''})`;
  return write(buildDocument(source, `<meta http-equiv="Content-Security-Policy" content="${policy}">${[source.react, source.axe].map((script) => (script ? `<script>${safe(script)}</script>` : '')).join('')}<script>${safe(start)}</script>`));
}

/** The finished page as one file that works on its own. */
export function buildSaved(source: LiveSource): string {
  const doc = buildDocument(source, '');
  const script = doc.createElement('script');
  script.type = 'module';
  script.textContent = `\n${safe(source.files[0].code)}\n`;
  doc.body.append(script);
  return write(doc);
}

export interface LiveCheck {
  test: LiveTest;
  /** Runs after the page has been closed and opened again, with what the browser remembers. */
  again?: LiveTest;
  /** Other answers than those of the exercise. */
  server?: Reply[];
  trouble?: Trouble;
}

/** Longer than any check should need. */
const TIME_LIMIT = 9000;

/** Opens the page out of sight until it has said what we want to know, or never will. */
function openHidden<T>(source: LiveSource, options: Omit<LiveOptions, 'run'>, otherwise: T, listen: (message: LiveMessage) => T | undefined): Promise<T> {
  return new Promise((resolve) => {
    const run = newNonce();
    const holder = document.createElement('div');
    holder.className = 'measure';
    holder.setAttribute('aria-hidden', 'true');
    const frame = document.createElement('iframe');
    frame.tabIndex = -1;
    frame.style.width = '700px';
    frame.setAttribute('sandbox', 'allow-scripts allow-forms');
    frame.srcdoc = buildLive(source, { ...options, run });
    const finish = (result: T) => {
      clearTimeout(timer);
      removeEventListener('message', receive);
      holder.remove();
      resolve(result);
    };
    const receive = ({ source: from, data }: MessageEvent) => {
      if (from !== frame.contentWindow || data?.codexLive !== run) return;
      const result = listen(data as LiveMessage);
      if (result !== undefined) finish(result);
    };
    const timer = setTimeout(() => finish(otherwise), TIME_LIMIT);
    addEventListener('message', receive);
    holder.append(frame);
    document.body.append(holder);
  });
}

type Used = { passed: boolean; stored: Record<string, string> };

/** Lets one check use the page. */
const useOnce = (source: LiveSource, options: Omit<LiveOptions, 'run'>) =>
  openHidden<Used>(source, options, { passed: false, stored: {} }, (message) => (message.type === 'checked' ? { passed: message.passed === true, stored: message.stored } : undefined));

export interface Tested {
  results: TestResult[];
  lines: string[];
  /** Why there may be no results. */
  problem?: LiveProblem;
}

/** Runs the student's test files. */
export function runTests(source: LiveSource, server?: Reply[]): Promise<Tested> {
  const lines: string[] = [];
  return openHidden<Tested>(source, { server, tests: true }, { results: [], lines, problem: { kind: 'endless' } }, (message) => {
    if (message.type === 'line') lines.push(message.text);
    if (message.type === 'problem') return { results: [], lines, problem: message.problem };
    return message.type === 'tests' ? { results: message.results, lines } : undefined;
  });
}

/** What the accessibility checker says about the page as it opens. Null if the page doesn't run. */
export const auditPage = (source: LiveSource, server?: Reply[]) =>
  openHidden<AuditIssue[] | null>(source, { server, audit: true }, null, (message) => {
    if (message.type === 'problem') return null;
    return message.type === 'audit' ? message.issues : undefined;
  });

export async function checkLive(source: LiveSource, { test, again, server, trouble }: LiveCheck, usual?: Reply[]): Promise<boolean> {
  const options = { server: server ?? usual, trouble };
  const first = await useOnce(source, { ...options, test });
  if (!first.passed || !again) return first.passed;
  return (await useOnce(source, { ...options, test: again, stored: first.stored })).passed;
}
