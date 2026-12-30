import { cn } from '../../utils/cn';

interface BarcodeProps {
  value: string;
  className?: string;
}

const BAR_PATTERN = [2, 1, 1, 3, 1, 2, 2, 1, 4, 1, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 4, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1];

/** Decorative barcode derived deterministically from the ticket number. */
export function Barcode({ value, className }: BarcodeProps) {
  const seed = Array.from(value).reduce((total, character) => total + character.charCodeAt(0), 0);
  const totalUnits = BAR_PATTERN.reduce((total, width) => total + width, 0) + BAR_PATTERN.length;
  const unit = 180 / totalUnits;

  const bars = BAR_PATTERN.map((width, index) => {
    const x = BAR_PATTERN.slice(0, index).reduce((total, barWidth) => total + barWidth + 1, 0);
    const tall = (index + seed) % 4 !== 0;
    return {
      x,
      width: Math.max(width * unit - (index % 3 === 0 ? 0.25 : 0), 0.45),
      y: tall ? 0 : 5,
      height: tall ? 46 : 41,
    };
  });

  return (
    <svg
      viewBox="0 0 180 46"
      preserveAspectRatio="none"
      className={cn('block h-11 w-full', className)}
      role="img"
      aria-label={`Código de barras decorativo del boleto ${value}`}
    >
      {bars.map((bar, index) => (
        <rect key={index} x={bar.x} y={bar.y} width={bar.width} height={bar.height} fill="#35483A" opacity={index % 5 === 0 ? 0.8 : 0.9} />
      ))}
    </svg>
  );
}
