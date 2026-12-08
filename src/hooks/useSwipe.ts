import { useRef } from 'react';

/** Touch handlers that call `onSwipe(+1)` for a left swipe and `onSwipe(-1)` for a right swipe. */
export function useSwipe(onSwipe: (delta: 1 | -1) => void, threshold = 40) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current.x;
      const dy = e.changedTouches[0].clientY - start.current.y;
      start.current = null;
      // Ignore mostly-vertical gestures so page scrolling never flips slides.
      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) * 1.5) {
        e.stopPropagation();
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
  };
}
