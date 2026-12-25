export const linesOf = (text: string) => (text === '' ? [] : text.split('\n'));

/** For every line of `a`, the line of `b` that it stayed. Lines without a partner are missing. */
function partners(a: string[], b: string[]): Map<number, number> {
  const same: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) same[i][j] = a[i] === b[j] ? same[i + 1][j + 1] + 1 : Math.max(same[i + 1][j], same[i][j + 1]);
  }
  const found = new Map<number, number>();
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) found.set(i++, j++);
    else if (same[i + 1][j] >= same[i][j + 1]) i += 1;
    else j += 1;
  }
  return found;
}

/** The lines that are gone (-), new (+) or the same, as `git diff` shows them. */
export function lineChanges(before = '', after = ''): string[] {
  const [a, b] = [linesOf(before), linesOf(after)];
  const stayed = partners(a, b);
  const out: string[] = [];
  let j = 0;
  a.forEach((line, i) => {
    const partner = stayed.get(i);
    if (partner === undefined) {
      out.push(`-${line}`);
      return;
    }
    while (j < partner) out.push(`+${b[j++]}`);
    out.push(` ${line}`);
    j += 1;
  });
  return [...out, ...b.slice(j).map((line) => `+${line}`)];
}

/** Joins two texts that began as `base`. Where both changed the same lines, both stay, between marks. */
export function mergeLines(base: string, ours: string, theirs: string, name: string): { text: string; conflict: boolean } {
  const [was, mine, other] = [linesOf(base), linesOf(ours), linesOf(theirs)];
  const [inMine, inOther] = [partners(was, mine), partners(was, other)];
  const out: string[] = [];
  let conflict = false;
  let [i, m, o] = [0, 0, 0];
  for (let next = 0; next <= was.length; next += 1) {
    // Up to the next line that nobody touched.
    if (next < was.length && !(inMine.has(next) && inOther.has(next))) continue;
    const [toMine, toOther] = next < was.length ? [inMine.get(next)!, inOther.get(next)!] : [mine.length, other.length];
    const [old, a, b] = [was.slice(i, next), mine.slice(m, toMine), other.slice(o, toOther)].map((lines) => JSON.stringify(lines));
    if (a === b || b === old) out.push(...mine.slice(m, toMine));
    else if (a === old) out.push(...other.slice(o, toOther));
    else {
      conflict = true;
      out.push('<<<<<<< HEAD', ...mine.slice(m, toMine), '=======', ...other.slice(o, toOther), `>>>>>>> ${name}`);
    }
    if (next < was.length) out.push(was[next]);
    [i, m, o] = [next + 1, toMine + 1, toOther + 1];
  }
  return { text: out.join('\n'), conflict };
}
