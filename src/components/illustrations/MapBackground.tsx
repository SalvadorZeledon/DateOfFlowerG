import { cn } from '../../utils/cn';

interface MapBackgroundProps {
  className?: string;
}

function Tree({ x, y, scale = 1, color = '#839B78' }: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity="0.8">
      <path d="M0 20 V2" stroke="#35483A" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
      <path d="M0 -24 C14 -15 17 2 7 11 C-2 18 -16 12 -17 -2 C-18 -14 -8 -21 0 -24 Z" fill={color} />
      <path d="M0 -13 C6 -8 6 0 1 5" fill="none" stroke="#FAF6ED" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
    </g>
  );
}

function Cloud({ x, y, scale = 1, opacity = 0.7 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#FFFDF8" opacity={opacity}>
      <path d="M0 18 C2 6 18 2 25 10 C32 2 50 5 52 16 C65 14 72 20 72 26 C56 31 16 31 0 24 Z" />
      <path d="M18 20 C24 16 34 17 38 22" fill="none" stroke="#35483A" strokeWidth="1.4" strokeLinecap="round" opacity="0.24" />
    </g>
  );
}

function TinyHouse({ x, y, scale = 1, roof = '#C96F4C' }: { x: number; y: number; scale?: number; roof?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity="0.88">
      <rect x="0" y="8" width="28" height="22" rx="2" fill="#FFFDF8" stroke="#35483A" strokeWidth="2" />
      <path d="M-4 9 L14 -6 L32 9 Z" fill={roof} stroke="#35483A" strokeWidth="2" strokeLinejoin="round" />
      <rect x="6" y="15" width="5" height="7" fill="#EBC54F" stroke="#35483A" strokeWidth="1.4" />
      <rect x="17" y="18" width="6" height="12" rx="1" fill="#35483A" opacity="0.55" />
    </g>
  );
}

/**
 * Soft illustrated cartography for the desktop route: hills, a river, contour
 * lines and tiny villages live behind the paper cards. Purely decorative.
 */
