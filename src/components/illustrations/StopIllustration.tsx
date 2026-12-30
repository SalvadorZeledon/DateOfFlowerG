import type { DestinationIllustration } from '../../types/invitation';
import { cn } from '../../utils/cn';

interface StopIllustrationProps {
  variant: DestinationIllustration;
  className?: string;
}

/** Small, original SVG scenes that accompany each stop of the route. */
export function StopIllustration({ variant, className }: StopIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 140"
      className={cn('block h-auto w-full overflow-visible', className)}
      aria-hidden="true"
      focusable="false"
    >
      {variant === 'lunch' ? <LunchScene /> : null}
      {variant === 'drinks' ? <DrinksScene /> : null}
    </svg>
  );
}

function LunchScene() {
  return (
    <g>
      <ellipse cx="100" cy="116" rx="67" ry="9" fill="#35483A" opacity="0.09" />

      {/* Steam */}
      <g fill="none" stroke="#839B78" strokeWidth="2.4" strokeLinecap="round" opacity="0.75">
        <path d="M86 50 C80 42 90 36 85 25" />
        <path d="M100 45 C94 37 104 31 99 19" />
        <path d="M114 50 C108 42 118 36 113 25" />
      </g>

      {/* Plate */}
      <ellipse cx="100" cy="89" rx="58" ry="23" fill="#FFFDF8" stroke="#35483A" strokeWidth="2.6" />
      <ellipse cx="100" cy="87" rx="40" ry="14" fill="#F5EBD7" stroke="#35483A" strokeWidth="1.6" />

      {/* Pasta nest */}
      <path
        d="M72 88 C78 74 97 72 107 82 C116 92 131 90 129 81 C127 73 108 71 97 80 C87 89 75 93 72 88 Z"
        fill="#EBC54F"
        stroke="#B58A2A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M86 83 C93 77 105 77 111 84 M96 89 C103 86 113 86 120 88 M80 86 C85 82 92 82 97 84"
        fill="none"
        stroke="#B58A2A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="118" cy="80" r="4.2" fill="#C96F4C" stroke="#8E4730" strokeWidth="1.4" />
      <circle cx="90" cy="80" r="3.2" fill="#839B78" stroke="#35483A" strokeWidth="1.2" />
      <path d="M106 91 C110 94 116 93 118 90" fill="none" stroke="#5F7D55" strokeWidth="2.2" strokeLinecap="round" />

      {/* Cutlery */}
      <g fill="none" stroke="#35483A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 78 V47 M31.5 47 V57 C31.5 62 40.5 62 40.5 57 V47 M36 78 V113" />
        <path d="M164 48 C157 58 159 72 166 73 V113 M164 48 V113" />
      </g>

      {/* Little flower on the table */}
      <g transform="translate(170 92)">
        <path d="M0 12 C-1 5 1 0 0 -8" fill="none" stroke="#6F8864" strokeWidth="2" strokeLinecap="round" />
        <g transform="translate(0 -16)">
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse key={angle} cx="0" cy="-6" rx="3.10" ry="5.2" fill="#FFFDF8" stroke="#35483A" strokeWidth="1.3" transform={`rotate(${angle})`} />
          ))}
          <circle r="3.1" fill="#EBC54F" stroke="#35483A" strokeWidth="1.3" />
        </g>
      </g>
    </g>
  );
}

function DrinksScene() {
  return (
    <g>
      {/* Sparkle between the glasses */}
      <g fill="none" stroke="#EBC54F" strokeWidth="2.4" strokeLinecap="round">
        <path d="M100 20 V31 M94.5 25.5 H105.5" />
        <path d="M87 42 L91 46 M113 42 L109 46" />
      </g>

      {/* Music notes */}
      <g fill="#35483A">
        <circle cx="34" cy="48" r="4.8" />
        <path d="M38 48 V26 L55 21 V43" fill="none" stroke="#35483A" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="51" cy="43" r="4.8" />
        <circle cx="164" cy="35" r="4" />
        <path d="M168 35 V17 C177 18 180 24 178 29" fill="none" stroke="#35483A" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Beer mug */}
      <g transform="translate(56 52)">
        <path
          d="M34 15 H45 C55 15 55 46 45 46 H34"
          fill="none"
          stroke="#35483A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="4" y="14" width="34" height="54" rx="8" fill="#EBC54F" stroke="#35483A" strokeWidth="2.6" />
        <rect x="9" y="20" width="24" height="42" rx="5" fill="#F2D572" opacity="0.6" />
        <g fill="#FFFDF8" stroke="#35483A" strokeWidth="2.2">
          <circle cx="11" cy="12" r="9" />
          <circle cx="23" cy="7" r="10" />
          <circle cx="35" cy="12" r="8" />
        </g>
        <g fill="#FFFDF8" opacity="0.55">
          <circle cx="15" cy="34" r="2" />
          <circle cx="25" cy="45" r="1.7" />
          <circle cx="18" cy="56" r="1.9" />
          <circle cx="30" cy="30" r="1.4" />
        </g>
      </g>

      {/* Cocktail glass (any drink she prefers) */}
      <g transform="translate(110 55)">
        <path d="M2 8 H50 L28 38 H24 Z" fill="#C9D9BD" stroke="#35483A" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M8 13 H44 L34 26 H18 Z" fill="#F5DFA0" opacity="0.85" />
        <path d="M26 38 V64 M12 68 C18 62 34 62 40 68" fill="none" stroke="#35483A" strokeWidth="2.6" strokeLinecap="round" />
        <g transform="translate(47 8)">
          <circle r="11" fill="#EBC54F" stroke="#35483A" strokeWidth="2.2" />
          <path d="M0 0 L0 -8 M0 0 L6 -5 M0 0 L7 3 M0 0 L0 8 M0 0 L-6 5 M0 0 L-7 -3" stroke="#FFFDF8" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <path d="M14 12 C20 9 26 10 29 16" fill="none" stroke="#FFFDF8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </g>
    </g>
  );
}
