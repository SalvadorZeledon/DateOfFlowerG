import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { invitationConfig } from '../../config/invitation.config';
import { Reveal } from '../animations/Reveal';
import { DaisyFlower } from '../botanical/DaisyFlower';
import { SectionLabel } from '../common/SectionLabel';

/**
 * Gentle closing view after pressing "No". No persuasion, no moving buttons,
 * no guilt: just a simple daisy and a sincere thank-you.
 */
export function InvitationDeclined() {
  const declined = invitationConfig.declined;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      key="declined"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
      transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="page-gutter relative z-10 mx-auto flex min-h-[100svh] w-full max-w-3xl flex-col items-center justify-center pt-16 pb-56 text-center lg:pb-60"
    >
      <DaisyFlower
        withStem
        animated="inView"
        petals={12}
        duration={1.5}
        stagger={0.07}
        delay={0.1}
        petalColor="#3F5747"
        outlineColor="#E8DDC8"
        centerColor="#EBC54F"
        stemColor="#7F9A76"
        leafColor="#56705B"
        className="w-32 drop-shadow-[0_18px_26px_rgba(0,0,0,0.25)] sm:w-40"
      />

      <SectionLabel tone="light" className="mt-6 justify-center">
        {declined.eyebrow}
      </SectionLabel>

      <h2
        ref={headingRef}
        id="final-title"
        tabIndex={-1}
        className="mt-5 max-w-[18ch] text-balance font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.1] font-medium tracking-[-0.025em] text-cream outline-none"
      >
        {declined.title}
      </h2>

      <Reveal delay={0.14} y={18} duration={0.7}>
        <p className="mx-auto mt-5 max-w-xl text-balance text-[1rem] leading-[1.82] text-cream/75 sm:text-[1.06rem]">
          {declined.body}
        </p>
      </Reveal>

      <Reveal delay={0.26} y={12} duration={0.6}>
        <p className="mt-7 -rotate-2 font-hand text-[1.7rem] leading-none text-daisy/80">
          {declined.signature}
        </p>
      </Reveal>
    </motion.div>
  );
}
