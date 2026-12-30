import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import { invitationConfig } from '../../config/invitation.config';
import { FloatingPetals } from '../../components/botanical/FloatingPetals';
import { DaisyFlower } from '../../components/botanical/DaisyFlower';
import { SectionTransition } from '../../components/animations/SectionTransition';
import {
  FinalInvitation,
  type InvitationAnswer,
} from '../../components/invitation/FinalInvitation';
import { InvitationAccepted } from '../../components/invitation/InvitationAccepted';
import { InvitationDeclined } from '../../components/invitation/InvitationDeclined';

/** Must match the section background so ticket notches look like real cut-outs. */
const FINALE_SURFACE = '#26382C';

const CELEBRATION_DURATION = 5400;

function FinaleGarden() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[18rem] overflow-hidden sm:h-[22rem] lg:h-[25rem]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-x-0 bottom-0 h-44 bg-[#1E2E23]"
        style={{ clipPath: 'ellipse(82% 100% at 50% 100%)' }}
      />

      <DaisyFlower
        withStem
        animated="inView"
        petals={14}
        duration={1.9}
        stagger={0.06}
        delay={0.15}
        petalColor="#F5EEDF"
        outlineColor="#25382C"
        stemColor="#6F8C6F"
        leafColor="#4F6B56"
        className="absolute -bottom-12 -left-8 w-36 opacity-80 sm:-left-4 sm:w-48 lg:left-[3%] lg:w-56"
      />
      <DaisyFlower
        withStem
        animated="inView"
        petals={13}
        duration={1.8}
        stagger={0.06}
        delay={0.45}
        petalColor="#EADFC8"
        outlineColor="#25382C"
        stemColor="#6F8C6F"
        leafColor="#4F6B56"
        className="absolute -bottom-14 left-[17%] w-24 opacity-70 sm:w-32 lg:left-[20%] lg:w-40"
      />
      <DaisyFlower
        withStem
        animated="inView"
        petals={14}
        duration={1.9}
        stagger={0.06}
        delay={0.25}
        petalColor="#F5EEDF"
        outlineColor="#25382C"
        stemColor="#6F8C6F"
        leafColor="#4F6B56"
        className="absolute -right-8 -bottom-12 w-36 opacity-80 sm:-right-4 sm:w-48 lg:right-[3%] lg:w-56"
      />
      <DaisyFlower
        withStem
        animated="inView"
        petals={13}
        duration={1.8}
        stagger={0.06}
        delay={0.55}
        petalColor="#EADFC8"
        outlineColor="#25382C"
        stemColor="#6F8C6F"
        leafColor="#4F6B56"
        className="absolute right-[17%] -bottom-14 w-24 opacity-70 sm:w-32 lg:right-[20%] lg:w-40"
      />
    </div>
  );
}

/**
 * Chapter 06 — the question. Holds the three possible states (unanswered,
 * accepted, declined), triggers the celebration and scrolls the new view into
 * focus after an answer.
 */
export function FinalInvitationSection() {
  const config = invitationConfig;
  const [answer, setAnswer] = useState<InvitationAnswer | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const celebrationTimeout = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  const handleAnswer = (nextAnswer: InvitationAnswer) => {
    if (answer) return;

    setAnswer(nextAnswer);
    if (nextAnswer !== 'accepted') return;

    setCelebrating(true);
    if (celebrationTimeout.current !== null) {
      window.clearTimeout(celebrationTimeout.current);
    }
    celebrationTimeout.current = window.setTimeout(() => {
      setCelebrating(false);
      celebrationTimeout.current = null;
    }, CELEBRATION_DURATION);
  };

  // Bring the new confirmation / closing view to the top of the screen.
  useEffect(() => {
    if (!answer) return;

    const timeout = window.setTimeout(() => {
      sectionRef.current?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 160);

    return () => window.clearTimeout(timeout);
  }, [answer, reduceMotion]);

  useEffect(
    () => () => {
      if (celebrationTimeout.current !== null) {
        window.clearTimeout(celebrationTimeout.current);
      }
    },
    [],
  );

  return (
    <section
      ref={sectionRef}
      id="pregunta"
      aria-labelledby="final-title"
      className="relative isolate scroll-mt-0 overflow-hidden bg-[#26382C] text-cream"
    >
      <SectionTransition from="#E8DDC8" variant="hill" />

      {/* Night-garden backdrop */}
      <div
        className="paper-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.13] mix-blend-soft-light"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[6%] left-1/2 -z-10 size-[min(95vw,48rem)] -translate-x-1/2 rounded-full bg-daisy/[0.075] blur-3xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 800 800"
        className="pointer-events-none absolute top-[6%] left-1/2 -z-10 w-[min(120vw,64rem)] -translate-x-1/2 opacity-60"
        aria-hidden="true"
      >
        <circle cx="400" cy="400" r="372" fill="none" stroke="#EBC54F" strokeOpacity="0.2" strokeWidth="1.6" strokeDasharray="2 13" strokeLinecap="round" />
        <circle cx="400" cy="400" r="316" fill="none" stroke="#FAF6ED" strokeOpacity="0.09" strokeWidth="1.4" />
        <circle cx="400" cy="28" r="5" fill="#EBC54F" />
        <circle cx="77" cy="488" r="4" fill="#FAF6ED" fillOpacity="0.45" />
        <path d="M 690 140 l 9 9 M 699 140 l -9 9" stroke="#EBC54F" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        <path d="M 118 260 l 7 7 M 125 260 l -7 7" stroke="#FAF6ED" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 604 612 l 7 7 M 611 612 l -7 7" stroke="#FAF6ED" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      <FinaleGarden />

      <AnimatePresence mode="wait" initial={false}>
        {answer === null ? (
          <FinalInvitation key="question" onAnswer={handleAnswer} />
        ) : answer === 'accepted' ? (
          <InvitationAccepted key="accepted" surfaceColor={FINALE_SURFACE} />
        ) : (
          <InvitationDeclined key="declined" />
        )}
      </AnimatePresence>

      {celebrating ? (
        <FloatingPetals
          key="celebration"
          variant="celebration"
          count={config.animations.petals.celebration}
        />
      ) : null}
    </section>
  );
}
