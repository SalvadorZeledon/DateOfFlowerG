import { useRef } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';
import { cn } from '../../utils/cn';

export interface DaisyFlowerProps {
  className?: string;
  petals?: number;
  petalColor?: string;
  centerColor?: string;
  outlineColor?: string;
  stemColor?: string;
  leafColor?: string;
  variant?: 'filled' | 'line';
  withStem?: boolean;
  animated?: boolean | 'inView';
  delay?: number;
  duration?: number;
  stagger?: number;
  tilt?: number;
}

const PETAL_PATH = 'M 100 80 C 86 64, 83 36, 100 6 C 117 36, 114 64, 100 80 Z';

function seedDots() {
  return Array.from({ length: 9 }, (_, index) => {
    const angle = (index / 9) * Math.PI * 2;
    const radius = index === 0 ? 0 : index % 2 === 0 ? 11 : 6;
    return {
      cx: 100 + Math.cos(angle) * radius,
      cy: 100 + Math.sin(angle) * radius,
      r: index === 0 ? 2.2 : 1.6,
    };
  });
}

const SEED_DOTS = seedDots();

/**
 * Hand-drawn daisy built entirely with SVG. Supports static rendering (for
 * petals scattered around the page) and a progressive bloom: stem first,
 * then petals one by one, then the yellow center.
 */
export function DaisyFlower({
  className,
  petals = 14,
  petalColor = '#FFFDF8',
  centerColor = '#EBC54F',
  outlineColor = '#35483A',
  stemColor = '#6F8864',
  leafColor = '#839B78',
  variant = 'filled',
  withStem = false,
  animated = false,
  delay = 0,
  duration = 1.25,
  stagger = 0.055,
  tilt = 0,
}: DaisyFlowerProps) {
  const ref = useRef<SVGSVGElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.3 });

  const isLine = variant === 'line';
  const shouldAnimate = animated !== false && !reduceMotion;
  const triggered = animated === true ? true : animated === 'inView' ? inView : false;

  const petalVariants: Variants = {
    hidden: { opacity: 0, pathLength: 0, scale: 0.45 },
    visible: (index: number) => ({
      opacity: 1,
      pathLength: 1,
      scale: 1,
      transition: {
        delay: 0.28 + delay + index * stagger,
        duration,
        ease: [0.22, 1, 0.36, 1],
        opacity: { duration: duration * 0.35 },
      },
    }),
  };

  const headVariants: Variants = {
    hidden: { scale: 0.72, opacity: 0, rotate: -18 },
    visible: {
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: {
        delay: 0.18 + delay,
        duration: duration * 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const centerVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.3 + delay + petals * stagger + duration * 0.35,
        type: 'spring',
        stiffness: 190,
        damping: 16,
      },
    },
  };

  const stemVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { delay, duration: duration * 0.85, ease: [0.3, 0.7, 0.3, 1] },
    },
  };

  const leafVariants: Variants = {
    hidden: { scale: 0.2, opacity: 0 },
    visible: (custom: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: delay + duration * (0.38 + custom * 0.2),
        duration: duration * 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const petalList = Array.from({ length: petals }, (_, index) => (index * 360) / petals);
  const viewBox = withStem ? '0 0 220 370' : '0 0 200 200';
  const animationState = shouldAnimate ? (triggered ? 'visible' : 'hidden') : 'visible';

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      className={cn('block h-auto w-full overflow-visible', className)}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <motion.g
        initial={shouldAnimate ? 'hidden' : false}
        animate={animationState}
        variants={{ hidden: {}, visible: {} }}
      >
        {withStem ? (
          <g>
            <motion.path
              d="M 110 112 C 104 188, 118 262, 104 352"
              fill="none"
              stroke={stemColor}
              strokeWidth="4.5"
              strokeLinecap="round"
              variants={stemVariants}
            />
            <motion.path
              d="M 108 254 C 80 231, 50 243, 38 276 C 68 288, 96 278, 108 254 Z"
              fill={isLine ? 'none' : leafColor}
              stroke={stemColor}
              strokeWidth="3"
              strokeLinejoin="round"
              variants={leafVariants}
              custom={0}
              style={{ transformBox: 'fill-box', originX: '100%', originY: '50%' }}
            />
            <motion.path
              d="M 108 212 C 136 183, 169 188, 188 216 C 160 237, 130 236, 108 212 Z"
              fill={isLine ? 'none' : leafColor}
              stroke={stemColor}
              strokeWidth="3"
              strokeLinejoin="round"
              variants={leafVariants}
              custom={1}
              style={{ transformBox: 'fill-box', originX: '0%', originY: '50%' }}
            />
          </g>
        ) : null}

        <g transform={withStem ? 'translate(10 5)' : undefined}>
          <motion.g
            variants={headVariants}
            style={{ transformBox: 'fill-box', originX: '50%', originY: '50%' }}
          >
            {petalList.map((angle, index) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <motion.path
                  d={PETAL_PATH}
                  fill={isLine ? 'none' : petalColor}
                  stroke={outlineColor}
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                  variants={petalVariants}
                  custom={index}
                  style={{ transformBox: 'fill-box', originX: '50%', originY: '100%' }}
                />
                {!isLine ? (
                  <path
                    d="M 100 74 C 97 60, 97 44, 100 28"
                    fill="none"
                    stroke={outlineColor}
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    opacity="0.22"
                    transform={`rotate(${angle} 100 100)`}
                  />
                ) : null}
              </g>
            ))}

            <motion.g
              variants={centerVariants}
              style={{ transformBox: 'fill-box', originX: '50%', originY: '50%' }}
            >
              <circle
                cx="100"
                cy="100"
                r="23"
                fill={centerColor}
                stroke={outlineColor}
                strokeWidth="2.8"
              />
              {SEED_DOTS.map((dot, index) => (
                <circle
                  key={`${dot.cx}-${dot.cy}`}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={dot.r}
                  fill={outlineColor}
                  opacity={index === 0 ? 0.4 : 0.28}
                />
              ))}
              <path
                d="M 83 95 C 86 84, 94 80, 102 81"
                fill="none"
                stroke="#FFFDF8"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.55"
              />
            </motion.g>
          </motion.g>
        </g>
      </motion.g>
    </svg>
  );
}
