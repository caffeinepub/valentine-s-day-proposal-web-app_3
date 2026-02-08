import { useState, useEffect, useCallback, useRef } from 'react';
import { useRafThrottle } from './useRafThrottle';

export function useDebouncedPointerTilt() {
  const [tiltStyle, setTiltStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
  });

  const cardRef = useRef<HTMLDivElement>(null);
  const isCoarsePointer = useRef(false);

  useEffect(() => {
    // Detect coarse pointer (touch devices)
    const mediaQuery = window.matchMedia('(pointer: coarse)');
    isCoarsePointer.current = mediaQuery.matches;
  }, []);

  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (isCoarsePointer.current || !cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    const rotateY = (deltaX / rect.width) * 10; // Max 10deg
    const rotateX = -(deltaY / rect.height) * 10; // Max 10deg

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    });
  }, []);

  const throttledHandlePointerMove = useRafThrottle(handlePointerMove);

  useEffect(() => {
    if (isCoarsePointer.current) return;

    window.addEventListener('pointermove', throttledHandlePointerMove);
    return () => window.removeEventListener('pointermove', throttledHandlePointerMove);
  }, [throttledHandlePointerMove]);

  return { tiltStyle, cardRef };
}
