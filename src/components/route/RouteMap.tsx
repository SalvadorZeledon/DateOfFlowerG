import {
  createRef,
  Fragment,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Flag, Navigation } from 'lucide-react';
import type { AdventureContent, AnimationConfig } from '../../types/invitation';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useRoutePoints } from '../../hooks/useRoutePoints';
import { buildRailPath, buildRoutePath } from '../../utils/routeGeometry';
import { cn } from '../../utils/cn';
import { MapBackground } from '../illustrations/MapBackground';
import { MapVignette } from '../illustrations/MapVignette';
import { RoutePath } from './RoutePath';
import { RouteStop } from './RouteStop';

interface RouteMapProps {
  adventure: AdventureContent;
  routeSpring: AnimationConfig['routeSpring'];
  showOptionalInfo: boolean;
}

/**
 * Picks the right composition for the viewport: a vertical illustrated rail
 * on phones/tablets and a wide journal-map on desktop.
 */
export function RouteMap({ adventure, routeSpring, showOptionalInfo }: RouteMapProps) {
  const isDesktop = useMediaQuery('(min-width: 1200px)');

  if (isDesktop) {
    return (
      <DesktopRouteMap
        adventure={adventure}
        routeSpring={routeSpring}
        showOptionalInfo={showOptionalInfo}
      />
    );
  }

  return (
    <MobileRouteMap
      adventure={adventure}
      routeSpring={routeSpring}
      showOptionalInfo={showOptionalInfo}
    />
  );
}

interface RouteVariantProps {
  adventure: AdventureContent;
  routeSpring: AnimationConfig['routeSpring'];
  showOptionalInfo: boolean;
}

function DesktopRouteMap({ adventure, routeSpring, showOptionalInfo }: RouteVariantProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useMemo(
    () => adventure.stops.map(() => createRef<HTMLButtonElement>()),
    [adventure.stops],
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const pointRefs = useMemo<Array<RefObject<HTMLElement | null>>>(
    () => [
      startRef,
      ...nodeRefs.map((ref) => ref as RefObject<HTMLElement | null>),
      endRef,
    ],
    [nodeRefs],
  );

  const points = useRoutePoints(containerRef, pointRefs);
  const pathD = useMemo(() => buildRoutePath(points), [points]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.72', 'end 0.9'],
  });
  const smoothProgress = useSpring(scrollYProgress, routeSpring);
  const progress = reduceMotion ? scrollYProgress : smoothProgress;

  const handleActivate = (index: number) => {
    const stop = adventure.stops[index];
    if (!stop) return;
    document.getElementById(`parada-${stop.id}`)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  if (adventure.stops.length === 0) return null;

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-[1240px] px-6 xl:px-8">
      <MapBackground />

      <div className="relative z-10 pt-8">
        {/* Departure pin */}
        <div
          ref={startRef}
          className="relative z-20 flex w-fit max-w-full items-start gap-3 rounded-[1.6rem] border border-forest/15 bg-cream/90 py-2.5 pr-5 pl-2.5 shadow-[0_18px_36px_-28px_rgba(53,72,58,0.5)] backdrop-blur-sm sm:items-center"
        >
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest text-cream"
            aria-hidden="true"
          >
            <Navigation className="size-4.5 -rotate-12" strokeWidth={1.7} />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.6rem] font-semibold tracking-[0.24em] text-forest/55 uppercase">
              {adventure.startLabel}
            </span>
            <span className="mt-0.5 block font-hand text-[1.6rem] leading-none text-forest/80">
              {adventure.startNote}
            </span>
          </span>
        </div>

        <div className="mt-6 grid grid-cols-12 gap-x-8">
          {adventure.stops.map((stop, index) => {
            const isEven = index % 2 === 0;
            const row = index + 1;
            const rowOffset = index > 0 ? 'mt-24' : undefined;

            return (
              <Fragment key={stop.id}>
                {isEven ? (
                  <>
                    <div
                      className={cn('self-center', rowOffset)}
                      style={{ gridColumn: '1 / span 4', gridRow: row }}
                    >
                      <MapVignette variant={stop.illustration} caption={stop.mapCaption} />
                    </div>
                    <div
                      className={rowOffset}
                      style={{ gridColumn: '6 / span 7', gridRow: row }}
                    >
                      <RouteStop
                        stop={stop}
                        index={index}
                        variant="map"
                        showOptionalInfo={showOptionalInfo}
                        photoBadgeLabel={adventure.photoBadgeLabel}
                        mapsLinkLabel={adventure.mapsLinkLabel}
                        nodeRef={nodeRefs[index]}
                        nodeSide="left"
                        active={activeIndex === index}
                        onActivate={handleActivate}
                        onViewportEnter={setActiveIndex}
                        tilt={-1.05}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className={rowOffset}
                      style={{ gridColumn: '1 / span 7', gridRow: row }}
                    >
                      <RouteStop
                        stop={stop}
                        index={index}
                        variant="map"
                        showOptionalInfo={showOptionalInfo}
                        photoBadgeLabel={adventure.photoBadgeLabel}
                        mapsLinkLabel={adventure.mapsLinkLabel}
                        nodeRef={nodeRefs[index]}
                        nodeSide="right"
                        active={activeIndex === index}
                        onActivate={handleActivate}
                        onViewportEnter={setActiveIndex}
                        tilt={0.9}
                      />
                    </div>
                    <div
                      className={cn('self-center', rowOffset)}
                      style={{ gridColumn: '9 / span 4', gridRow: row }}
                    >
                      <MapVignette variant={stop.illustration} caption={stop.mapCaption} />
                    </div>
                  </>
                )}
              </Fragment>
            );
          })}
        </div>

        {/* Arrival pin */}
        <div
          ref={endRef}
          className="relative z-20 mt-20 mb-6 flex w-fit max-w-full items-start gap-3 rounded-[1.6rem] border border-forest/15 bg-cream/90 py-2.5 pr-3 pl-5 shadow-[0_18px_36px_-28px_rgba(53,72,58,0.5)] backdrop-blur-sm sm:items-center"
        >
          <span className="min-w-0">
            <span className="block text-[0.6rem] font-semibold tracking-[0.24em] text-forest/55 uppercase">
              {adventure.endLabel}
            </span>
            <span className="mt-0.5 block text-balance font-display text-[1.15rem] leading-tight text-forest italic">
              {adventure.endNote}
            </span>
          </span>
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-forest bg-daisy text-forest"
            aria-hidden="true"
          >
            <Flag className="size-4.5" strokeWidth={1.9} />
          </span>
        </div>
      </div>

      <RoutePath pathD={pathD} progress={progress} viewBox="0 0 1000 1000" className="z-[5]" />
    </div>
  );
}

