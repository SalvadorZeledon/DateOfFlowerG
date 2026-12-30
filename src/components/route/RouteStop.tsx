import { useId, useState, type CSSProperties, type RefObject } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Music2,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import type { DestinationIllustration, RouteStopConfig } from '../../types/invitation';
import { cn } from '../../utils/cn';
import { Reveal } from '../animations/Reveal';
import { DestinationGallery } from './DestinationGallery';

const ACTIVITY_ICONS: Record<DestinationIllustration, LucideIcon> = {
  lunch: UtensilsCrossed,
  drinks: Music2,
};

interface RouteStopProps {
  stop: RouteStopConfig;
  index: number;
  variant: 'rail' | 'map';
  showOptionalInfo: boolean;
  photoBadgeLabel?: string;
  mapsLinkLabel: string;
  /** Ref to the numbered marker (desktop map only, used to draw the route). */
  nodeRef?: RefObject<HTMLButtonElement | null>;
  /** Which edge of the card the marker sits on (desktop map only). */
  nodeSide?: 'left' | 'right';
  active?: boolean;
  onActivate?: (index: number) => void;
  onViewportEnter?: (index: number) => void;
  tilt?: number;
  className?: string;
}

/**
 * One stop of the adventure, styled as a page torn from a travel journal:
 * photograph + illustrated badge, time, title, description, plan, provisional
 * place data and an optional expandable note.
 */
