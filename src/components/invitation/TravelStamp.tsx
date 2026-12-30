import { useId } from 'react';
import { cn } from '../../utils/cn';

interface TravelStampProps {
  topText: string;
  bottomText: string;
  centerText: string;
  className?: string;
}

function wrapWords(text: string, maxCharacters: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxCharacters && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  });

  if (current) lines.push(current);
  return lines;
}

/** Custom rubber-stamp seal with circular lettering and a tiny daisy. */
export function TravelStamp({ topText, bottomText, centerText, className }: TravelStampProps) {
  const id = useId().replace(/:/g, '');
  const topPathId = `stamp-top-${id}`;
  const bottomPathId = `stamp-bottom-${id}`;
  const lines = wrapWords(centerText, 14);

  return (
    <svg
      viewBox="0 0 160 160"
      className={cn('block h-auto w-full overflow-visible', className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path id={topPathId} d="M 22 80 A 58 58 0 1 1 138 80" />
        <path id={bottomPathId} d="M 138 80 A 58 58 0 1 1 22 80" />
      </defs>

      <g transform="rotate(-9 80 80)" fill="none" stroke="#536B58" strokeLinecap="round">
        <circle cx="80" cy="80" r="75" strokeWidth="3.2" />
        <circle cx="80" cy="80" r="68.5" strokeWidth="1.4" />
        <circle cx="80" cy="80" r="44" strokeWidth="1.4" strokeDasharray="1.5 5" />

        <text fill="#536B58" stroke="none" fontFamily="'DM Sans Variable', 'DM Sans', sans-serif" fontSize="10" fontWeight="700" letterSpacing="1.3">
          <textPath href={`#${topPathId}`} startOffset="50%" textAnchor="middle">
            {topText}
          </textPath>
        </text>
        <text fill="#536B58" stroke="none" fontFamily="'DM Sans Variable', 'DM Sans', sans-serif" fontSize="10.4" fontWeight="700" letterSpacing="1.5">
          <textPath href={`#${bottomPathId}`} startOffset="50%" textAnchor="middle">
            {bottomText}
          </textPath>
        </text>

        {/* Little daisy at the heart of the seal */}
        <g transform="translate(80 70)" stroke="#536B58" strokeWidth="1.1">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse key={angle} cx="0" cy="-8" rx="3.4" ry="5.6" fill="#F6EFDF" transform={`rotate(${angle})`} />
          ))}
          <circle r="3.8" fill="#EBC54F" />
        </g>

        {lines.slice(0, 3).map((line, index) => {
          const offset = (lines.length - 1) / 2;
          return (
            <text
              key={line}
              x="80"
              y={94 + (index - offset) * 9.6}
              textAnchor="middle"
              fill="#536B58"
              stroke="none"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontStyle="italic"
              fontSize="7.6"
              fontWeight="600"
            >
              {line}
            </text>
          );
        })}
      </g>
    </svg>
  );
}
