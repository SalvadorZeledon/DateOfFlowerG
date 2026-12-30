import { cn } from '../../utils/cn';

interface SectionLabelProps {
  children: string;
  tone?: 'dark' | 'light' | 'gold';
  className?: string;
}

const TONES = {
  dark: 'text-forest/65',
  light: 'text-cream/65',
  gold: 'text-daisy',
} as const;

/** Small editorial chapter marker: a rule followed by uppercase tracking. */
export function SectionLabel({ children, tone = 'dark', className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-[0.64rem] font-semibold tracking-[0.26em] uppercase sm:text-[0.7rem]',
        TONES[tone],
        className,
      )}
    >
      <span className="h-px w-7 shrink-0 bg-current sm:w-10" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
