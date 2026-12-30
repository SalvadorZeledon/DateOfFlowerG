import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

export type AudioStatus = 'ready' | 'unavailable';

function clampVolume(value: number): number {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0.5));
}

export interface AudioPlayerController {
  status: AudioStatus;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  togglePlay: () => void;
  toggleMute: () => void;
  setVolume: (value: number) => void;
}

/**
 * Small wrapper around a locally hosted <audio> element. Audio is never
 * autoplayed: playback only starts from an explicit user action. If the file
 * is missing or cannot be decoded, status becomes "unavailable" and the UI
 * simply hides the player.
 */
export function useAudioPlayer(src: string, initialVolume: number): AudioPlayerController {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(() => clampVolume(initialVolume));
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const status = !src || failedSource === src ? 'unavailable' : 'ready';

  useEffect(() => {
    if (!src) return;

    const audio = new Audio();
    // Show the play button even when a mobile browser defers preloading.
    audio.preload = 'metadata';
    audio.volume = clampVolume(initialVolume);
    audio.src = assetUrl(src);
    audioRef.current = audio;

    const handleError = () => {
      setFailedSource(src);
      setIsPlaying(false);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleVolumeChange = () => setIsMuted(audio.muted);

    audio.addEventListener('error', handleError);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handlePause);
    audio.addEventListener('volumechange', handleVolumeChange);

    audio.load();

    return () => {
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handlePause);
      audio.removeEventListener('volumechange', handleVolumeChange);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      if (audioRef.current === audio) audioRef.current = null;
    };
  }, [src, initialVolume]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || status !== 'ready') return;

    if (audio.paused) {
      void audio.play().catch((error: unknown) => {
        if (audioRef.current !== audio || !audio.paused) return;
        if (error instanceof DOMException && error.name === 'NotSupportedError') {
          setFailedSource(src);
        }
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && audio.volume === 0) {
      audio.volume = 0.35;
      setVolumeState(0.35);
    }
  };

  const setVolume = (value: number) => {
    const nextVolume = clampVolume(value);
    setVolumeState(nextVolume);

    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = nextVolume;
    if (nextVolume > 0 && audio.muted) {
      audio.muted = false;
      setIsMuted(false);
    }
  };

  return {
    status,
    isPlaying,
    isMuted,
    volume,
    togglePlay,
    toggleMute,
    setVolume,
  };
}
