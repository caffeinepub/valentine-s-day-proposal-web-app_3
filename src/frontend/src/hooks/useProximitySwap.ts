import { useEffect, useRef, useCallback } from 'react';
import { useRafThrottle } from './useRafThrottle';

export function useProximitySwap(
  targetRef: React.RefObject<HTMLElement | null>,
  onProximityTrigger: () => void,
  bufferDistance: number = 30,
  enabled: boolean = true
) {
  const isCoarsePointer = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: coarse)');
    isCoarsePointer.current = mediaQuery.matches;
  }, []);

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!enabled || isCoarsePointer.current || !targetRef.current) return;

      const rect = targetRef.current.getBoundingClientRect();
      const distance = Math.min(
        Math.abs(e.clientX - rect.left),
        Math.abs(e.clientX - rect.right),
        Math.abs(e.clientY - rect.top),
        Math.abs(e.clientY - rect.bottom)
      );

      if (distance < bufferDistance) {
        onProximityTrigger();
      }
    },
    [enabled, targetRef, onProximityTrigger, bufferDistance]
  );

  const throttledHandlePointerMove = useRafThrottle(handlePointerMove);

  useEffect(() => {
    if (!enabled || isCoarsePointer.current) return;

    window.addEventListener('pointermove', throttledHandlePointerMove);
    return () => window.removeEventListener('pointermove', throttledHandlePointerMove);
  }, [enabled, throttledHandlePointerMove]);
}
