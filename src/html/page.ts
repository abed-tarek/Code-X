import { pictures } from './pictures';

/** Is this a whole document, or only a piece of one? */
export const isWhole = (code: string): boolean => /<html[\s>]/i.test(code);

export const parsePage = (code: string): Document => new DOMParser().parseFromString(code, 'text/html');

/** Puts the pretend folder's pictures in place of their paths. */
export function placePictures(doc: Document): void {
  for (const image of doc.querySelectorAll('img[src]')) {
    const src = image.getAttribute('src')!.trim();
    if (!/^(https?|data):/i.test(src)) image.setAttribute('src', pictures[src.replace(/^\.\//, '')] ?? 'data:,');
  }
}

/** A code for one frame, so that only our own script may run in it. */
export const newNonce = (): string => [...crypto.getRandomValues(new Uint8Array(16))].map((byte) => byte.toString(16).padStart(2, '0')).join('');

/** What the page inside the frame sends when its form is submitted. */
export interface FormMessage {
  codexForm: [name: string, value: string][];
}

const sendForm = `addEventListener('submit', (event) => {
  event.preventDefault();
  const entries = [...new FormData(event.target, event.submitter)].map(([name, value]) => [name, typeof value === 'string' ? value : value.name]);
  parent.postMessage({ codexForm: entries }, '*');
});`;

/**
 * The student's code as a page to show in a frame: with our small stylesheet,
 * and with the pretend folder's pictures in place of their paths.
 *
 * `nonce` is for pages whose form can be sent. Such a frame has to allow
 * scripts, and the nonce makes sure that ours is the only one that runs.
 */
export function buildPage(code: string, lang: string, nonce?: string): string {
  const doc = parsePage(code);
  // A whole page says these things itself, and the lesson shows what happens when it doesn't.
  if (!isWhole(code)) {
    doc.documentElement.lang = lang;
    doc.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  placePictures(doc);
  const head: string[] = [];
  if (nonce) head.push(`<meta http-equiv="Content-Security-Policy" content="script-src 'nonce-${nonce}'"><script nonce="${nonce}">${sendForm}</script>`);
  // Links would otherwise replace the page in the small frame.
  head.push('<base target="_blank">');
  head.push('<style>body{font:16px/1.6 system-ui,sans-serif;margin:16px;color:#07313d;background:#fff}img{max-width:100%;height:auto}th,td{padding:4px 12px;border:1px solid #a9c6cb;text-align:start}table{border-collapse:collapse}input,select,textarea,button{font:inherit}</style>');
  doc.head.insertAdjacentHTML('afterbegin', head.join(''));
  return `<!DOCTYPE html>${doc.documentElement.outerHTML}`;
}

export type Spoken =
  | { kind: 'text' | 'link' | 'button' | 'image' | 'field'; text: string }
  /** Something a listener can't make sense of. */
  | { kind: 'imageUnknown'; text: string }
  | { kind: 'fieldUnknown' | 'linkUnknown' | 'buttonUnknown' }
  | { kind: 'heading'; text: string; level: number }
  | { kind: 'list'; count: number }
  | { kind: 'table'; rows: number; columns: number }
  | { kind: 'region'; region: 'header' | 'nav' | 'main' | 'aside' | 'footer' };

const regions: Record<string, 'header' | 'nav' | 'main' | 'aside' | 'footer'> = { HEADER: 'header', NAV: 'nav', MAIN: 'main', ASIDE: 'aside', FOOTER: 'footer' };

const plain = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();

/** The words inside an element, with the descriptions of its pictures. */
const wordsIn = (element: Element) => plain([element.textContent, ...[...element.querySelectorAll('img')].map((image) => image.alt)].join(' '));

/** The label of a form field. An empty text means there is none. */
export function fieldName(field: Element): string {
  const label = (field as HTMLInputElement).labels?.[0];
  // A label around a list of choices must not include the choices.
  const own = label && [...label.childNodes].filter((node) => !(node instanceof Element) || !node.matches('input, select, textarea'));
  return plain(field.getAttribute('aria-label')) || plain(own?.map((node) => node.textContent).join(' '));
}

const phrasing = 'strong, em, b, i, span, small, mark, code, abbr, time, u, sub, sup, bdi';
const speaksForItself = 'a, button, img, input, select, textarea, label';

/** A simplified account of what a screen reader says, from top to bottom. */
export function readAloud(doc: Document): Spoken[] {
  const said: Spoken[] = [];

  const inside = (parent: Element): void => {
    let words = '';
    const flush = () => {
      // A full stop left over after a link is not worth a line.
      if (/[\p{L}\p{N}]/u.test(words)) said.push({ kind: 'text', text: plain(words) });
      words = '';
    };
    for (const node of parent.childNodes) {
      if (!(node instanceof Element)) {
        if (node.nodeType === Node.TEXT_NODE) words += node.textContent;
      } else if (node.matches(phrasing) && !node.querySelector(speaksForItself)) {
        words += node.textContent;
      } else {
        flush();
        visit(node);
      }
    }
    flush();
  };

  const visit = (element: Element): void => {
    const tag = element.tagName;
    if (element.matches('script, style, title, template, br, hr, input[type=hidden]') || element.getAttribute('aria-hidden') === 'true') return;
    if (/^H[1-6]$/.test(tag)) {
      said.push({ kind: 'heading', level: Number(tag[1]), text: wordsIn(element) });
    } else if (element.matches('a[href]')) {
      const text = wordsIn(element);
      said.push(text ? { kind: 'link', text } : { kind: 'linkUnknown' });
    } else if (element.matches('button, input[type=submit], input[type=button]')) {
      const text = plain(element.getAttribute('aria-label')) || wordsIn(element) || plain(element.getAttribute('value'));
      said.push(text ? { kind: 'button', text } : { kind: 'buttonUnknown' });
    } else if (tag === 'IMG') {
      const alt = element.getAttribute('alt');
      if (alt === null) said.push({ kind: 'imageUnknown', text: element.getAttribute('src')?.split('/').at(-1) ?? '' });
      else if (plain(alt)) said.push({ kind: 'image', text: plain(alt) });
    } else if (element.matches('input, select, textarea')) {
      const text = fieldName(element);
      said.push(text ? { kind: 'field', text } : { kind: 'fieldUnknown' });
    } else if (tag === 'LABEL' && (element as HTMLLabelElement).control) {
      // Its words are heard as the name of the field.
      const control = (element as HTMLLabelElement).control!;
      if (element.contains(control)) visit(control);
    } else {
      if (tag in regions) said.push({ kind: 'region', region: regions[tag] });
      if (element.matches('ul, ol')) said.push({ kind: 'list', count: element.querySelectorAll(':scope > li').length });
      if (tag === 'TABLE') {
        const rows = [...(element as HTMLTableElement).rows];
        said.push({ kind: 'table', rows: rows.length, columns: Math.max(0, ...rows.map((row) => row.cells.length)) });
      }
      inside(element);
    }
  };

  inside(doc.body);
  return said;
}
