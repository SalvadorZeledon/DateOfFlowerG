import {
  Beer,
  CodeXml,
  Leaf,
  MessagesSquare,
  Music2,
  type LucideIcon,
} from 'lucide-react';
import { invitationConfig } from '../../config/invitation.config';
import type { InterestIcon } from '../../types/invitation';
import { cn } from '../../utils/cn';
import { AnimatedText } from '../../components/animations/AnimatedText';
import { Reveal } from '../../components/animations/Reveal';
import { ScrollIndicator } from '../../components/animations/ScrollIndicator';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { BotanicalSprig } from '../../components/botanical/BotanicalSprig';
import { DaisyFlower } from '../../components/botanical/DaisyFlower';
import { HighlightedText } from '../../components/common/HighlightedText';
import { SectionLabel } from '../../components/common/SectionLabel';
import { SmartImage } from '../../components/common/SmartImage';
import { PortraitPlaceholder } from '../../components/illustrations/PortraitPlaceholder';

const INTEREST_ICONS: Record<InterestIcon, LucideIcon> = {
  code: CodeXml,
  conversation: MessagesSquare,
  music: Music2,
  beer: Beer,
};

/** Chapter 02 — a scrapbook-style introduction, deliberately un-résumé-like. */
export function AboutMe() {
  const about = invitationConfig.about;
  const profile = invitationConfig.profile;

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-0 overflow-hidden bg-linen text-forest"
    >
      <SectionTransition from="#FAF6ED" variant="hill" />
      <div className="paper-grain pointer-events-none absolute inset-0 -z-10 opacity-55" aria-hidden="true" />

      {/* Soft decorative shapes */}
      <div
        className="pointer-events-none absolute top-[22rem] -left-40 -z-10 size-[28rem] rounded-full bg-sage/15 blur-3xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute top-[8%] -right-28 -z-10 hidden w-[34rem] opacity-40 lg:block"
        aria-hidden="true"
      >
        <path
          d="M 40 470 C 120 380 180 420 230 320 C 280 218 390 246 430 152 C 456 92 506 44 568 28"
          fill="none"
          stroke="#839B78"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="2 13"
        />
        <circle cx="230" cy="320" r="6" fill="#EBC54F" />
        <circle cx="430" cy="152" r="5" fill="#839B78" />
        <path d="M 506 86 l 10 10 M 516 86 l -10 10" stroke="#35483A" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <DaisyFlower
        variant="line"
        petals={15}
        animated={false}
        outlineColor="#839B78"
        centerColor="#EBC54F"
        className="pointer-events-none absolute -right-16 bottom-[24%] -z-10 hidden w-64 rotate-12 opacity-25 lg:block"
      />

      <div className="page-gutter relative z-10 mx-auto max-w-6xl pt-10 pb-20 sm:pt-12 lg:pt-14 lg:pb-24">
        <SectionLabel>{about.label}</SectionLabel>

        <AnimatedText
          as="h2"
          id="about-title"
          text={about.title}
          emphasis={about.emphasis}
          emphasisClassName="italic text-forest"
          className="mt-5 max-w-[15ch] font-display text-[clamp(2.45rem,7vw,5.2rem)] leading-[0.96] font-medium tracking-[-0.035em] text-forest"
          delay={0.05}
          stagger={0.055}
          duration={0.78}
        />

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Photo as a glued journal print */}
          <Reveal className="relative lg:col-span-5" y={30} duration={0.8} amount={0.12}>
            <div className="relative mx-auto w-[82%] max-w-[370px] lg:mx-0 lg:w-full lg:max-w-[400px]">
              <div
                className="pointer-events-none absolute -top-7 -left-7 -z-10 hidden size-44 rounded-full border border-sage/40 lg:block"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-8 -bottom-8 -z-10 size-52 rounded-full bg-sage/25 lg:block"
                aria-hidden="true"
              />

              <figure className="relative -rotate-[2.2deg] bg-[#FFFDF8] p-3 pb-16 shadow-[0_28px_50px_-30px_rgba(53,72,58,0.55),0_4px_10px_-6px_rgba(53,72,58,0.2)] ring-1 ring-forest/10 transition-transform duration-500 sm:p-3.5 sm:pb-[4.5rem] lg:motion-safe:hover:rotate-[-0.8deg]">
                <span
                  className="absolute -top-3 -left-4 z-10 h-7 w-24 -rotate-[27deg] bg-daisy/60 shadow-[0_2px_4px_rgba(53,72,58,0.12)] ring-1 ring-white/30 backdrop-blur-[1px]"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[0.35rem] bg-sand">
                  <SmartImage
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    fallback={<PortraitPlaceholder />}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/15 via-transparent to-white/10"
                    aria-hidden="true"
                  />
                </div>

                <figcaption className="absolute inset-x-4 bottom-3 z-10 text-center font-hand text-[1.32rem] leading-[1.02] text-forest/70 sm:text-[1.5rem]">
                  {about.photoCaption}
                </figcaption>
              </figure>

              <div className="pointer-events-none absolute -right-10 bottom-3 hidden w-36 rotate-[5deg] sm:block lg:-right-14">
                <p className="font-hand text-[1.45rem] leading-[0.95] text-forest/55">{about.photoNote}</p>
                <svg viewBox="0 0 70 46" className="mt-1 ml-auto h-9 w-14 -scale-x-100" fill="none" aria-hidden="true">
                  <path d="M64 8 C44 6 22 14 8 34" stroke="#35483A" strokeOpacity="0.4" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 6" />
                  <path d="M8 34 L9 22 M8 34 L20 31" stroke="#35483A" strokeOpacity="0.4" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </Reveal>

          {/* Story + interests */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal y={22}>
              <p className="font-display text-[clamp(2.2rem,3.8vw,3rem)] leading-none font-medium text-forest italic">
                {about.lead}
              </p>
              <p className="mt-4 text-pretty text-[1.04rem] leading-[1.84] text-ink-soft sm:text-[1.1rem]">
                {about.body}
              </p>
            </Reveal>

            <Reveal delay={0.1} y={16} className="mt-8 flex items-center gap-3">
              <span className="h-px w-10 bg-forest/20" aria-hidden="true" />
              <Leaf className="size-4 text-sage" strokeWidth={1.8} aria-hidden="true" />
            </Reveal>

            <Reveal delay={0.14} y={16} className="mt-5">
              <p className="max-w-[26rem] text-balance font-hand text-[1.7rem] leading-[1.05] text-forest/75 sm:text-[1.9rem]">
                {about.interestsTitle}
              </p>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-x-7 gap-y-7 min-[540px]:grid-cols-2">
              {about.interests.map((interest, index) => {
                const Icon = INTEREST_ICONS[interest.icon];

                return (
                  <Reveal
                    key={interest.id}
                    delay={0.08 + index * 0.055}
                    y={18}
                    duration={0.62}
                    className={cn(index % 2 === 1 && 'min-[540px]:mt-5', index === 2 && 'min-[540px]:mt-0')}
                  >
                    <div className="group flex items-start gap-3">
                      <span
                        className={cn(
                          'mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-cream/85 text-forest shadow-[0_8px_16px_-10px_rgba(53,72,58,0.4)] transition-transform duration-300 lg:motion-safe:group-hover:-rotate-6 lg:motion-safe:group-hover:scale-105',
                          index % 3 === 0 && 'rotate-[-4deg]',
                          index % 3 === 1 && 'rotate-[3deg] bg-daisy/35',
                          index % 3 === 2 && 'rotate-[-2deg] bg-sage/20',
                        )}
                        aria-hidden="true"
                      >
                        <Icon className="size-[1.15rem]" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-balance font-hand text-[1.55rem] leading-[0.95] font-semibold text-forest">
                          {interest.title}
                        </h3>
                        <p className="mt-1.5 text-[0.88rem] leading-[1.62] text-ink-soft">{interest.note}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Self-aware joke, mounted like a note */}
        <Reveal y={30} duration={0.8} amount={0.2} className="relative mt-16 lg:mt-24">
          <figure className="relative mx-auto max-w-4xl -rotate-[1.1deg] rounded-[1.4rem] bg-forest px-5 py-7 text-cream shadow-[0_30px_55px_-32px_rgba(53,72,58,0.75)] sm:px-10 sm:py-10">
            <span
              className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-[2px] bg-daisy/75 shadow-[0_2px_5px_rgba(0,0,0,0.18)] ring-1 ring-white/25"
              aria-hidden="true"
            />
            <BotanicalSprig
              animated={false}
              variant="line"
              color="#839B78"
              className="pointer-events-none absolute -right-8 -bottom-10 hidden w-24 rotate-[28deg] opacity-40 sm:block"
            />
            <span
              className="pointer-events-none absolute top-2 left-5 font-display text-[5rem] leading-none text-daisy/50 select-none sm:left-8 sm:text-[6rem]"
              aria-hidden="true"
            >
              “
            </span>

            <blockquote className="relative text-balance font-display text-[clamp(1.28rem,2.5vw,1.95rem)] leading-[1.36] font-medium text-cream/95 italic">
              <HighlightedText
                text={about.quote}
                emphasis={about.quoteEmphasis}
                emphasisClassName="text-daisy not-italic"
              />
            </blockquote>

            <figcaption className="mt-5 flex items-center justify-end gap-2 font-hand text-[1.45rem] leading-none text-daisy/90">
              <span className="h-px w-7 bg-daisy/40" aria-hidden="true" />
              {about.quoteNote}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1} y={12} className="mt-12 flex justify-center">
          <ScrollIndicator href="#por-que" label={about.scrollHint} />
        </Reveal>
      </div>
    </section>
  );
}
