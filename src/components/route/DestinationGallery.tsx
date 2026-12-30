import type { RouteStopConfig } from '../../types/invitation';
import { cn } from '../../utils/cn';
import { SmartImage } from '../common/SmartImage';
import { StopIllustration } from '../illustrations/StopIllustration';

interface DestinationGalleryProps {
  stop: RouteStopConfig;
  /** Small label shown over placeholder photos. Omit or pass "" to hide it. */
  photoBadgeLabel?: string;
  className?: string;
  imageClassName?: string;
  badgeClassName?: string;
}

function GalleryFallback({ stop }: { stop: RouteStopConfig }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EFE5D2]">
      <div className="absolute -left-8 -top-10 size-36 rounded-full bg-daisy/25 blur-2xl" aria-hidden="true" />
      <StopIllustration variant={stop.illustration} className="relative w-[78%] max-w-[280px]" />
      <span className="absolute bottom-2 right-3 font-hand text-sm text-forest/55">espacio para fotografía</span>
    </div>
  );
}

/**
 * Photograph + illustrated badge for a destination. Photos live in /public and
 * can be swapped without touching the component; if one is missing, the
 * illustrated fallback keeps the card looking intentional.
 */
export function DestinationGallery({
  stop,
  photoBadgeLabel,
  className,
  imageClassName,
  badgeClassName,
}: DestinationGalleryProps) {
  const mainPhoto = stop.photos[0];

  return (
    <div className={cn('relative @min-[32rem]/stop:h-full', className)}>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem_1.4rem_1rem_1.25rem] bg-sand ring-1 ring-forest/10 sm:aspect-[16/9] @min-[32rem]/stop:h-full @min-[32rem]/stop:min-h-[16rem] @min-[32rem]/stop:aspect-auto">
        <SmartImage
          src={mainPhoto?.src}
          alt={mainPhoto?.alt ?? `Fotografía de la parada: ${stop.title}`}
          fallback={<GalleryFallback stop={stop} />}
          className={cn(
            'h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]',
            imageClassName,
          )}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-white/10"
          aria-hidden="true"
        />
        {photoBadgeLabel ? (
          <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-forest/75 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.2em] text-cream uppercase backdrop-blur-sm">
            {photoBadgeLabel}
          </span>
        ) : null}
      </div>

      <div
        className={cn(
          'absolute -bottom-6 -right-1 flex size-[4.9rem] rotate-[5deg] items-center justify-center rounded-full border border-forest/15 bg-cream p-2.5 shadow-[0_10px_24px_-12px_rgba(53,72,58,0.55)] sm:size-[5.4rem]',
          badgeClassName,
        )}
        aria-hidden="true"
      >
        <StopIllustration variant={stop.illustration} />
      </div>
    </div>
  );
}
