import { motion, useReducedMotion } from 'motion/react';
import { invitationConfig } from '../../config/invitation.config';
import { AnimatedText } from '../animations/AnimatedText';
import { Reveal } from '../animations/Reveal';
import { SectionLabel } from '../common/SectionLabel';

export type InvitationAnswer = 'accepted' | 'declined';

interface FinalInvitationProps {
  onAnswer: (answer: InvitationAnswer) => void;
}

/**
 * The climax of the experience: one clear question and two equally visible,
 * equally accessible buttons. The "No" button never moves or hides.
 */
export function FinalInvitation({ onAnswer }: FinalInvitationProps) {
  const final = invitationConfig.final;
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      key="question"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, filter: 'blur(4px)' }}
      transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="page-gutter relative z-10 mx-auto flex min-h-[100svh] w-full max-w-5xl flex-col items-center justify-center pt-16 pb-52 text-center lg:pt-20 lg:pb-56"
    >
      <SectionLabel tone="gold" className="justify-center">
        {final.label}
      </SectionLabel>

      <Reveal delay={0.08} y={16} duration={0.7}>
        <p className="mx-auto mt-6 max-w-2xl text-balance font-display text-[clamp(1.15rem,2.15vw,1.55rem)] leading-[1.5] text-cream/80 italic">
          {final.intro}
        </p>
      </Reveal>

      <AnimatedText
        as="h2"
        id="final-title"
        text={final.question}
        emphasis={final.emphasis}
        emphasisClassName="italic text-daisy"
        className="mt-6 max-w-[19ch] font-display text-[clamp(2.25rem,6.2vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-cream sm:max-w-4xl"
        delay={0.14}
        stagger={0.045}
        duration={0.72}
        amount={0.2}
      />

      <Reveal delay={0.3} y={18} duration={0.7}>
        <p className="mx-auto mt-6 max-w-xl text-balance text-[0.96rem] leading-[1.78] text-cream/70 sm:text-[1.03rem]">
          {final.secondary}
        </p>
      </Reveal>

      <Reveal
        delay={0.42}
        y={16}
        duration={0.65}
        className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
      >
        <button
          type="button"
          onClick={() => onAnswer('accepted')}
          className="inline-flex min-h-[56px] w-full max-w-[20rem] items-center justify-center rounded-full bg-daisy px-7 py-3 text-center text-[1rem] font-semibold text-forest shadow-[0_20px_36px_-16px_rgba(235,197,79,0.9),0_6px_14px_-8px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F2D267] hover:shadow-[0_24px_40px_-16px_rgba(235,197,79,0.95),0_8px_18px_-8px_rgba(0,0,0,0.4)] active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-daisy sm:w-auto sm:min-w-[13.5rem]"
        >
          {final.yesLabel}
        </button>

        <button
          type="button"
          onClick={() => onAnswer('declined')}
          className="inline-flex min-h-[56px] w-full max-w-[20rem] items-center justify-center rounded-full border border-cream/35 bg-cream/[0.04] px-7 py-3 text-center text-[1rem] font-semibold text-cream/90 transition-colors duration-300 hover:border-cream/65 hover:bg-cream/10 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream sm:w-auto sm:min-w-[11rem]"
        >
          {final.noLabel}
        </button>
      </Reveal>

      <Reveal delay={0.52} y={10} duration={0.6}>
        <p className="mt-5 -rotate-1 font-hand text-[1.35rem] leading-none text-cream/55">{final.note}</p>
      </Reveal>
    </motion.div>
  );
}
