// Island outlines. A seed always gives the same shape.

type Point = [number, number];

const line = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');

function outline(seed: number, rx: number, ry: number): Point[] {
  const steps = 72;
  return Array.from({ length: steps }, (_, i) => {
    const angle = (i / steps) * Math.PI * 2;
    const wobble =
      1 +
      0.07 * Math.sin(angle * 2 + seed * 1.7) +
      0.045 * Math.sin(angle * 3 + seed * 2.9) +
      0.025 * Math.sin(angle * 5 + seed * 4.1);
    return [Math.cos(angle) * rx * wobble, Math.sin(angle) * ry * wobble];
  });
}

export interface BlobPaths {
  top: string;
  /** The cliff below the top edge, `depth` tall. */
  side: string;
  /** The lower, darker half of that cliff. */
  foot: string;
}

export function blob(seed: number, rx: number, ry: number, depth: number): BlobPaths {
  const edge = outline(seed, rx, ry);
  const right = edge.reduce((best, p, i) => (p[0] > edge[best][0] ? i : best), 0);
  const left = edge.reduce((best, p, i) => (p[0] < edge[best][0] ? i : best), 0);
  // Walk from the rightmost point along the front (y grows downwards) to the leftmost.
  const front: Point[] = [];
  for (let i = right; ; i = (i + 1) % edge.length) {
    front.push(edge[i]);
    if (i === left) break;
  }
  const lowered = (amount: number) =>
    front.map(([x, y]): Point => [x * (1 - 0.06 * amount), y * (1 - 0.04 * amount) + depth * amount]);
  const bottom = lowered(1).reverse();
  return {
    top: `M${line(edge)}Z`,
    side: `M${line(front)}L${line(bottom)}Z`,
    foot: `M${line(lowered(0.55))}L${line(bottom)}Z`,
  };
}
