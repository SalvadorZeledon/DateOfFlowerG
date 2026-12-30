import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

interface BotanicalSprigProps {
  className?: string;
  color?: string;
  leafColor?: string;
  variant?: 'filled' | 'line';
  animated?: boolean;
  delay?: number;
  flip?: boolean;
}

const LEAVES = [
  'M 70 258 C 94 236 118 238 130 254 C 108 272 84 274 70 258 Z',
  'M 66 228 C 42 212 20 216 8 232 C 30 246 52 244 66 228 Z',
  'M 70 178 C 92 156 116 156 130 170 C 108 190 84 192 70 178 Z',
  'M 79 156 C 57 138 34 142 24 158 C 44 174 66 170 79 156 Z',
  'M 103 105 C 120 86 140 82 154 94 C 138 112 118 116 103 105 Z',
  'M 118 75 C 102 56 82 56 70 70 C 86 86 104 88 118 75 Z',
];

/** Loose botanical branch used as a pressed-flower accent. */
export function BotanicalSprig({
  className,
  color = '#35483A',
  leafColor = '#839B78',
  variant = 'filled',
  animated = true,
  delay = 0,
  flip = false,
}: BotanicalSprigProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animated && !reduceMotion;
  const isLine = variant === 'line';

  return (
    <svg
      ref={ref}
      viewBox="0 0 170 330"
      className={cn('block h-auto w-full overflow-visible', className)}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <motion.path
        d="M 48 320 C 78 266 42 198 92 132 C 116 100 132 62 138 22"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={inView || !shouldAnimate ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{ duration: 1.1, delay, ease: [0.3, 0.7, 0.3, 1] }}
      />
      {LEAVES.map((leaf, index) => (
        <motion.path
          key={leaf}
          d={leaf}
          fill={isLine ? 'none' : leafColor}
          stroke={color}
          strokeWidth="2.2"
          strokeLinejoin="round"
          initial={shouldAnimate ? { opacity: 0, scale: 0.55 } : false}
          animate={inView || !shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.55 }}
          transition={{ duration: 0.55, delay: delay + 0.25 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: '50%', originY: '50%' }}
        />
      ))}
      <motion.circle
        cx="138"
        cy="22"
        r="5"
        fill={isLine ? 'none' : '#EBC54F'}
        stroke={color}
        strokeWidth="2.2"
        initial={shouldAnimate ? { opacity: 0, scale: 0 } : false}
        animate={inView || !shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.45, delay: delay + 0.8 }}
        style={{ originX: '50%', originY: '50%' }}
      />
    </svg>
  );
}
