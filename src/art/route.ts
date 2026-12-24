export type Point = [x: number, y: number];

/** A smooth curve through the points (Catmull-Rom drawn as Béziers). */
export function smoothPath(points: Point[]): string {
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))];
  const n = (value: number) => value.toFixed(1);
  let path = `M${n(points[0][0])} ${n(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    path += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return path;
}

/** Evenly scattered spots for small waves. The same size gives the same spots. */
export function waveSpots(width: number, height: number, gap = 120): Point[] {
  const spots: Point[] = [];
  for (let row = 0; row * gap < height; row++) {
    for (let col = 0; col * gap < width; col++) {
      const jitter = (n: number) => ((Math.sin((row * 57 + col * 131 + n) * 12.9898) * 43758.5453) % 1) * gap * 0.35;
      spots.push([col * gap + gap / 2 + jitter(1), row * gap + gap / 2 + jitter(2)]);
    }
  }
  return spots;
}
