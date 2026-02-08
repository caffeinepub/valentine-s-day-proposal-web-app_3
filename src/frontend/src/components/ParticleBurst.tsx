import { useEffect, useState } from 'react';

interface ParticleBurstProps {
  x: number;
  y: number;
  onComplete: () => void;
}

export function ParticleBurst({ x, y, onComplete }: ParticleBurstProps) {
  const [particles] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      angle: (i * 360) / 8,
      distance: 50 + Math.random() * 30,
      rotation: Math.random() * 360,
    }))
  );

  useEffect(() => {
    const timer = setTimeout(onComplete, 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="particle-burst-container">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${x}px`,
            top: `${y}px`,
            '--angle': `${particle.angle}deg`,
            '--distance': `${particle.distance}px`,
            '--rotation': `${particle.rotation}deg`,
          } as React.CSSProperties}
        >
          {Math.random() > 0.5 ? '💕' : '✨'}
        </div>
      ))}
    </div>
  );
}
