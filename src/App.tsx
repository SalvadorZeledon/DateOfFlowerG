import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { ArrowUp, Flower2 } from 'lucide-react';
import { invitationConfig } from './config/invitation.config';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useLockBodyScroll } from './hooks/useLockBodyScroll';
import { useMediaQuery } from './hooks/useMediaQuery';
import { FloatingPetals } from './components/botanical/FloatingPetals';
import { ScrollProgress } from './components/common/ScrollProgress';
import { MusicPlayer } from './components/invitation/MusicPlayer';
import { Welcome } from './sections/Welcome/Welcome';
import { Introduction } from './sections/Introduction/Introduction';
import { AboutMe } from './sections/AboutMe/AboutMe';
import { WhyMargarita } from './sections/WhyMargarita/WhyMargarita';
import { AdventureRoute } from './sections/AdventureRoute/AdventureRoute';
import { AdventureTicketSection } from './sections/AdventureTicket/AdventureTicketSection';
import { FinalInvitationSection } from './sections/FinalInvitation/FinalInvitationSection';

export default function App() {
  const config = invitationConfig;
  const reduceMotion = useReducedMotion();
  const [started, setStarted] = useState(false);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const isTabletUp = useMediaQuery('(min-width: 768px)');
  const musicPlayer = useAudioPlayer(
    config.features.music ? config.audio.src : '',
    config.audio.initialVolume,
  );

  /**
   * Only lock the page behind the welcome screen while that screen actually
   * fits in the viewport. On very short or landscape screens the visitor can
   * scroll through it immediately instead of being trapped.
   */
  const subscribeToWelcomeFit = useCallback((onStoreChange: () => void) => {
    const node = welcomeRef.current;
    window.addEventListener('resize', onStoreChange);
    window.addEventListener('orientationchange', onStoreChange);

    const observer = new ResizeObserver(onStoreChange);
    if (node) observer.observe(node);

    return () => {
      window.removeEventListener('resize', onStoreChange);
      window.removeEventListener('orientationchange', onStoreChange);
      observer.disconnect();
    };
  }, []);

  const getWelcomeFits = useCallback(() => {
    const node = welcomeRef.current;
    if (!node) return false;
    return node.scrollHeight <= window.innerHeight + 2;
  }, []);

  const welcomeFits = useSyncExternalStore(subscribeToWelcomeFit, getWelcomeFits, () => false);
  useLockBodyScroll(!started && welcomeFits);

  const scrollToInvitation = useCallback((behavior: ScrollBehavior) => {
    document.getElementById('hola')?.scrollIntoView({ behavior, block: 'start' });
  }, []);

  const handleStart = useCallback(() => {
    if (started) {
      scrollToInvitation(reduceMotion ? 'auto' : 'smooth');
      return;
    }
    setStarted(true);
  }, [reduceMotion, scrollToInvitation, started]);

  // Once the welcome veil lifts, glide to the first chapter.
  useEffect(() => {
    if (!started) return;
    const frame = window.requestAnimationFrame(() => {
      scrollToInvitation(reduceMotion ? 'auto' : 'smooth');
    });
    return () => window.cancelAnimationFrame(frame);
  }, [started, reduceMotion, scrollToInvitation]);

  // Keep the document title and description in sync with the central config.
  useEffect(() => {
    document.title = config.meta.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = config.meta.description;
  }, [config.meta.description, config.meta.title]);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const ambientPetals = isTabletUp
    ? config.animations.petals.ambientDesktop
    : config.animations.petals.ambientMobile;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-cream">
        <a
          href="#hola"
          className="skip-link"
          onClick={(event) => {
            event.preventDefault();
            handleStart();
          }}
        >
          Saltar a la invitación
        </a>

        {config.features.scrollProgress ? <ScrollProgress /> : null}

        <div ref={welcomeRef}>
          <Welcome
            started={started}
            onStart={handleStart}
            player={musicPlayer}
            audioTitle={config.audio.title}
          />
        </div>

        <main id="contenido">
          <Introduction />
          <AboutMe />
          <WhyMargarita />
          <AdventureRoute />
          <AdventureTicketSection />
          <FinalInvitationSection />
        </main>

        <footer className="page-gutter site-footer relative overflow-hidden bg-[#1e2e23] pt-10 pb-[calc(7.5rem+env(safe-area-inset-bottom,0px))] text-cream lg:pt-12 lg:pr-[22rem] lg:pb-14 xl:pr-[25rem]">
          <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-soft-light" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="flex items-center gap-2.5 font-display text-[1.35rem] leading-none text-cream/90 italic">
                <Flower2 className="size-4 text-daisy" strokeWidth={1.8} aria-hidden="true" />
                {config.meta.brand}
              </p>
              <p className="mt-3 max-w-md text-[0.82rem] leading-relaxed text-cream/55">{config.footer.note}</p>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.2em] text-cream/75 uppercase transition-colors duration-300 hover:border-cream/45 hover:bg-cream/10 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-daisy"
            >
              <ArrowUp className="size-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Volver al inicio</span>
            </button>
          </div>
        </footer>

        {config.features.floatingPetals && started ? (
          <FloatingPetals count={ambientPetals} variant="ambient" />
        ) : null}

        {config.features.music && started ? (
          <MusicPlayer player={musicPlayer} title={config.audio.title} />
        ) : null}
      </div>
    </MotionConfig>
  );
}
