const digits = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/** The numbers in one piece of a source map (base64 VLQ). */
function numbers(piece: string): number[] {
  const found: number[] = [];
  let value = 0;
  let shift = 0;
  for (const letter of piece) {
    const digit = digits.indexOf(letter);
    value += (digit & 31) << shift;
    shift += 5;
    if (digit & 32) continue;
    found.push(value & 1 ? -(value >> 1) : value >> 1);
    value = 0;
    shift = 0;
  }
  return found;
}

/**
 * Puts every line of the JavaScript back where it was in the TypeScript, by
 * adding empty lines where types used to be. An error while running then names
 * the line that the student sees.
 */
export function keepLines(js: string, mappings: string): string {
  const out: string[] = [];
  const maps = mappings.split(';');
  let source = 0;
  // What the compiler adds at the top, such as an import, has no line of its own.
  let added = '';
  js.replace(/^export \{\};$/m, '').replace(/\n?\/\/# sourceMappingURL=.*\s*$/, '').split('\n').forEach((line, i) => {
    let first: number | undefined;
    for (const piece of (maps[i] ?? '').split(',').filter(Boolean)) {
      source += numbers(piece)[2] ?? 0;
      first ??= source;
    }
    if (first === undefined && out.length === 0) {
      added += line && `${line} `;
      return;
    }
    while (first !== undefined && out.length < first) out.push('');
    out.push(line);
  });
  out[0] = added + (out[0] ?? '');
  return out.join('\n');
}