export function RouteStop({
  stop,
  index,
  variant,
  showOptionalInfo,
  photoBadgeLabel,
  mapsLinkLabel,
  nodeRef,
  nodeSide = 'left',
  active = false,
  onActivate,
  onViewportEnter,
  tilt = 0,
  className,
}: RouteStopProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const infoId = useId();
  const reduceMotion = useReducedMotion();
  const ActivityIcon = ACTIVITY_ICONS[stop.illustration];
  const isMap = variant === 'map';
  const hasMoreInfo = Boolean(showOptionalInfo && stop.moreInfo);
  const numberLabel = String(stop.number).padStart(2, '0');

  const style = { '--tilt': `${tilt}deg` } as CSSProperties;

  return (
    <div
      id={`parada-${stop.id}`}
      className={cn('@container/stop relative scroll-mt-24', className)}
      style={style}
    >
      {isMap && nodeRef ? (
        <button
          ref={nodeRef}
          type="button"
          onClick={() => onActivate?.(index)}
          aria-label={`Ir a la parada ${stop.number}: ${stop.title}`}
          aria-current={active ? 'step' : undefined}
          className={cn(
            'route-node absolute top-[38%] z-30 hidden size-12 items-center justify-center rounded-full border-2 border-forest bg-cream font-display text-[1.05rem] font-semibold text-forest shadow-[0_10px_20px_-10px_rgba(53,72,58,0.65)] transition-colors duration-300 hover:bg-daisy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest lg:flex',
            nodeSide === 'left' ? 'left-0 -translate-x-1/2 -translate-y-1/2' : 'right-0 translate-x-1/2 -translate-y-1/2',
            active && 'route-node--active border-forest bg-daisy',
          )}
        >
          {numberLabel}
        </button>
      ) : null}

      <Reveal
        y={isMap ? 34 : 24}
        duration={reduceMotion ? 0 : 0.72}
        delay={reduceMotion ? 0 : (index % 3) * 0.05}
        amount={0.08}
      >
        <motion.article
          onViewportEnter={() => onViewportEnter?.(index)}
          viewport={{ amount: 0.45 }}
        >
          <div
            className="route-note group relative rounded-[1.35rem] border border-forest/10 bg-[#FFFDF8] shadow-[0_24px_48px_-32px_rgba(53,72,58,0.5),0_2px_0_0_rgba(53,72,58,0.04)] @min-[32rem]/stop:grid @min-[32rem]/stop:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)]"
          >
            {/* Tiny strip of washi tape, like a page glued into a journal */}
            <span
              className={cn(
                'pointer-events-none absolute -top-3 z-20 h-6 w-20 -rotate-3 rounded-[2px] bg-daisy/65 shadow-[0_2px_4px_rgba(53,72,58,0.12)] ring-1 ring-white/30 backdrop-blur-[1px]',
                isMap ? 'left-1/2 -translate-x-1/2' : 'right-7 rotate-[4deg]',
              )}
              aria-hidden="true"
            />

            <div className="relative p-3 @min-[32rem]/stop:pr-0">
              <DestinationGallery
                stop={stop}
                photoBadgeLabel={photoBadgeLabel}
              />
            </div>

            <div className="min-w-0 px-4 pt-8 pb-5 sm:px-5 sm:pb-6 @min-[32rem]/stop:flex @min-[32rem]/stop:flex-col @min-[32rem]/stop:px-6 @min-[32rem]/stop:py-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-hand text-[1.55rem] leading-none text-forest/65">
                  {stop.kicker}
                </span>
                <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full bg-daisy/25 px-2.5 py-1 text-xs font-semibold text-forest">
                  <Clock className="size-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>
                    <span className="sr-only">Horario tentativo: </span>
                    {stop.time}
                  </span>
                </span>
              </div>

              <h3
                className={cn(
                  'mt-2.5 text-balance font-display leading-[1.08] tracking-[-0.02em] text-forest',
                  isMap
                    ? 'text-[clamp(1.55rem,2.4vw,2.15rem)]'
                    : 'text-[clamp(1.5rem,6.4vw,2.15rem)]',
                )}
              >
                {stop.title}
              </h3>

              <p className="mt-3 text-[0.92rem] leading-[1.68] text-ink-soft sm:text-[0.95rem]">
                {stop.description}
              </p>

              <div className="mt-4 flex items-start gap-2.5 border-t border-dashed border-forest/15 pt-4">
                <span
                  className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-sage/20 text-forest"
                  aria-hidden="true"
                >
                  <ActivityIcon className="size-4" strokeWidth={1.8} />
                </span>
                <p className="text-[0.84rem] leading-relaxed text-forest/85">
                  <span className="font-semibold">La idea: </span>
                  {stop.activity}
                </p>
              </div>

              <div className="mt-4 rounded-2xl bg-cream/80 p-3.5 ring-1 ring-forest/5">
                <p className="text-[0.6rem] font-semibold tracking-[0.2em] text-forest/50 uppercase">
                  El lugar
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.92rem] font-semibold text-forest">
                  {stop.establishment.name}
                  {stop.establishment.provisional ? (
                    <span className="inline-flex items-center rounded-full border border-daisy/70 bg-daisy/25 px-2 py-0.5 text-[0.56rem] font-bold tracking-[0.14em] text-forest/85 uppercase">
                      {stop.establishment.provisionalLabel}
                    </span>
                  ) : null}
                </p>
                <p className="mt-1.5 flex items-start gap-1.5 text-[0.8rem] leading-snug text-ink-soft">
                  <MapPin className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>{stop.establishment.location}</span>
                </p>
                {stop.establishment.mapsUrl ? (
                  <a
                    href={stop.establishment.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-forest/15 bg-cream px-3.5 py-2 text-left text-[0.78rem] leading-snug font-semibold text-forest transition-colors duration-300 hover:border-forest/30 hover:bg-daisy/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <MapPin className="size-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      {mapsLinkLabel}
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </span>
                    <ExternalLink className="size-3.5 shrink-0 opacity-60" strokeWidth={1.8} aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              {hasMoreInfo && stop.moreInfo ? (
                <div className="mt-3 @min-[32rem]/stop:mt-auto @min-[32rem]/stop:pt-3">
                  <button
                    type="button"
                    aria-expanded={infoOpen}
                    aria-controls={infoId}
                    onClick={() => setInfoOpen((open) => !open)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-[0.82rem] font-semibold tracking-wide text-forest underline decoration-sage/60 decoration-2 underline-offset-[6px] transition-colors duration-300 hover:text-forest/70 hover:decoration-daisy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                  >
                    {infoOpen ? 'Ver menos' : stop.moreInfo.label}
                    <ChevronDown
                      className={cn('size-4 transition-transform duration-300', infoOpen && 'rotate-180')}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {infoOpen ? (
                      <motion.div
                        id={infoId}
                        key="more-info"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2.5 text-[0.84rem] leading-relaxed text-ink-soft">
                          {stop.moreInfo.content}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              ) : null}
            </div>
          </div>
        </motion.article>
      </Reveal>
    </div>
  );
}
