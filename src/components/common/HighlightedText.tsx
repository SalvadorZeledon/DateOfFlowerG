import { createElement, Fragment, type ElementType } from 'react';

interface HighlightedTextProps {
  text: string;
  emphasis?: string;
  emphasisClassName?: string;
  as?: ElementType;
  className?: string;
}

/** Renders plain text while wrapping every match of `emphasis` in a styled span. */
export function HighlightedText({
  text,
  emphasis,
  emphasisClassName,
  as = 'span',
  className,
}: HighlightedTextProps) {
  if (!emphasis || !text.includes(emphasis)) {
    return createElement(as, { className }, text);
  }

  const chunks: Array<{ text: string; emphasis: boolean }> = [];
  let cursor = 0;

  while (cursor < text.length) {
    const index = text.indexOf(emphasis, cursor);
    if (index === -1) {
      chunks.push({ text: text.slice(cursor), emphasis: false });
      break;
    }
    if (index > cursor) {
      chunks.push({ text: text.slice(cursor, index), emphasis: false });
    }
    chunks.push({ text: emphasis, emphasis: true });
    cursor = index + emphasis.length;
  }

  return createElement(
    as,
    { className },
    chunks.map((chunk, index) =>
      chunk.emphasis ? (
        <span key={index} className={emphasisClassName}>
          {chunk.text}
        </span>
      ) : (
        <Fragment key={index}>{chunk.text}</Fragment>
      ),
    ),
  );
}
