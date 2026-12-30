import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { invitationConfig } from '../../config/invitation.config';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Reveal } from '../animations/Reveal';
import { DaisyFlower } from '../botanical/DaisyFlower';
import { SectionLabel } from '../common/SectionLabel';
import { AdventureTicket } from './AdventureTicket';

interface InvitationAcceptedProps {
  /** Background colour behind the ticket, used for the perforation notches. */
  surfaceColor: string;
}

/** Confirmation view after pressing "Sí": daisies bloom, ticket returns, WhatsApp link. */
export function InvitationAccepted({ surfaceColor }: InvitationAcceptedProps) {
  const accepted = invitationConfig.accepted;
  const whatsapp = invitationConfig.whatsapp;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(whatsapp.phoneNumber, whatsapp.message);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      key="accepted"
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="page-gutter relative z-10 mx-auto w-full max-w-5xl pt-12 pb-52 sm:pt-14 lg:pt-16 lg:pb-56"
    >
      <div className="text-center">
        {/* Fresh daisies bloom again right when the answer arrives */}
        <div className="mx-auto flex w-fit items-end justify-center" aria-hidden="true">
          <DaisyFlower
            withStem
            animated
            petals={12}
            duration={1.1}
            delay={0.16}
            outlineColor="#26382C"
            className="w-14 translate-y-2 -rotate-6 sm:w-20"
          />
          <DaisyFlower
            withStem
            animated
            petals={14}
            duration={1.2}
            delay={0.04}
            outlineColor="#26382C"
            className="w-20 sm:w-28"
          />
          <DaisyFlower
            withStem
            animated
            petals={12}
            duration={1.1}
            delay={0.26}
            outlineColor="#26382C"
            className="w-14 translate-y-2 rotate-6 sm:w-20"
          />
        </div>

        <SectionLabel tone="gold" className="mt-5 justify-center">
          {accepted.eyebrow}
        </SectionLabel>

        <h2
          ref={headingRef}
          id="final-title"
          tabIndex={-1}
          className="mx-auto mt-5 max-w-3xl text-balance font-display text-[clamp(2.3rem,5.8vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.035em] text-cream outline-none"
        >
          {accepted.title}
        </h2>

        <Reveal delay={0.12} y={18} duration={0.7}>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-[1rem] leading-[1.8] text-cream/80 sm:text-[1.08rem]">
            {accepted.body}
          </p>
        </Reveal>
      </div>

      <div className="mt-10 sm:mt-12">
        <Reveal y={16} duration={0.65}>
          <p className="mb-4 -rotate-1 text-center font-hand text-[1.5rem] leading-tight text-daisy/90 sm:text-[1.65rem]">
            {accepted.ticketCaption}
          </p>
        </Reveal>

        <AdventureTicket surfaceColor={surfaceColor} compact />
      </div>

      <Reveal delay={0.15} y={18} duration={0.7} className="mt-9 flex flex-col items-center text-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[56px] w-full max-w-[22rem] items-center justify-center gap-2.5 rounded-full bg-daisy px-7 py-3 text-center text-[1rem] font-semibold text-forest shadow-[0_20px_36px_-16px_rgba(235,197,79,0.9),0_6px_14px_-8px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F2D267] hover:shadow-[0_24px_40px_-16px_rgba(235,197,79,0.95),0_8px_18px_-8px_rgba(0,0,0,0.4)] active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-daisy"
        >
          <MessageCircle className="size-5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
          <span>
            {accepted.whatsappCta}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </span>
        </a>

        <p className="mt-3.5 max-w-md text-[0.8rem] leading-relaxed text-cream/55">
          {accepted.whatsappHint}
        </p>

        <p className="mt-6 -rotate-2 font-hand text-[1.7rem] leading-none text-cream/65">
          {accepted.signature}
        </p>
      </Reveal>
    </motion.div>
  );
}
