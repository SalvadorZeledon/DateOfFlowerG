import { cn } from '../../utils/cn';

type TransitionVariant = 'hill' | 'wave' | 'torn';

interface SectionTransitionProps {
  /** Colour of the previous section (the shape that sits on top). */
  from: string;
  variant?: TransitionVariant;
  flip?: boolean;
  className?: string;
}

const PATHS: Record<TransitionVariant, string> = {
  hill: 'M0,0 H1440 V42 C1235,94 1040,106 850,72 C650,36 450,18 250,52 C150,69 70,78 0,58 Z',
  wave: 'M0,0 H1440 V52 C1250,104 1040,98 860,62 C650,20 430,10 220,52 C130,69 60,74 0,58 Z',
  torn: 'M0,0 H1440 V44 L1388 62 L1324 46 L1262 70 L1190 50 L1118 66 L1042 48 L960 74 L878 54 L800 70 L714 46 L630 68 L548 50 L464 72 L382 50 L300 68 L214 46 L136 64 L68 48 L0 64 Z',
};

/**
 * Organic divider placed at the top of a section. It is filled with the
 * previous section's colour so the next background appears to curve into view.
 */
export function SectionTransition({ from, variant = 'hill', flip = false, className }: SectionTransitionProps) {
  return (
    <svg
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      className={cn('pointer-events-none block h-[clamp(2.25rem,5.5vw,5rem)] w-full', className)}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[variant]} fill={from} />
    </svg>
  );
}
