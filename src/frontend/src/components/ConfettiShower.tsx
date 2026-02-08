import { useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function ConfettiShower() {
  const [confetti, setConfetti] = useState<Array<{
    id: number;
    left: string;
    delay: string;
    duration: string;
    emoji: string;
    rotation: number;
  }>>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const count = prefersReducedMotion ? 20 : 100;
    const emojis = ['💕', '💖', '💗', '💝', '💘', '❤️', '🌹', '🌸'];
    
    const newConfetti = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      duration: `${2 + Math.random() * 2}s`,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      rotation: Math.random() * 360,
    }));

    setConfetti(newConfetti);

    // Cleanup after animations complete
    const timer = setTimeout(() => {
      setConfetti([]);
    }, 5000);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <div className="confetti-container">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            '--rotation': `${piece.rotation}deg`,
          } as React.CSSProperties}
        >
          {piece.emoji}
        </div>
      ))}
    </div>
  );
}
