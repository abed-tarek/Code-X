import { parsePage, placePictures } from '../html/page';
import type { Color } from './color';

/** The computed values that exercises may ask about. */
const properties = [
  'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'marginTop', 'marginBottom', 'borderTopWidth', 'borderTopStyle', 'borderTopLeftRadius',
  'boxSizing', 'boxShadow', 'fontSize', 'fontFamily', 'fontWeight', 'lineHeight', 'textDecorationLine', 'display', 'transitionDuration', 'transitionProperty',
] as const;

/** Where an element stands and how it looks. */
export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
  ink: Color;
  paper: Color;
  style: Record<(typeof properties)[number], string>;
}

export interface StyleRule {
  selector: string;
  /** The conditions around it, such as "(min-width: 700px)". Empty when there are none. */
  media: string;
  style: Record<string, string>;
}

/** What a frame of one width reports. */
export interface Look {
  run: string;
  /** The width of the frame. The page that shows the frame fills it in. */
  width: number;
  /** How wide the content is. More than `width` means that the page scrolls sideways. */
  scrollWidth: number;
  /** The body, and then every element inside it in the order of the document. */
  boxes: Box[];
  rules: StyleRule[];
}

export interface LookMessage {
  codexLook: Look;
}

/**
 * Runs inside the frame, where it is sent as text. So it can only use what is
 * inside it.
 */
function measure(run: string, names: readonly string[]) {
  const pen = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
  const read = (color: string) => {
    pen.clearRect(0, 0, 1, 1);
    pen.fillStyle = color;
    pen.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = pen.getImageData(0, 0, 1, 1).data;
    return [red, green, blue, alpha / 255];
  };
  const send = () => {
    const boxes = [document.body, ...document.body.querySelectorAll('*')].map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      const computed = getComputedStyle(element) as unknown as Record<string, string>;
      return { x, y, width, height, ink: read(computed.color), paper: read(computed.backgroundColor), style: Object.fromEntries(names.map((name) => [name, computed[name]])) };
    });
    const rules: object[] = [];
    const collect = (list: CSSRuleList, media: string) => {
      for (const rule of list) {
        if (rule instanceof CSSStyleRule) {
          rules.push({ selector: rule.selectorText, media, style: Object.fromEntries([...rule.style].map((name) => [name, rule.style.getPropertyValue(name)])) });
        }
        const inner = (rule as CSSGroupingRule).cssRules;
        if (inner?.length) collect(inner, rule instanceof CSSMediaRule ? `${media} ${rule.media.mediaText}`.trim() : media);
      }
    };
    collect((document.getElementById('student') as HTMLStyleElement).sheet!.cssRules, '');
    const root = document.documentElement;
    parent.postMessage({ codexLook: { run, scrollWidth: root.scrollWidth, boxes, rules } }, '*');
  };
  addEventListener('load', send);
}

/** A page of a lesson with the student's styles. With `check`, it reports how it looks. */
export function buildStyled(html: string, css: string, lang: string, check?: { nonce: string; run: string }): string {
  const doc = parsePage(html);
  doc.documentElement.lang = lang;
  doc.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  placePictures(doc);
  // Styles can't close their own element early this way.
  const safe = css.replace(/<\//g, '<\\/');
  // The reset of the text font keeps Arabic readable in browsers whose default has no Arabic letters.
  doc.head.innerHTML = `${check ? `<meta http-equiv="Content-Security-Policy" content="script-src 'nonce-${check.nonce}'"><script nonce="${check.nonce}">(${measure.toString()})(${JSON.stringify(check.run)}, ${JSON.stringify(properties)})</script>` : ''}<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base target="_blank"><style>html{font-family:system-ui,sans-serif;background:#fff}</style><style id="student">\n${safe}\n</style>`;
  return `<!DOCTYPE html>${doc.documentElement.outerHTML}`;
}

/** The page as the checks of an exercise see it. */
export interface Seen {
  /** Every element that fits the selector, at the given width or at the first one. */
  all: (selector: string, width?: number) => Box[];
  /** The first one. */
  one: (selector: string, width?: number) => Box;
  /** Does the page scroll sideways at this width? */
  overflows: (width: number) => boolean;
  rules: StyleRule[];
}

export function seePage(html: string, looks: Look[]): Seen {
  const { body } = parsePage(html);
  const elements = [body, ...body.querySelectorAll('*')];
  const at = (width?: number) => looks.find((look) => look.width === width) ?? looks[0];
  const all = (selector: string, width?: number) => at(width).boxes.filter((_, i) => elements[i]?.matches(selector));
  return {
    all,
    one: (selector, width) => all(selector, width)[0],
    overflows: (width) => at(width).scrollWidth > width + 1,
    rules: looks[0].rules,
  };
}
