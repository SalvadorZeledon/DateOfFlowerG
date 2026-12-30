import { invitationConfig } from '../../config/invitation.config';
import { AnimatedText } from '../../components/animations/AnimatedText';
import { Reveal } from '../../components/animations/Reveal';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { BotanicalSprig } from '../../components/botanical/BotanicalSprig';
import { DaisyFlower } from '../../components/botanical/DaisyFlower';
import { SectionLabel } from '../../components/common/SectionLabel';
import { AdventureTicket } from '../../components/invitation/AdventureTicket';

const TICKET_SURFACE = '#E8DDC8';

/** Chapter 05 — the digital travel ticket that can be kept as a keepsake. */
export function AdventureTicketSection() {
  const ticket = invitationConfig.ticket;

  return (
    <section
      id="boleto"
      aria-labelledby="ticket-title"
      className="relative isolate scroll-mt-0 overflow-hidden bg-sand text-forest"
    >
      <SectionTransition from="#FAF6ED" variant="wave" />
      <div className="paper-grain pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />

      {/* Decorative pressed botanicals */}
      <DaisyFlower
        variant="line"
        petals={16}
        animated={false}
        outlineColor="#7E9474"
        centerColor="#EBC54F"
        className="pointer-events-none absolute top-[4.5rem] -right-14 -z-10 hidden w-56 rotate-[14deg] opacity-35 lg:block"
      />
      <BotanicalSprig
        animated={false}
        className="pointer-events-none absolute -bottom-10 -left-8 -z-10 hidden w-36 -rotate-12 opacity-25 md:block"
        leafColor="#A7B79D"
      />
      <div
        className="pointer-events-none absolute top-[40%] left-[-8rem] -z-10 size-[26rem] rounded-full bg-cream/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="page-gutter relative z-10 mx-auto max-w-6xl pt-8 pb-24 sm:pt-10 lg:pt-12 lg:pb-28">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="max-w-[42rem]">
            <SectionLabel>{ticket.label}</SectionLabel>
            <AnimatedText
              as="h2"
              id="ticket-title"
              text={ticket.title}
              emphasis={ticket.emphasis}
              emphasisClassName="italic marker-highlight pr-[0.06em]"
              className="mt-5 font-display text-[clamp(2.5rem,6.5vw,5rem)] leading-[0.96] font-medium tracking-[-0.035em] text-forest"
              delay={0.05}
              stagger={0.06}
              duration={0.8}
            />
          </div>

          <Reveal delay={0.18} y={14} className="flex items-center gap-2 self-start md:self-end md:pb-2">
            <p className="-rotate-3 font-hand text-[1.65rem] leading-none text-forest/65">
              {ticket.handwrittenNote}
            </p>
            <svg viewBox="0 0 54 54" className="h-10 w-10 rotate-[12deg] text-forest/45" fill="none" aria-hidden="true">
              <path d="M10 12 C24 14 36 24 40 44" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 6" />
              <path d="M40 44 L30 38 M40 44 L44 32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </Reveal>
        </div>

        <div className="mt-10 lg:mt-12">
          <AdventureTicket surfaceColor={TICKET_SURFACE} />
        </div>
      </div>
    </section>
  );
}
