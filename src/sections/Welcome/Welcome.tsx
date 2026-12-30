import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, Flower2 } from 'lucide-react';
import { invitationConfig } from '../../config/invitation.config';
import type { AudioPlayerController } from '../../hooks/useAudioPlayer';
import { cn } from '../../utils/cn';
import { AnimatedText } from '../../components/animations/AnimatedText';
import { Reveal } from '../../components/animations/Reveal';
import { BotanicalSprig } from '../../components/botanical/BotanicalSprig';
import { DaisyFlower } from '../../components/botanical/DaisyFlower';
import { MusicCue } from '../../components/invitation/MusicCue';

interface WelcomeProps {
  started: boolean;
  onStart: () => void;
  player: AudioPlayerController;
  audioTitle: string;
}

/**
 * Immersive opening screen: a daisy blooms, the title settles and a single
 * clear button reveals the rest of the story. It never traps the visitor.
 */
export function Welcome({ started, onStart, player, audioTitle }: WelcomeProps) {
  const config = invitationConfig;
  const welcome = config.welcome;
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="welcome-title"
      className="welcome-screen relative isolate flex w-full flex-col overflow-hidden bg-cream text-forest"
    >
      {/* Soft paper atmosphere */}
      <div className="paper-grain pointer-events-none absolute inset-0 -z-10 opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-daisy/20 blur-3xl sm:size-[44rem]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-56 -left-40 -z-10 size-[28rem] rounded-full bg-sage/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Small journal header */}
      <header className="page-gutter relative z-10 flex items-center justify-between gap-3 pt-[max(1.1rem,env(safe-area-inset-top))]">
        <p className="flex min-w-0 items-center gap-2 text-[0.58rem] font-semibold tracking-[0.22em] text-forest/60 uppercase sm:text-[0.64rem]">
          <Flower2 className="size-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          <span className="truncate">{config.meta.brand}</span>
        </p>
        <p className="shrink-0 font-hand text-xl leading-none text-forest/55">{config.meta.edition}</p>
      </header>

      {/* Main stage */}
      <div className="page-gutter welcome-stage relative z-10 mx-auto w-full max-w-[1180px] flex-1">
        <div className="welcome-flower relative shrink-0">
          {/* Orbit lines behind the flower */}
          <svg
            viewBox="0 0 420 420"
            className="pointer-events-none absolute top-[18%] left-1/2 -z-10 w-[138%] max-w-none -translate-x-1/2 -translate-y-[8%] opacity-70 sm:w-[125%]"
            aria-hidden="true"
          >
            <circle cx="210" cy="210" r="178" fill="none" stroke="#35483A" strokeOpacity="0.12" strokeWidth="1.4" />
            <circle cx="210" cy="210" r="143" fill="none" stroke="#839B78" strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="2 10" strokeLinecap="round" />
            <circle cx="210" cy="32" r="5" fill="#EBC54F" />
            <circle cx="48" cy="280" r="4" fill="#839B78" />
            <path d="M 352 64 l 7 7 M 359 64 l -7 7" stroke="#35483A" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 54 118 l 6 6 M 60 118 l -6 6" stroke="#35483A" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
          </svg>

          <DaisyFlower
            withStem
            animated
            petals={14}
            duration={config.animations.daisyBloomDuration * 1.08}
            stagger={config.animations.daisyStagger}
            delay={reduceMotion ? 0 : 0.08}
            className="relative z-10 drop-shadow-[0_24px_30px_rgba(53,72,58,0.12)]"
          />

          <BotanicalSprig
            animated={false}
            className="absolute -right-[16%] bottom-[4%] z-0 w-[28%] rotate-[18deg] opacity-80 sm:-right-[12%]"
            leafColor="#7F9A76"
          />
          <span
            className="absolute top-[16%] -left-[8%] hidden size-2.5 rounded-full bg-daisy sm:block"
            aria-hidden="true"
          />
        </div>

        <div className="welcome-copy relative z-10 max-w-[36rem]">
          <Reveal delay={reduceMotion ? 0 : 0.12} y={10} duration={0.5}>
            <p className="flex items-center justify-center gap-2.5 text-[0.64rem] font-semibold tracking-[0.28em] text-forest/60 uppercase lg:justify-start">
              <span className="h-px w-7 bg-forest/30" aria-hidden="true" />
              {welcome.eyebrow}
              <span className="h-px w-7 bg-forest/30 lg:hidden" aria-hidden="true" />
            </p>
          </Reveal>

          <AnimatedText
            as="h1"
            id="welcome-title"
            text={welcome.title}
            emphasis={welcome.emphasis}
            emphasisClassName="italic marker-highlight pr-[0.06em]"
            className="welcome-title mt-3 font-display leading-[0.88] font-medium tracking-[-0.035em] text-forest"
            delay={reduceMotion ? 0 : 0.14}
            stagger={0.06}
            duration={0.62}
            amount={0.05}
          />

          <Reveal delay={reduceMotion ? 0 : 0.3} y={12} duration={0.55}>
            <p className="welcome-subtitle mx-auto mt-4 max-w-[26rem] text-balance text-[0.98rem] leading-[1.68] text-ink-soft sm:text-[1.06rem] lg:mx-0 short-landscape:mx-0 short-landscape:mt-2 short-landscape:text-[0.9rem] short-landscape:leading-[1.55]">
              {welcome.subtitle}
            </p>
          </Reveal>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="welcome-cta mt-6 flex justify-center short-landscape:mt-3 short-landscape:justify-start lg:justify-start"
          >
            <button
              type="button"
              onClick={onStart}
              data-started={started ? 'true' : 'false'}
              className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-daisy py-2 pr-2.5 pl-7 text-[0.98rem] font-semibold text-forest shadow-[0_18px_30px_-14px_rgba(235,197,79,0.85),0_6px_14px_-8px_rgba(53,72,58,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F1D064] hover:shadow-[0_22px_34px_-14px_rgba(235,197,79,0.9),0_8px_18px_-8px_rgba(53,72,58,0.3)] active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <span>{welcome.cta}</span>
              <span
                className="flex size-10 items-center justify-center rounded-full bg-forest text-cream transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              >
                <ArrowDown className="size-[1.05rem]" strokeWidth={2} />
              </span>
            </button>
          </motion.div>

          <MusicCue
            player={player}
            title={audioTitle}
            note={welcome.musicNote}
            playingNote={welcome.musicPlayingNote}
            className="mt-5 sm:mt-6 short-landscape:mt-2"
          />
        </div>
      </div>

      {/* Handwritten footer note (fades out once the floating player takes over) */}
      <footer
        className={cn(
          'page-gutter relative z-10 pb-[max(1rem,env(safe-area-inset-bottom))] text-center transition-opacity duration-500',
          started && 'pointer-events-none opacity-0',
        )}
        aria-hidden={started ? 'true' : undefined}
      >
        <p className="welcome-handnote inline-block -rotate-1 font-hand text-[1.2rem] leading-none text-forest/55 sm:text-[1.35rem]">
          {welcome.handwrittenNote}
        </p>
      </footer>
    </section>
  );
}
