import { useCallback, useRef } from 'react';

export function useRafThrottle<T extends (...args: any[]) => void>(callback: T): T {
  const rafId = useRef<number | null>(null);

  const throttledCallback = useCallback(
    (...args: Parameters<T>) => {
      if (rafId.current !== null) return;

      rafId.current = requestAnimationFrame(() => {
        callback(...args);
        rafId.current = null;
      });
    },
    [callback]
  ) as T;

  return throttledCallback;
}
