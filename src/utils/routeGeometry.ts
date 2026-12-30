export interface Point {
  x: number;
  y: number;
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Smooth vertical "snake" through a series of measured points. Each segment
 * leaves and arrives vertically, which makes the route feel hand-drawn while
 * always connecting the real DOM positions of every stop.
 */
export function buildRoutePath(points: Point[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${round(points[0].x)} ${round(points[0].y)}`;

  let path = `M ${round(points[0].x)} ${round(points[0].y)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    if (!start || !end) continue;

    const deltaY = end.y - start.y;
    const direction = deltaY >= 0 ? 1 : -1;
    const bend = Math.max(Math.abs(deltaY) * 0.52, 28);

    const controlOne = { x: start.x, y: start.y + direction * bend };
    const controlTwo = { x: end.x, y: end.y - direction * bend };

    path += ` C ${round(controlOne.x)} ${round(controlOne.y)}, ${round(controlTwo.x)} ${round(controlTwo.y)}, ${round(end.x)} ${round(end.y)}`;
  }

  return path;
}

/**
 * Wavy vertical rail used by the mobile route. The path is built inside a
 * 56-unit-wide viewBox and stretched/squashed vertically to match the track.
 */
export function buildRailPath(height: number, width = 56, padding = 22, amplitude = 4.5): string {
  const centerX = width / 2;
  const usableHeight = Math.max(height - padding * 2, 10);
  const segments = 10;
  const segmentHeight = usableHeight / segments;

  let path = `M ${round(centerX)} ${round(padding)}`;

  for (let index = 0; index < segments; index += 1) {
    const yStart = padding + segmentHeight * index;
    const yEnd = yStart + segmentHeight;
    const direction = index % 2 === 0 ? 1 : -1;

    path += ` C ${round(centerX + amplitude * direction)} ${round(yStart + segmentHeight * 0.33)}, ${round(centerX - amplitude * direction)} ${round(yStart + segmentHeight * 0.66)}, ${round(centerX)} ${round(yEnd)}`;
  }

  return path;
}