export function MapBackground({ className }: MapBackgroundProps) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <svg
        viewBox="0 0 1200 2200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {/* Sun wash */}
        <circle cx="160" cy="150" r="150" fill="#EBC54F" opacity="0.12" />
        <circle cx="160" cy="150" r="86" fill="#EBC54F" opacity="0.22" />
        <circle cx="160" cy="150" r="58" fill="#EBC54F" opacity="0.7" />
        <circle cx="160" cy="150" r="76" fill="none" stroke="#EBC54F" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" opacity="0.8" />

        {/* Paper hills */}
        <path
          d="M-120 330 C40 160 300 170 420 330 C520 466 380 640 180 650 C20 658 -170 530 -120 330 Z"
          fill="#EFE6D4"
        />
        <path
          d="M1320 760 C1170 660 980 740 910 900 C856 1028 964 1160 1120 1168 C1250 1174 1370 1040 1320 760 Z"
          fill="#E4E8D7"
        />
        <path
          d="M-140 1440 C40 1320 280 1360 390 1540 C470 1676 320 1840 120 1852 C-40 1862 -190 1700 -140 1440 Z"
          fill="#EFE5D1"
        />
        <ellipse cx="1080" cy="1870" rx="270" ry="210" fill="#F3E8C7" opacity="0.8" />
        <path
          d="M520 2080 C700 1940 930 1980 1100 2120 C1220 2220 1260 2320 1180 2380 L480 2380 Z"
          fill="#E7E9D8"
        />

        {/* Contour lines */}
        <g fill="none" stroke="#839B78" strokeWidth="2.2" opacity="0.3">
          <path d="M28 1040 C130 994 250 1010 320 1076 C390 1142 318 1214 204 1204 C108 1196 34 1140 28 1040 Z" />
          <path d="M58 1048 C142 1014 234 1028 288 1078 C342 1128 288 1180 202 1174 C128 1168 64 1120 58 1048 Z" />
          <path d="M90 1056 C154 1034 220 1044 258 1080 C296 1114 260 1148 198 1144 C146 1140 96 1106 90 1056 Z" />
          <path d="M840 260 C930 220 1020 240 1060 300 C1100 360 1040 420 950 412 C876 404 832 340 840 260 Z" />
          <path d="M868 266 C940 236 1006 250 1034 298 C1062 342 1020 386 950 380 C898 376 862 328 868 266 Z" />
          <path d="M60 640 C160 606 260 628 304 680 C346 730 296 780 210 772 C134 764 70 716 60 640 Z" />
          <path d="M88 646 C168 620 242 636 272 676 C302 714 270 748 206 742 C148 736 96 700 88 646 Z" />
          <path d="M860 1330 C960 1288 1080 1310 1124 1380 C1168 1450 1090 1510 980 1498 C894 1488 850 1420 860 1330 Z" />
          <path d="M890 1338 C970 1306 1062 1324 1094 1378 C1126 1430 1066 1472 980 1464 C916 1458 882 1404 890 1338 Z" />
        </g>

        {/* River */}
        <path
          d="M1090 30 C1220 260 1000 430 1056 630 C1112 830 1270 980 1150 1180 C1058 1336 1130 1540 1260 1780 C1340 1930 1290 2110 1170 2250"
          fill="none"
          stroke="#C7D5C2"
          strokeWidth="46"
          strokeLinecap="round"
          opacity="0.48"
        />
        <path
          d="M1090 30 C1220 260 1000 430 1056 630 C1112 830 1270 980 1150 1180 C1058 1336 1130 1540 1260 1780 C1340 1930 1290 2110 1170 2250"
          fill="none"
          stroke="#FAF6ED"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1 22"
          opacity="0.85"
        />

        {/* Small dotted trails in the margins */}
        <path
          d="M70 760 C160 820 110 920 230 964"
          fill="none"
          stroke="#35483A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="1 13"
          opacity="0.35"
        />
        <path
          d="M1150 1600 C1070 1660 1120 1740 1010 1800"
          fill="none"
          stroke="#35483A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="1 13"
          opacity="0.35"
        />

        {/* Trees, clouds, tiny town */}
        <Tree x={72} y={268} scale={1.05} />
        <Tree x={256} y={214} scale={0.75} color="#6F8864" />
        <Tree x={960} y={222} scale={0.8} />
        <Tree x={1142} y={556} scale={0.95} color="#6F8864" />
        <Tree x={146} y={712} scale={0.85} />
        <Tree x={1080} y={1250} scale={0.9} color="#6F8864" />
        <Tree x={152} y={1350} scale={1.1} />
        <Tree x={812} y={1896} scale={0.9} />
        <Tree x={1136} y={2046} scale={1.05} color="#6F8864" />
        <Tree x={330} y={2056} scale={0.8} />

        <Cloud x={920} y={112} scale={1.15} opacity={0.8} />
        <Cloud x={30} y={938} scale={0.85} opacity={0.55} />
        <Cloud x={910} y={1590} scale={0.9} opacity={0.5} />

        <TinyHouse x={1010} y={288} scale={0.9} />
        <TinyHouse x={1052} y={306} scale={0.72} roof="#35483A" />
        <TinyHouse x={56} y={1228} scale={0.78} roof="#839B78" />

        {/* Birds */}
        <g fill="none" stroke="#35483A" strokeWidth="2.2" strokeLinecap="round" opacity="0.4">
          <path d="M790 96 C797 89 804 89 810 95 C816 89 823 89 830 96" />
          <path d="M850 128 C855 123 860 123 864 127 C868 123 873 123 878 128" />
          <path d="M270 520 C276 514 282 514 287 519 C292 514 298 514 304 520" />
          <path d="M980 1720 C986 1714 992 1714 997 1719 C1002 1714 1008 1714 1014 1720" />
        </g>

        {/* Compass rose */}
        <g transform="translate(1100 132)" opacity="0.62">
          <circle r="42" fill="#FAF6ED" fillOpacity="0.65" stroke="#35483A" strokeWidth="2" />
          <circle r="33" fill="none" stroke="#35483A" strokeWidth="1.4" strokeDasharray="2 6" />
          <path d="M0 -30 L7 -5 L0 0 L-7 -5 Z" fill="#35483A" />
          <path d="M0 30 L7 5 L0 0 L-7 5 Z" fill="#839B78" />
          <path d="M30 0 L5 7 L0 0 L5 -7 Z" fill="#839B78" />
          <path d="M-30 0 L-5 7 L0 0 L-5 -7 Z" fill="#839B78" />
          <circle r="4" fill="#EBC54F" stroke="#35483A" strokeWidth="1.5" />
          <text
            x="0"
            y="-51"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="14"
            fontWeight="700"
            fill="#35483A"
          >
            N
          </text>
        </g>
      </svg>

      <span className="absolute left-[5.5%] top-[7.5%] hidden -rotate-3 font-hand text-[1.55rem] text-forest/50 xl:block">
        un día soleado (ojalá)
      </span>
      <span className="absolute bottom-[5%] right-[5%] hidden rotate-2 font-hand text-[1.5rem] text-forest/50 xl:block">
        el resto lo improvisamos
      </span>
    </div>
  );
}
