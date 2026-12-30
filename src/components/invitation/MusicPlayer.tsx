import type { CSSProperties } from 'react';
import { Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react';
import type { AudioPlayerController } from '../../hooks/useAudioPlayer';
import { cn } from '../../utils/cn';

interface MusicPlayerProps {
  player: AudioPlayerController;
  title: string;
}

type SliderStyle = CSSProperties & { '--volume': string };

/**
 * Minimal floating player shown once the experience has started. It shares the
 * same audio controller as the welcome cue, so a song started at the opening
 * keeps playing seamlessly. If audio is unavailable it renders nothing.
 */
export function MusicPlayer({ player, title }: MusicPlayerProps) {
  const { status, isPlaying, isMuted, volume, togglePlay, toggleMute, setVolume } = player;

  if (status !== 'ready') return null;

  const silent = isMuted || volume === 0;
  const VolumeIcon = silent ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const sliderValue = silent ? 0 : Math.round(volume * 100);
  const sliderStyle: SliderStyle = { '--volume': `${sliderValue}%` };

  return (
    <aside
      className="music-player fixed z-50"
      aria-label="Reproductor de música"
    >
      <div className="flex items-center gap-0.5 rounded-full border border-forest/12 bg-cream/92 p-1.5 text-forest shadow-[0_18px_36px_-18px_rgba(53,72,58,0.55)] ring-1 ring-white/50 backdrop-blur-md sm:gap-1">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
          title={isPlaying ? 'Pausar música' : 'Reproducir música'}
          className={cn(
            'flex size-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 hover:scale-[1.04] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest',
            isPlaying ? 'bg-daisy text-forest' : 'bg-forest text-cream hover:bg-forest/90',
          )}
        >
          {isPlaying ? (
            <Pause className="size-[1.1rem]" fill="currentColor" strokeWidth={0} aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 size-[1.1rem]" fill="currentColor" strokeWidth={0} aria-hidden="true" />
          )}
        </button>

        <div className="hidden min-w-0 pr-1.5 sm:block short-landscape:hidden">
          <p className="text-[0.54rem] font-semibold tracking-[0.22em] text-forest/50 uppercase">
            {isPlaying ? 'Sonando' : 'Música'}
          </p>
          <p className="max-w-[7.5rem] truncate font-hand text-[1.2rem] leading-[1.05] text-forest/85" title={title}>
            {title}
          </p>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Activar sonido' : 'Silenciar música'}
          aria-pressed={isMuted}
          title={isMuted ? 'Activar sonido' : 'Silenciar música'}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-forest/75 transition-colors duration-300 hover:bg-forest/8 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <VolumeIcon className="size-[1.15rem]" strokeWidth={1.8} aria-hidden="true" />
        </button>

        <label className="flex min-h-11 items-center pr-1.5 pl-0.5 sm:pr-2.5">
          <span className="sr-only">Volumen de la música</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={sliderValue}
            onChange={(event) => setVolume(Number(event.target.value) / 100)}
            aria-valuetext={`${sliderValue}%`}
            className="music-volume h-11 w-12 cursor-pointer sm:w-20"
            style={sliderStyle}
          />
        </label>
      </div>
    </aside>
  );
}
