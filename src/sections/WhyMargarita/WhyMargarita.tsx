import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { invitationConfig } from '../../config/invitation.config';
import { AnimatedText } from '../../components/animations/AnimatedText';
import { Reveal } from '../../components/animations/Reveal';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { DaisyFlower } from '../../components/botanical/DaisyFlower';
import { HighlightedText } from '../../components/common/HighlightedText';
import { SectionLabel } from '../../components/common/SectionLabel';

const FIREFLIES = [
  { left: '8%', top: '18%', delay: '0s', size: 5 },
  { left: '22%', top: '72%', delay: '1.8s', size: 4 },
  { left: '46%', top: '12%', delay: '3.2s', size: 3.5 },
  { left: '64%', top: '32%', delay: '0.9s', size: 4.5 },
  { left: '86%', top: '22%', delay: '2.5s', size: 4 },
  { left: '92%', top: '68%', delay: '4s', size: 3.5 },
  { left: '34%', top: '48%', delay: '5s', size: 3 },
];

/** Chapter 03 — a quieter, darker garden interlude about her smile. */
export function WhyMargarita() {
  const why = invitationConfig.why;
  const features = invitationConfig.features;
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const parallaxEnabled = features.parallax && !reduceMotion;
  const flowerY = useTransform(scrollYProgress, [0, 1], parallaxEnabled ? ['6%', '-6%'] : ['0%', '0%']);
  const flowerRotate = useTransform(scrollYProgress, [0, 1], parallaxEnabled ? [-3, 3] : [0, 0]);

  return (
    <section
      ref={sectionRef}
      id="por-que"
      aria-labelledby="why-title"
      className="relative isolate scroll-mt-0 overflow-hidden bg-forest text-cream"
    >
      <SectionTransition from="#F2EBDE" variant="wave" />

      {/* Night-garden atmosphere */}
      <div className="paper-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.14] mix-blend-soft-light" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-[18%] -left-52 -z-10 size-[34rem] rounded-full bg-[#46614E]/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[10%] -right-40 -z-10 size-[32rem] rounded-full bg-daisy/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-[#2C3F32]"
        style={{ clipPath: 'ellipse(85% 100% at 50% 100%)' }}
        aria-hidden="true"
      />

      {FIREFLIES.map((firefly, index) => (
        <span
          key={index}
          className="firefly pointer-events-none absolute -z-0 rounded-full bg-daisy"
          style={{
            left: firefly.left,
            top: firefly.top,
            width: firefly.size,
            height: firefly.size,
            animationDelay: firefly.delay,
          }}
          aria-hidden="true"
        />
      ))}

      <div className="page-gutter relative z-10 mx-auto max-w-6xl pt-10 pb-28 sm:pt-12 lg:pt-16 lg:pb-36">
        <div className="grid items-start gap-7 sm:gap-9 md:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)] lg:grid-cols-12 lg:gap-8 short-landscape:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)] short-landscape:gap-5">
          <figure className="order-1 grid min-w-0 justify-items-center gap-2 md:order-2 lg:col-span-5 short-landscape:order-2">
            <motion.div
              style={{ y: flowerY, rotate: flowerRotate }}
              className="relative w-[min(42vw,9.25rem)] sm:w-[min(34vw,12rem)] md:w-full lg:max-w-[25rem] short-landscape:w-full short-landscape:max-w-[9rem]"
            >
              <svg
                viewBox="0 0 400 400"
                className="pointer-events-none absolute top-[18%] left-1/2 -z-0 w-[136%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-12 opacity-60"
                aria-hidden="true"
              >
                <circle cx="200" cy="200" r="178" fill="none" stroke="#EBC54F" strokeOpacity="0.35" strokeWidth="1.6" strokeDasharray="2 11" strokeLinecap="round" />
                <circle cx="200" cy="200" r="148" fill="none" stroke="#FAF6ED" strokeOpacity="0.13" strokeWidth="1.4" />
                <circle cx="200" cy="22" r="4.5" fill="#EBC54F" />
                <circle cx="30" cy="230" r="3.5" fill="#FAF6ED" fillOpacity="0.5" />
              </svg>

              <DaisyFlower
                withStem
                animated="inView"
                petals={15}
                duration={1.9}
                stagger={0.06}
                delay={0.15}
                petalColor="#FFFDF8"
                centerColor="#EBC54F"
                outlineColor="#223428"
                stemColor="#8AA37C"
                leafColor="#5C7A5C"
                className="relative z-10 drop-shadow-[0_28px_40px_rgba(0,0,0,0.28)]"
              />

            </motion.div>
            <figcaption className="relative max-w-[16rem] -rotate-[5deg] text-center text-balance font-hand text-[1.35rem] leading-[1.08] text-daisy/90 sm:max-w-[19rem] sm:text-[1.65rem]">
              {why.handwrittenNote}
            </figcaption>
          </figure>

          {/* Text column */}
          <div className="order-2 mx-auto w-full min-w-0 max-w-2xl md:order-1 lg:col-span-7 short-landscape:order-1">
            <SectionLabel tone="light">{why.label}</SectionLabel>

            <AnimatedText
              as="h2"
              id="why-title"
              text={why.title}
              emphasis={why.emphasis}
              emphasisClassName="italic text-daisy"
              className="mt-5 font-display text-[clamp(2.55rem,6.2vw,5.2rem)] leading-[0.97] font-medium tracking-[-0.035em] text-cream"
              delay={0.05}
              stagger={0.055}
              duration={0.82}
            />

            <div className="mt-7 max-w-[38rem] space-y-5 sm:mt-10">
              {why.paragraphs.map((paragraph, index) => {
                const isLead = index === 0;
                const isLast = index === why.paragraphs.length - 1;

                return (
                  <Reveal key={paragraph} delay={0.06 + index * 0.09} y={20} duration={0.7} amount={0.15}>
                    <p
                      className={
                        isLead
                          ? 'text-pretty font-display text-[clamp(1.22rem,1.9vw,1.58rem)] leading-[1.5] font-medium text-cream'
                          : 'text-pretty text-[1.01rem] leading-[1.86] text-cream/78 sm:text-[1.08rem]'
                      }
                    >
                      {isLast && why.highlight ? (
                        <HighlightedText
                          text={paragraph}
                          emphasis={why.highlight}
                          emphasisClassName="font-display text-[1.08em] text-daisy italic"
                        />
                      ) : (
                        paragraph
                      )}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
