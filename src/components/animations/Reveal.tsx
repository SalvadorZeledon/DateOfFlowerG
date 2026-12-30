import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';

export interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'whileInView' | 'viewport' | 'transition'> {
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}

/** Fade-and-rise wrapper triggered when the element enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.7,
  once = true,
  amount = 0.2,
  ...rest
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
