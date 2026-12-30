import { useEffect, useState, type RefObject } from 'react';
import type { Point } from '../utils/routeGeometry';

function pointsAreEqual(previous: Point[], next: Point[]): boolean {
  if (previous.length !== next.length) return false;
  return previous.every((point, index) => {
    const other = next[index];
    return other !== undefined && Math.abs(point.x - other.x) < 0.2 && Math.abs(point.y - other.y) < 0.2;
  });
}

/**
 * Measures marker positions relative to a container so the SVG route can be
 * drawn through real DOM nodes, whatever the viewport or text length.
 *
 * Coordinates are normalised to a 0–1000 grid on both axes. The route SVG can
 * then use `viewBox="0 0 1000 1000"` with `preserveAspectRatio="none"` and
 * still land exactly on every measured marker at any size.
 */
export function useRoutePoints(
  containerRef: RefObject<HTMLElement | null>,
  pointRefs: ReadonlyArray<RefObject<HTMLElement | null>>,
): Point[] {
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frame = 0;

    const measure = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const containerRect = container.getBoundingClientRect();
        const width = containerRect.width || 1;
        const height = containerRect.height || 1;

        const nextPoints = pointRefs
          .map((ref) => ref.current)
          .filter((element): element is HTMLElement => element !== null)
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              x: ((rect.left + rect.width / 2 - containerRect.left) / width) * 1000,
              y: ((rect.top + rect.height / 2 - containerRect.top) / height) * 1000,
            };
          });

        setPoints((previous) => (pointsAreEqual(previous, nextPoints) ? previous : nextPoints));
      });
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);
    pointRefs.forEach((ref) => {
      if (ref.current) resizeObserver.observe(ref.current);
    });

    const handleWindowChange = () => measure();
    window.addEventListener('resize', handleWindowChange);
    window.addEventListener('orientationchange', handleWindowChange);

    // Images and web fonts can change card heights shortly after first paint.
    const firstCheck = window.setTimeout(measure, 350);
    const secondCheck = window.setTimeout(measure, 1200);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(firstCheck);
      window.clearTimeout(secondCheck);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleWindowChange);
      window.removeEventListener('orientationchange', handleWindowChange);
    };
  }, [containerRef, pointRefs]);

  return points;
}
