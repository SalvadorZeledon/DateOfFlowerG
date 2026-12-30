import { Compass, MoveDown } from 'lucide-react';
import { invitationConfig } from '../../config/invitation.config';
import { AnimatedText } from '../../components/animations/AnimatedText';
import { Reveal } from '../../components/animations/Reveal';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { BotanicalSprig } from '../../components/botanical/BotanicalSprig';
import { DaisyFlower } from '../../components/botanical/DaisyFlower';
import { HighlightedText } from '../../components/common/HighlightedText';
import { SectionLabel } from '../../components/common/SectionLabel';
import { RouteMap } from '../../components/route/RouteMap';

/** Chapter 04 — the illustrated, scroll-drawn route with its two stops. */
export function AdventureRoute() {
  const config = invitationConfig;
  const adventure = config.adventure;

  return (
    <section
      id="aventura"
      aria-labelledby="adventure-title"
      className="relative isolate scroll-mt-0 overflow-hidden bg-cream text-forest"
    >
      <SectionTransition from="#35483A" variant="hill" />
      <div className="paper-grain pointer-events-none absolute inset-0 -z-10 opacity-50" aria-hidden="true" />

      {/* Faint map-like doodles in the margins */}
      <BotanicalSprig
        animated={false}
        className="pointer-events-none absolute top-[7rem] -right-12 -z-10 hidden w-32 rotate-[24deg] opacity-35 lg:block"
        leafColor="#A7B79D"
      />
      <svg
        viewBox="0 0 300 300"
        className="pointer-events-none absolute top-[4rem] left-[-4rem] -z-10 hidden w-64 opacity-50 xl:block"
        aria-hidden="true"
      >
        <path d="M 20 220 C 80 120 150 170 190 90 C 210 50 250 30 286 34" fill="none" stroke="#839B78" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2 12" />
        <circle cx="286" cy="34" r="6" fill="#EBC54F" />
      </svg>

      <div className="page-gutter relative z-10 mx-auto max-w-6xl pt-10 sm:pt-12 lg:pt-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-[48rem]">
            <SectionLabel>{adventure.label}</SectionLabel>

            <AnimatedText
              as="h2"
              id="adventure-title"
              text={adventure.title}
              emphasis={adventure.emphasis}
              emphasisClassName="italic marker-highlight pr-[0.06em]"
              className="mt-5 font-display text-[clamp(2.5rem,6.8vw,5.3rem)] leading-[0.96] font-medium tracking-[-0.035em] text-forest"
              delay={0.05}
              stagger={0.055}
              duration={0.8}
            />

            <Reveal delay={0.16} y={18} className="mt-5">
              <p className="max-w-xl text-pretty text-[1.04rem] leading-[1.72] text-ink-soft sm:text-[1.13rem]">
                {adventure.subtitle}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.22} y={16} className="flex max-w-[17rem] items-start gap-3 lg:mb-2 lg:shrink-0">
            <span
              className="compass-spin mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-cream text-forest shadow-[0_10px_18px_-12px_rgba(53,72,58,0.5)]"
              aria-hidden="true"
            >
              <Compass className="size-5" strokeWidth={1.7} />
            </span>
            <p className="-rotate-2 font-hand text-[1.55rem] leading-[1.02] text-forest/65 sm:text-[1.65rem]">
              {adventure.handwrittenNote}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.28} y={10} className="mt-6 flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.24em] text-forest/50 uppercase min-[1200px]:hidden">
          <MoveDown className="size-4" strokeWidth={1.8} aria-hidden="true" />
          <span>{adventure.scrollCue}</span>
        </Reveal>
      </div>

      {/* The interactive map: vertical rail on mobile, wide illustrated map on desktop */}
      <div className="page-gutter relative z-10 pt-4 pb-16 lg:pt-8 lg:pb-20">
        <RouteMap
          adventure={adventure}
          routeSpring={config.animations.routeSpring}
          showOptionalInfo={config.features.optionalStopInfo}
        />
      </div>

      {/* Closing thought of the route */}
      <div className="page-gutter relative z-10 mx-auto max-w-3xl pb-24 text-center lg:pb-28">
        <Reveal y={22} amount={0.3}>
          <div className="mx-auto mb-6 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-forest/20 sm:w-16" />
            <DaisyFlower petals={10} animated={false} className="w-16 shrink-0 sm:w-20" />
            <span className="h-px w-10 bg-forest/20 sm:w-16" />
          </div>

          <p className="text-balance font-display text-[clamp(1.65rem,3.4vw,2.65rem)] leading-[1.28] font-medium text-forest italic">
            <HighlightedText
              text={adventure.closingMessage}
              emphasis="tener la oportunidad de conocerte."
              emphasisClassName="not-italic marker-highlight pr-[0.05em]"
            />
          </p>

          <p className="mt-5 -rotate-2 font-hand text-[1.55rem] leading-none text-forest/60 sm:text-[1.7rem]">
            {adventure.closingNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
