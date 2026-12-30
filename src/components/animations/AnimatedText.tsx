import { useRef, type ElementType } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface AnimatedTextProps {
  /** Full text. Use "\n" to force a line break. */
  text: string;
  /** Optional substring highlighted with `emphasisClassName`. */
  emphasis?: string;
  emphasisClassName?: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  id?: string;
}

interface Word {
  text: string;
  emphasis: boolean;
}

interface Line {
  words: Word[];
}

function splitLineByEmphasis(line: string, emphasis: string): Array<{ text: string; emphasis: boolean }> {
  if (!emphasis || !line.includes(emphasis)) {
    return [{ text: line, emphasis: false }];
  }

  const chunks: Array<{ text: string; emphasis: boolean }> = [];
  let cursor = 0;

  while (cursor < line.length) {
    const index = line.indexOf(emphasis, cursor);
    if (index === -1) {
      chunks.push({ text: line.slice(cursor), emphasis: false });
      break;
    }
    if (index > cursor) {
      chunks.push({ text: line.slice(cursor, index), emphasis: false });
    }
    chunks.push({ text: emphasis, emphasis: true });
    cursor = index + emphasis.length;
  }

  return chunks;
}

function parseText(text: string, emphasis?: string): Line[] {
  return text.split('\n').map((line) => {
    const chunks = splitLineByEmphasis(line, emphasis ?? '');
    const words: Word[] = [];

    chunks.forEach((chunk) => {
      chunk.text
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => words.push({ text: word, emphasis: chunk.emphasis }));
    });

    return { words };
  });
}

/**
 * Editorial word-by-word reveal. Screen readers get the full sentence once via
 * a visually hidden copy, while the animated words stay aria-hidden.
 */
export function AnimatedText({
  text,
  emphasis,
  emphasisClassName,
  as = 'h2',
  className,
  delay = 0,
  stagger = 0.045,
  duration = 0.72,
  once = true,
  amount = 0.35,
  id,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, amount });
  const reduceMotion = useReducedMotion();
  const lines = parseText(text, emphasis);
  const accessibleText = text.replace(/\s+/g, ' ').trim();

  // Word index offsets per line, computed without mutating during render.
  const lineOffsets = lines.map((_, lineIndex) =>
    lines.slice(0, lineIndex).reduce((total, previousLine) => total + previousLine.words.length, 0),
  );
  const Tag = as;

  return (
    <Tag ref={ref} id={id} className={cn('text-balance', className)}>
      <span className="sr-only">{accessibleText}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="block">
            {line.words.map((word, index) => {
              const currentIndex = (lineOffsets[lineIndex] ?? 0) + index;

              return (
                <span key={`${lineIndex}-${index}-${word.text}`}>
                  <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                    <motion.span
                      className={cn('inline-block will-change-transform', word.emphasis && emphasisClassName)}
                      initial={reduceMotion ? false : { y: '112%', opacity: 0 }}
                      animate={reduceMotion || inView ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : duration,
                        delay: reduceMotion ? 0 : delay + currentIndex * stagger,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word.text}
                    </motion.span>
                  </span>
                  {index < line.words.length - 1 ? ' ' : null}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Tag>
  );
}
