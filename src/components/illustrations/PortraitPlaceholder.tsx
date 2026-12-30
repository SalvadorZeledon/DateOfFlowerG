import { cn } from '../../utils/cn';

interface PortraitPlaceholderProps {
  className?: string;
}

/**
 * Illustrated stand-in for Salvador's photo. Replaced automatically as soon as
 * a real photo is configured in invitation.config.ts.
 */
export function PortraitPlaceholder({ className }: PortraitPlaceholderProps) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={cn('block h-full w-full', className)}
      role="img"
      aria-label="Retrato ilustrado provisional de Salvador"
    >
      <rect width="400" height="500" fill="#EFE4D0" />
      <circle cx="305" cy="95" r="86" fill="#EBC54F" opacity="0.55" />
      <circle cx="305" cy="95" r="110" fill="none" stroke="#EBC54F" strokeWidth="2.4" strokeDasharray="2 9" strokeLinecap="round" />

      {/* Arch backdrop */}
      <path d="M58 455 V222 C58 122 122 58 200 58 C278 58 342 122 342 222 V455 Z" fill="#DCE3D2" />
      <path
        d="M86 455 V228 C86 144 136 88 200 88 C264 88 314 144 314 228 V455 Z"
        fill="none"
        stroke="#FAF6ED"
        strokeWidth="2.4"
        strokeDasharray="3 9"
        strokeLinecap="round"
      />

      {/* Sprigs in the corners */}
      <g fill="none" stroke="#6F8864" strokeWidth="3" strokeLinecap="round">
        <path d="M50 440 C66 390 56 350 86 316" />
        <path d="M64 386 C80 370 98 372 108 386 C92 398 76 398 64 386 Z" fill="#839B78" stroke="none" />
        <path d="M64 350 C48 334 30 336 20 350 C38 364 54 362 64 350 Z" fill="#839B78" stroke="none" />
        <path d="M350 436 C342 392 354 356 336 324" />
        <path d="M346 388 C330 372 312 374 302 388 C318 400 334 400 346 388 Z" fill="#839B78" stroke="none" />
      </g>

      {/* Shoulders + sweater */}
      <path
        d="M72 500 C78 426 130 386 200 386 C270 386 322 426 328 500 Z"
        fill="#35483A"
      />
      <path d="M164 392 C176 412 224 412 236 392 L228 426 C214 440 186 440 172 426 Z" fill="#FFFDF8" opacity="0.92" />
      <path d="M170 416 L200 454 L230 416" fill="none" stroke="#839B78" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Neck */}
      <path d="M174 336 H226 V390 C212 402 188 402 174 390 Z" fill="#D9A47D" />

      {/* Head */}
      <ellipse cx="200" cy="236" rx="78" ry="94" fill="#E7B690" />
      <circle cx="122" cy="250" r="13" fill="#E0AB84" />
      <circle cx="278" cy="250" r="13" fill="#E0AB84" />

      {/* Hair */}
      <path
        d="M122 236 C112 168 150 126 204 128 C260 122 294 168 280 240 C272 212 256 192 238 184 C212 196 174 194 150 180 C138 196 128 214 122 236 Z"
        fill="#3A2E27"
      />
      <path d="M152 176 C170 156 207 148 238 164" fill="none" stroke="#5A473D" strokeWidth="5" strokeLinecap="round" opacity="0.7" />

      {/* Face */}
      <g fill="#3A2E27">
        <ellipse cx="170" cy="238" rx="5.5" ry="6.5" />
        <ellipse cx="230" cy="238" rx="5.5" ry="6.5" />
        <path d="M154 220 C164 214 176 214 185 218" fill="none" stroke="#3A2E27" strokeWidth="5" strokeLinecap="round" />
        <path d="M215 218 C224 214 236 214 246 220" fill="none" stroke="#3A2E27" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M202 244 C198 254 196 262 204 264" fill="none" stroke="#B87F5E" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M176 282 C190 294 212 294 226 280" fill="none" stroke="#8E4F3B" strokeWidth="4.6" strokeLinecap="round" />
      <g fill="#D58F75" opacity="0.5">
        <ellipse cx="150" cy="264" rx="13" ry="8" />
        <ellipse cx="250" cy="264" rx="13" ry="8" />
      </g>

      {/* Glasses */}
      <g fill="none" stroke="#2D3B2F" strokeWidth="5">
        <circle cx="170" cy="240" r="24" fill="#FFFDF8" fillOpacity="0.18" />
        <circle cx="230" cy="240" r="24" fill="#FFFDF8" fillOpacity="0.18" />
        <path d="M194 238 C198 234 202 234 206 238" />
        <path d="M146 236 L124 229 M254 236 L276 229" />
      </g>

      {/* Hand-drawn label */}
      <g transform="translate(292 448) rotate(-6)">
        <rect x="-78" y="-22" width="160" height="42" rx="8" fill="#FAF6ED" opacity="0.9" />
        <text
          x="2"
          y="6"
          textAnchor="middle"
          fontFamily="'Segoe Script', 'Bradley Hand', 'Comic Sans MS', cursive"
          fontSize="19"
          fill="#35483A"
        >
          retrato pendiente
        </text>
      </g>
    </svg>
  );
}
