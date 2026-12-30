import { useRef, type CSSProperties } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Flower2 } from 'lucide-react';
import { invitationConfig } from '../../config/invitation.config';
import { cn } from '../../utils/cn';
import { BotanicalSprig } from '../botanical/BotanicalSprig';
import { DaisyFlower } from '../botanical/DaisyFlower';
import { Barcode } from './Barcode';
import { TravelStamp } from './TravelStamp';

interface AdventureTicketProps {
  /** Colour visible through the perforation notches (must match the section behind). */
  surfaceColor?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Digital travel ticket: paper texture, perforated stub, botanical details,
 * decorative barcode and a custom seal. Reused after the positive answer.
 */
export function AdventureTicket({
  surfaceColor = '#E8DDC8',
  compact = false,
  className,
}: AdventureTicketProps) {
  const ticket = invitationConfig.ticket;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const reduceMotion = useReducedMotion();
  const visible = reduceMotion || inView;

  const style = { '--ticket-notch': surfaceColor } as CSSProperties;

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.965, rotate: 1.4 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn('relative mx-auto w-full', compact ? 'max-w-4xl' : 'max-w-5xl', className)}
      style={style}
    >
      <div className="ticket-paper relative overflow-hidden rounded-[1.35rem] text-forest shadow-[0_34px_70px_-38px_rgba(53,72,58,0.65),0_8px_18px_-12px_rgba(53,72,58,0.25)] ring-1 ring-forest/10 sm:rounded-[1.6rem]">
        <div className="paper-grain pointer-events-none absolute inset-0 z-[1] opacity-70" aria-hidden="true" />

        <div className={cn('relative z-[2] grid grid-cols-1', compact ? 'lg:grid-cols-[minmax(0,1fr)_13rem]' : 'lg:grid-cols-[minmax(0,1fr)_15rem]')}>
          {/* ── Main body ─────────────────────────────────────────────── */}
          <div className={cn('@container/ticket relative min-w-0 overflow-hidden p-5 sm:p-7', compact ? 'lg:p-6' : 'lg:p-8')}>
            <DaisyFlower
              variant="line"
              petals={12}
              animated={false}
              className="pointer-events-none absolute -top-9 -left-12 w-44 opacity-[0.07]"
            />
            <BotanicalSprig
              animated={false}
              variant="line"
              color="#6F8864"
              className="pointer-events-none absolute -bottom-16 -left-10 hidden w-28 opacity-25 sm:block"
            />

