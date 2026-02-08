import { useEffect, useState } from 'react';
import { FlowerBloom } from './FlowerBloom';
import { ConfettiShower } from './ConfettiShower';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SuccessOverlayProps {
  message: string;
  onClose?: () => void;
}

export function SuccessOverlay({ message }: SuccessOverlayProps) {
  const [showMessage, setShowMessage] = useState(false);
  const [bloomTimes, setBloomTimes] = useState<number[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Timed animation sequence
    const messageTimer = setTimeout(() => setShowMessage(true), 500);
    
    if (!prefersReducedMotion) {
      setBloomTimes([0, 400, 800]);
    } else {
      setBloomTimes([0]);
    }

    return () => clearTimeout(messageTimer);
  }, [prefersReducedMotion]);

  return (
    <div className="success-overlay">
      <div className="success-background" />
      
      {bloomTimes.map((delay, index) => (
        <FlowerBloom key={index} delay={delay} />
      ))}

      {showMessage && (
        <div className="success-message-container">
          <h2 className="success-message">{message}</h2>
        </div>
      )}

      <ConfettiShower />
    </div>
  );
}
