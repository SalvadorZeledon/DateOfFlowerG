import type { DestinationIllustration } from '../../types/invitation';
import { cn } from '../../utils/cn';
import { StopIllustration } from './StopIllustration';

interface MapVignetteProps {
  variant: DestinationIllustration;
  caption: string;
  className?: string;
}

/** Organic illustrated sticker that fills the open space beside each map stop. */
export function MapVignette({ variant, caption, className }: MapVignetteProps) {
  return (
    <figure className={cn('relative select-none', className)} aria-hidden="true">
      <div className="relative mx-auto aspect-[5/4] w-full max-w-[390px]">
        <div className="absolute inset-[5%] -rotate-[5deg] rounded-[48%_52%_45%_55%/55%_44%_56%_45%] bg-[#EFE4CF] ring-1 ring-forest/10" />
        <div className="absolute inset-[10%] rotate-[2deg] rounded-[52%_48%_55%_45%/46%_54%_46%_54%] bg-[#E3E8D6]" />
        <span className="absolute left-[6%] top-[15%] size-2.5 rounded-full bg-daisy/80" />
        <span className="absolute bottom-[18%] right-[7%] size-2 rounded-full bg-sage/70" />
        <StopIllustration
          variant={variant}
          className="absolute inset-x-[14%] top-1/2 w-[72%] -translate-y-1/2 drop-shadow-[0_14px_16px_rgba(53,72,58,0.12)]"
        />
      </div>
      <figcaption className="relative z-10 mx-auto -mt-1 w-fit max-w-[95%] -rotate-2 rounded-md bg-cream/90 px-4 py-1.5 text-center font-hand text-[1.55rem] leading-tight text-forest/80 shadow-[0_8px_18px_-12px_rgba(53,72,58,0.45)] ring-1 ring-forest/10">
        {caption}
      </figcaption>
    </figure>
  );
}
