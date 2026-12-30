import { invitationConfig } from '../../config/invitation.config';
import { AnimatedText } from '../../components/animations/AnimatedText';
import { Reveal } from '../../components/animations/Reveal';
import { ScrollIndicator } from '../../components/animations/ScrollIndicator';
import { BotanicalSprig } from '../../components/botanical/BotanicalSprig';
import { DaisyFlower } from '../../components/botanical/DaisyFlower';
import { SectionLabel } from '../../components/common/SectionLabel';
import { HighlightedText } from '../../components/common/HighlightedText';
import { TravelStamp } from '../../components/invitation/TravelStamp';

/** Chapter 01 — a warm, editorial "hola" with a pressed-flower journal feel. */
export function Introduction() {
  const intro = invitationConfig.intro;

  return (
    <section
      id="hola"
      aria-labelledby="intro-title"
      className="page-gutter relative isolate scroll-mt-0 overflow-hidden bg-cream pt-16 pb-20 text-forest sm:pt-20 lg:pt-24 lg:pb-24"
    >
      <div className="paper-grain pointer-events-none absolute inset-0 -z-10 opacity-45" aria-hidden="true" />
      <BotanicalSprig
        animated={false}
        className="pointer-events-none absolute -bottom-28 -left-28 -z-10 w-36 -rotate-12 opacity-40 sm:w-44 lg:hidden"
        leafColor="#8FA585"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionLabel>{intro.label}</SectionLabel>

        <div className="relative mt-6 lg:mt-8">
          <AnimatedText
            as="h2"
            id="intro-title"
            text={intro.title}
            emphasis={intro.emphasis}
            emphasisClassName="italic marker-highlight pr-[0.08em]"
            className="max-w-[11ch] font-display text-[clamp(3.25rem,12.5vw,8.4rem)] leading-[0.88] font-medium tracking-[-0.04em] text-forest"
            delay={0.05}
            stagger={0.08}
            duration={0.85}
          />

          {/* Big line-art daisy resting on the title */}
          <div className="pointer-events-none absolute -top-12 -right-5 -z-10 w-28 opacity-80 sm:-top-20 sm:right-4 sm:w-40 lg:-top-28 lg:right-16 lg:w-56">
            <DaisyFlower
              variant="line"
              petals={16}
              animated="inView"
              duration={1.7}
              stagger={0.045}
              outlineColor="#6F8864"
              centerColor="#EBC54F"
              className="opacity-80"
            />
          </div>

          {/* Handwritten aside (desktop) */}
          <div className="pointer-events-none absolute top-[12.5rem] right-2 hidden -rotate-3 items-center gap-2 text-forest/60 lg:flex xl:right-10">
            <p className="font-hand text-[1.6rem] leading-none">{intro.handwrittenNote}</p>
            <svg viewBox="0 0 70 46" className="h-10 w-16 -scale-x-100" fill="none" aria-hidden="true">
              <path d="M64 8 C44 6 22 14 8 34" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 6" />
              <path d="M8 34 L9 22 M8 34 L20 31" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Decorative stamp cluster (desktop) */}
          <div className="relative hidden min-h-[22rem] lg:col-span-5 lg:block">
            <div className="absolute top-2 left-2 w-52 -rotate-[8deg] opacity-90">
              <TravelStamp
                topText={intro.stampTop}
                bottomText={intro.stampBottom}
                centerText={intro.stampCenter}
              />
            </div>
            <BotanicalSprig
              animated
              delay={0.2}
              className="absolute bottom-0 left-48 w-28 rotate-[14deg] opacity-85"
              leafColor="#8FA585"
            />
            <p className="absolute bottom-8 left-4 max-w-[13rem] -rotate-2 text-[0.66rem] leading-relaxed font-semibold tracking-[0.2em] text-forest/40 uppercase">
              Dos paradas · una tarde · cero prisa
            </p>
          </div>

          {/* Editorial body copy */}
          <div className="lg:col-span-6 lg:col-start-7">
            {intro.paragraphs.map((paragraph, index) => {
              const isFirst = index === 0;
              const isLast = index === intro.paragraphs.length - 1;

              return (
                <Reveal
                  key={paragraph}
                  delay={0.08 + index * 0.1}
                  y={22}
                  duration={0.7}
                  className={index > 0 ? 'mt-5' : undefined}
                >
                  <p
                    className={
                      isFirst
                        ? 'drop-cap text-pretty text-[1.06rem] leading-[1.82] text-forest/90 sm:text-[1.14rem]'
                        : 'text-pretty text-[1.01rem] leading-[1.84] text-ink-soft sm:text-[1.08rem]'
                    }
                  >
                    {isLast && intro.highlight ? (
                      <HighlightedText
                        text={paragraph}
                        emphasis={intro.highlight}
                        emphasisClassName="font-hand text-[1.55em] leading-none font-semibold text-forest underline decoration-daisy decoration-[0.16em] underline-offset-[0.12em]"
                      />
                    ) : (
                      paragraph
                    )}
                  </p>
                </Reveal>
              );
            })}

            <Reveal delay={0.36} y={14} className="mt-7 lg:hidden">
              <p className="font-hand text-[1.45rem] leading-none text-forest/55">
                {intro.handwrittenNote}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2} y={12} className="mt-12 flex justify-center lg:mt-10 lg:justify-start lg:pl-[calc(41.666%+2rem)]">
          <ScrollIndicator href="#sobre-mi" label={intro.scrollHint} />
        </Reveal>
      </div>
    </section>
  );
}