            <header className="relative flex flex-col gap-4 @min-[22rem]/ticket:flex-row @min-[22rem]/ticket:items-start @min-[22rem]/ticket:justify-between">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.24em] text-forest/60 uppercase">
                  <Flower2 className="size-3.5 shrink-0 text-forest" strokeWidth={1.8} aria-hidden="true" />
                  {ticket.brand}
                </p>
                <p className="mt-2.5 text-balance font-display text-[clamp(1.95rem,4.4vw,3.15rem)] leading-[0.98] font-medium tracking-[-0.02em] text-forest">
                  {ticket.documentTitle}
                </p>
                <p className="mt-2.5 max-w-md text-[0.82rem] leading-relaxed text-ink-soft sm:text-sm">
                  {ticket.documentSubtitle}
                </p>
              </div>
              <TravelStamp
                topText={ticket.stampTop}
                bottomText={ticket.stampBottom}
                centerText={ticket.stampCenter}
                className={cn(
                  'w-[5.6rem] shrink-0 self-end opacity-90 mix-blend-multiply sm:w-24 @min-[22rem]/ticket:self-start',
                  compact ? 'lg:w-24' : 'lg:w-28',
                )}
              />
            </header>

            <div
              className="relative mt-5 flex items-center gap-2.5 text-forest/45 sm:mt-6"
              aria-hidden="true"
            >
              <Flower2 className="size-3.5 shrink-0" strokeWidth={1.8} />
              <span className="h-px flex-1 border-t border-dashed border-forest/25" />
              <ArrowRight className="size-3.5 shrink-0" strokeWidth={1.8} />
            </div>

            <dl className="relative mt-5 grid grid-cols-1 gap-x-5 gap-y-3.5 sm:mt-6 @min-[18rem]/ticket:grid-cols-2 @min-[32rem]/ticket:grid-cols-3">
              {ticket.fields.map((field) => (
                <div key={field.id} className="min-w-0 border-b border-dashed border-forest/15 pb-2.5">
                  <dt className="text-[0.58rem] font-semibold tracking-[0.2em] text-forest/50 uppercase">
                    {field.label}
                  </dt>
                  <dd
                    className={cn(
                      'mt-1 text-balance font-display leading-[1.15] font-medium text-forest',
                      compact ? 'text-[1.1rem] sm:text-[1.16rem] lg:text-[1.06rem]' : 'text-[1.12rem] sm:text-[1.2rem]',
                    )}
                  >
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="relative mt-5 flex flex-col gap-3 border-t border-forest/15 pt-4 sm:mt-6 @min-[21rem]/ticket:flex-row @min-[21rem]/ticket:items-end @min-[21rem]/ticket:justify-between">
              <div>
                <p className="text-[0.58rem] font-semibold tracking-[0.2em] text-forest/50 uppercase">
                  {ticket.numberLabel}
                </p>
                <p className="mt-1 text-[0.86rem] font-semibold tracking-[0.16em] text-forest">
                  {ticket.numberValue}
                </p>
              </div>
              <p className="max-w-[17rem] text-[0.66rem] leading-relaxed text-forest/50 @min-[21rem]/ticket:text-right">
                {ticket.finePrint}
              </p>
            </div>
          </div>

          {/* ── Perforated stub ───────────────────────────────────────── */}
          <aside
            className={cn(
              'relative flex flex-col justify-between gap-6 border-t border-dashed border-forest/25 p-5 pt-7 sm:p-6 sm:pt-8',
              compact ? 'lg:border-t-0 lg:border-l lg:p-5 lg:py-6' : 'lg:border-t-0 lg:border-l lg:p-6',
            )}
          >
            {/* Notches: mobile (horizontal perforation) */}
            <span
              className="absolute -top-3 -left-3 size-6 rounded-full bg-[var(--ticket-notch)] lg:hidden"
              aria-hidden="true"
            />
            <span
              className="absolute -top-3 -right-3 size-6 rounded-full bg-[var(--ticket-notch)] lg:hidden"
              aria-hidden="true"
            />
            {/* Notches: desktop (vertical perforation) */}
            <span
              className="absolute -top-3 -left-3 hidden size-6 rounded-full bg-[var(--ticket-notch)] lg:block"
              aria-hidden="true"
            />
            <span
              className="absolute -bottom-3 -left-3 hidden size-6 rounded-full bg-[var(--ticket-notch)] lg:block"
              aria-hidden="true"
            />

            <div className="relative">
              <p className="text-[0.58rem] font-semibold tracking-[0.24em] text-forest/55 uppercase">
                {ticket.stubEyebrow}
              </p>
              <p className="mt-2 whitespace-pre-line text-balance font-display text-[1.7rem] leading-[1.04] font-medium tracking-[-0.015em] text-forest">
                {ticket.stubTitle}
              </p>
            </div>

            <div className="relative flex items-center gap-3">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-cream/70 p-1.5" aria-hidden="true">
                <DaisyFlower petals={12} animated={false} className="w-11" />
              </span>
              <p className="-rotate-3 font-hand text-[1.5rem] leading-[0.95] text-forest/70">
                {ticket.handwrittenNote}
              </p>
            </div>

            <div className="relative">
              <Barcode value={ticket.numberValue} />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <span className="text-[0.6rem] font-semibold tracking-[0.16em] whitespace-nowrap text-forest/75">
                  {ticket.numberValue}
                </span>
                <span className="font-hand text-lg text-forest/55">bon voyage</span>
              </div>
              <p className="mt-3 text-[0.68rem] leading-relaxed text-forest/55">{ticket.stubNote}</p>
            </div>
          </aside>
        </div>
      </div>
    </motion.div>
  );
}
