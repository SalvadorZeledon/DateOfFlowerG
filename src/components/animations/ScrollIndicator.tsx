import { ArrowDown } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ScrollIndicatorProps {
  href: string;
  label: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Accessible anchor that invites the visitor to keep scrolling. */
export function ScrollIndicator({ href, label, tone = 'light', className }: ScrollIndicatorProps) {
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex min-h-11 items-center gap-3 rounded-full py-2 text-[0.67rem] font-semibold tracking-[0.26em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4',
        tone === 'dark'
          ? 'text-cream/70 hover:text-cream focus-visible:outline-daisy'
          : 'text-forest/65 hover:text-forest focus-visible:outline-forest',
        className,
      )}
    >
      <span>{label}</span>
      <span className="relative h-10 w-px overflow-hidden bg-current/25" aria-hidden="true">
        <span className="scroll-cue-dot absolute top-0 left-1/2 h-3.5 w-px -translate-x-1/2 bg-current" />
      </span>
      <ArrowDown
        className="size-4 transition-transform duration-300 group-hover:translate-y-1"
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </a>
  );
}
