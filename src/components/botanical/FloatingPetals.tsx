import type { CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

interface FloatingPetalsProps {
  count: number;
  variant?: 'ambient' | 'celebration';
  className?: string;
}

type PetalStyle = CSSProperties & Record<`--${string}`, string | number>;

function pseudoRandom(seed: number): number {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

const PETAL_COLORS = ['#FFFDF8', '#EBC54F', '#F7E4A0', '#FFFFFF'];

const PETAL_PATH = 'M 12 2 C 18 6 20 13 12 22 C 4 13 6 6 12 2 Z';

/** Soft, slow petals drifting over the page. Purely decorative. */
export function FloatingPetals({ count, variant = 'ambient', className }: FloatingPetalsProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion || count <= 0) return null;

  if (variant === 'celebration') {
    return (
      <div
        className={cn('pointer-events-none fixed inset-0 z-[70] overflow-hidden', className)}
        aria-hidden="true"
      >
        {Array.from({ length: count }, (_, index) => {
          const x = (pseudoRandom(index * 3 + 1) - 0.5) * 96;
          const y = -24 + pseudoRandom(index * 3 + 2) * 74;
          const delay = pseudoRandom(index * 3 + 3) * 0.45;
          const duration = 2.7 + pseudoRandom(index * 5 + 4) * 1.9;
          const spin = (pseudoRandom(index * 7 + 5) > 0.5 ? 1 : -1) * (240 + pseudoRandom(index * 11 + 6) * 480);
          const size = 13 + pseudoRandom(index * 13 + 7) * 15;
          const color = PETAL_COLORS[index % PETAL_COLORS.length];

          const style: PetalStyle = {
            '--x': `${x.toFixed(2)}vw`,
            '--y': `${y.toFixed(2)}vh`,
            '--spin': `${spin.toFixed(0)}deg`,
            '--delay': `${delay.toFixed(2)}s`,
            '--duration': `${duration.toFixed(2)}s`,
            '--opacity': (0.72 + pseudoRandom(index * 17 + 8) * 0.24).toFixed(2),
            width: `${size.toFixed(1)}px`,
            height: `${(size * 1.55).toFixed(1)}px`,
          };

          return (
            <span key={index} className="petal-celebration" style={style}>
              <svg viewBox="0 0 24 24" className="h-full w-full">
                <path d={PETAL_PATH} fill={color} />
              </svg>
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={cn('pointer-events-none fixed inset-0 z-[18] overflow-hidden', className)}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, index) => {
        const left = 3 + pseudoRandom(index * 5 + 1) * 94;
        const size = 9 + pseudoRandom(index * 5 + 2) * 10;
        const duration = 17 + pseudoRandom(index * 5 + 3) * 15;
        const delay = -pseudoRandom(index * 5 + 4) * duration;
        const drift = (pseudoRandom(index * 5 + 5) - 0.5) * 190;
        const spin = (index % 2 === 0 ? 1 : -1) * (220 + pseudoRandom(index * 3 + 2) * 420);
        const opacity = 0.26 + pseudoRandom(index * 7 + 2) * 0.28;
        const color = PETAL_COLORS[index % PETAL_COLORS.length];

        const style: PetalStyle = {
          left: `${left.toFixed(2)}%`,
          width: `${size.toFixed(1)}px`,
          height: `${(size * 1.5).toFixed(1)}px`,
          '--drift': `${drift.toFixed(1)}px`,
          '--spin': `${spin.toFixed(0)}deg`,
          '--duration': `${duration.toFixed(2)}s`,
          '--delay': `${delay.toFixed(2)}s`,
          '--opacity': opacity.toFixed(2),
        };

        return (
          <span key={index} className="petal-ambient" style={style}>
            <svg viewBox="0 0 24 24" className="h-full w-full">
              <path d={PETAL_PATH} fill={color} />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