function MobileRouteMap({ adventure, routeSpring, showOptionalInfo }: RouteVariantProps) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.8', 'end 0.88'],
  });
  const smoothProgress = useSpring(scrollYProgress, routeSpring);
  const progress = reduceMotion ? scrollYProgress : smoothProgress;
  const railPath = useMemo(() => buildRailPath(1000, 48, 0, 4.2), []);

  return (
    <div ref={trackRef} className="relative mx-auto mt-10 w-full max-w-[740px] [--route-rail:clamp(2.25rem,11vw,3rem)]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[var(--route-rail)]" aria-hidden="true">
        <RoutePath pathD={railPath} progress={progress} viewBox="0 0 48 1000" />
      </div>

      <ol className="relative z-10 space-y-12">
        {adventure.stops.map((stop, index) => (
          <li key={stop.id} className="relative pl-[var(--route-rail)]">
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-5 left-[calc(var(--route-rail)/2)] z-20 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-forest font-display text-[0.95rem] font-semibold text-forest shadow-[0_8px_16px_-8px_rgba(53,72,58,0.6)] transition-colors duration-500 min-[360px]:size-10',
                activeIndex === index ? 'bg-daisy' : 'bg-cream',
              )}
            >
              {String(stop.number).padStart(2, '0')}
            </span>
            <RouteStop
              stop={stop}
              index={index}
              variant="rail"
              showOptionalInfo={showOptionalInfo}
              photoBadgeLabel={adventure.photoBadgeLabel}
              mapsLinkLabel={adventure.mapsLinkLabel}
              onViewportEnter={setActiveIndex}
            />
          </li>
        ))}

        <li className="relative flex min-h-[88px] items-center pl-[var(--route-rail)]">
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-[calc(var(--route-rail)/2)] z-20 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-forest bg-daisy text-forest shadow-[0_8px_16px_-8px_rgba(53,72,58,0.6)] min-[360px]:size-10"
          >
            <Flag className="size-4" strokeWidth={1.9} />
          </span>
          <div>
            <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-forest/55 uppercase">
              {adventure.endLabel}
            </p>
            <p className="mt-1 text-balance font-display text-[1.3rem] leading-snug text-forest italic">
              {adventure.endNote}
            </p>
          </div>
        </li>
      </ol>
    </div>
  );
}
