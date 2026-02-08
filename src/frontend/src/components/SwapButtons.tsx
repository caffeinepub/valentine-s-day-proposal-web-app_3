import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { useProximitySwap } from '../hooks/useProximitySwap';
import { ParticleBurst } from './ParticleBurst';

interface SwapButtonsProps {
  onSwap: () => void;
  onButtonClick: () => void;
  attempts: number;
}

export function SwapButtons({ onSwap, onButtonClick, attempts }: SwapButtonsProps) {
  const [isSwapped, setIsSwapped] = useState(false);
  const [lastSwapTime, setLastSwapTime] = useState(0);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const cooldownMs = Math.max(200 - attempts * 5, 100); // Dynamic difficulty: faster swaps
  const proximityBuffer = Math.max(30 + attempts * 2, 50); // Dynamic difficulty: larger trigger zone

  const handleSwap = () => {
    const now = Date.now();
    if (now - lastSwapTime < cooldownMs) return;

    setLastSwapTime(now);
    setIsSwapped((prev) => !prev);
    onSwap();

    // Emit particles from button position
    if (noButtonRef.current) {
      const rect = noButtonRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      setParticles((prev) => [...prev, { id: Date.now(), x, y }]);
    }
  };

  const handleNoButtonInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    handleSwap();
  };

  useProximitySwap(noButtonRef, handleSwap, proximityBuffer, true);

  const removeParticle = (id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  };

  const yesButton = (
    <Button
      onClick={onButtonClick}
      className="swap-button yes-button"
      size="lg"
    >
      Yes 💕
    </Button>
  );

  const noButton = (
    <Button
      ref={noButtonRef}
      onMouseEnter={handleSwap}
      onTouchStart={handleNoButtonInteraction}
      onClick={onButtonClick}
      className="swap-button no-button"
      variant="outline"
      size="lg"
    >
      No 🙈
    </Button>
  );

  return (
    <>
      <div className="button-container">
        {isSwapped ? (
          <>
            {noButton}
            {yesButton}
          </>
        ) : (
          <>
            {yesButton}
            {noButton}
          </>
        )}
      </div>

      {particles.map((particle) => (
        <ParticleBurst
          key={particle.id}
          x={particle.x}
          y={particle.y}
          onComplete={() => removeParticle(particle.id)}
        />
      ))}
    </>
  );
}
