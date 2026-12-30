import { motion, type MotionValue } from 'motion/react';
import { cn } from '../../utils/cn';

interface RoutePathProps {
  pathD: string;
  progress: MotionValue<number>;
  /** Full SVG viewBox, e.g. "0 0 1200 2150" or "0 0 48 1900". */
  viewBox: string;
  /** Use "none" for the mobile rail so it stretches with the content. */
  preserveAspectRatio?: string;
  className?: string;
}

/**
 * SVG route drawn progressively from the scroll progress. Three layers give
 * it a printed-map feel: dotted guide, cream casing and a solid sage-green ink.
 */
export function RoutePath({
  pathD,
  progress,
  viewBox,
  preserveAspectRatio = 'none',
  className,
}: RoutePathProps) {
  if (!pathD) return null;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={cn('pointer-events-none absolute inset-0 h-full w-full overflow-visible', className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={pathD}
        fill="none"
        stroke="#839B78"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0.5 11"
        opacity="0.5"
        vectorEffect="non-scaling-stroke"
      />
      <motion.path
        d={pathD}
        fill="none"
        stroke="#FAF6ED"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: progress }}
        opacity="0.92"
        vectorEffect="non-scaling-stroke"
      />
      <motion.path
        d={pathD}
        fill="none"
        stroke="#35483A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: progress }}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
