import { useEffect } from 'react';

/** Prevents the page from scrolling behind the immersive welcome screen. */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousOverscroll = root.style.overscrollBehavior;

    root.style.overflow = 'hidden';
    root.style.overscrollBehavior = 'none';

    return () => {
      root.style.overflow = previousOverflow;
      root.style.overscrollBehavior = previousOverscroll;
    };
  }, [locked]);
}
