import { Pause, Play } from 'lucide-react';
import type { AudioPlayerController } from '../../hooks/useAudioPlayer';
import { cn } from '../../utils/cn';

interface MusicCueProps {
  player: AudioPlayerController;
  title: string;
  note: string;
  playingNote: string;
  className?: string;
}

/**
 * Opening invitation to the dedicated song: a handwritten note, a drawn arrow
 * and one clear play/pause control for the configured song.
 */
export function MusicCue({ player, title, note, playingNote, className }: MusicCueProps) {
  if (player.status !== 'ready') return null;

  const { isPlaying, togglePlay } = player;
  const actionLabel = isPlaying
    ? `Pausar canción dedicada: ${title}`
    : `Reproducir canción dedicada: ${title}`;

  return (
    <div
      className={cn(
        'flex items-center justify-center gap-2 sm:gap-2.5 lg:justify-start',
        className,
      )}
      data-music-cue
    >
      <p className="max-w-[8.8rem] text-right font-hand text-[1.2rem] leading-[1.02] text-forest/70 sm:max-w-[11rem] sm:text-[1.42rem] short-landscape:max-w-[8.5rem] short-landscape:text-[1.1rem]">
        {isPlaying ? playingNote : note}
      </p>

      <svg
        viewBox="0 0 48 34"
        data-music-arrow
        className="h-6 w-8 shrink-0 text-forest/65 sm:h-8 sm:w-10 short-landscape:h-5 short-landscape:w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 7 C16 25 30 25 43 17"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="1 6"
        />
        <path
          d="M43 17 L33 15 M43 17 L38 26"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={actionLabel}
        title={actionLabel}
        className={cn(
          'relative flex size-12 shrink-0 items-center justify-center rounded-full shadow-[0_12px_22px_-12px_rgba(53,72,58,0.7)] transition-all duration-300 hover:scale-[1.04] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:size-[3.25rem] short-landscape:size-11',
          isPlaying
            ? 'bg-daisy text-forest ring-2 ring-forest/15'
            : 'bg-forest text-cream hover:bg-forest/90',
        )}
      >
        {isPlaying ? (
          <Pause className="size-[1.2rem]" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        ) : (
          <Play className="ml-0.5 size-[1.25rem]" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        )}
        {isPlaying ? (
          <span
            className="music-cue-ring pointer-events-none absolute inset-0 rounded-full border border-daisy"
            aria-hidden="true"
          />
        ) : null}
      </button>
    </div>
  );
}
