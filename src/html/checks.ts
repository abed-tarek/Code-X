/** Small questions that the checks of the HTML exercises share. */

export const words = (element: Element | null | undefined): string => (element?.textContent ?? '').replace(/\s+/g, ' ').trim();

/** Is there text, and is it more than the "..." of the starter? */
export const isFilled = (element: Element | null | undefined, atLeast = 1): boolean => words(element).length >= atLeast && !/\.\.\./.test(words(element));

export const all = (root: ParentNode, selector: string): Element[] => [...root.querySelectorAll(selector)];

/** Words that say nothing about where a link goes. */
export const isVague = (text: string): boolean => /^(click here|here|click|link|read more|more|this link|اضغط هنا|هنا|انقر هنا|الرابط|رابط|المزيد|اقرأ المزيد)[.!]?$/i.test(text.trim());

/** Has the picture a real description, not a file name? */
export const isDescribed = (image: Element): boolean => {
  const alt = image.getAttribute('alt')?.trim() ?? '';
  return alt.length >= 5 && !/\.(jpe?g|png|webp|svg)$/i.test(alt) && !alt.includes('...');
};
