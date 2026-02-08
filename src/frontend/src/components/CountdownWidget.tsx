import { useState, useEffect } from 'react';
import { getValentineCountdown } from '../utils/valentinesCountdown';

export function CountdownWidget() {
  const [countdown, setCountdown] = useState(getValentineCountdown());

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getValentineCountdown());
    }, 1000 * 60 * 60); // Update every hour

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="countdown-widget">
      <p className="countdown-text">
        {countdown.days === 0
          ? "It's Valentine's Day! 💖"
          : `${countdown.days} ${countdown.days === 1 ? 'day' : 'days'} until Valentine's Day 💝`}
      </p>
    </div>
  );
}
