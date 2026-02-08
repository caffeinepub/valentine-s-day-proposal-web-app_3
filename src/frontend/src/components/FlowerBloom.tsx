import { useEffect, useState } from 'react';

interface FlowerBloomProps {
  delay?: number;
}

export function FlowerBloom({ delay = 0 }: FlowerBloomProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!isVisible) return null;

  return (
    <div className="flower-bloom">
      🌸
    </div>
  );
}
