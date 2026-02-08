// ═══════════════════════════════════════════════════════════════
// CONFIGURATION - Edit the names here
// ═══════════════════════════════════════════════════════════════
const DEFAULT_PARTNER_NAME = "AAFRIN";
const DEFAULT_PROPOSER_NAME = "IRFAN";

import { useState, useEffect } from 'react';
import { usePartnerName } from './hooks/usePartnerName';
import { useSessionAttempts } from './hooks/useSessionAttempts';
import { useLocalStorageNumber } from './hooks/useLocalStorageNumber';
import { useSoundEffects } from './hooks/useSoundEffects';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { FloatingHearts } from './components/FloatingHearts';
import { CornerDecorations } from './components/CornerDecorations';
import { SwapButtons } from './components/SwapButtons';
import { SuccessOverlay } from './components/SuccessOverlay';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { CountdownWidget } from './components/CountdownWidget';
import { SoundToggle } from './components/SoundToggle';
import { getAttemptMessage } from './utils/attemptMessages';
import { getRandomSuccessMessage } from './utils/successMessages';
import { Share2 } from 'lucide-react';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

function App() {
  const { partnerName, shareUrl } = usePartnerName(DEFAULT_PARTNER_NAME);
  const { attempts: sessionAttempts, increment: incrementSession } = useSessionAttempts();
  const [totalAttempts, setTotalAttempts] = useLocalStorageNumber('valentine-total-attempts', 0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const { soundEnabled, toggleSound, playSwapSound, playSuccessSound } = useSoundEffects();
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleSwap = () => {
    incrementSession();
    setTotalAttempts(totalAttempts + 1);
    if (soundEnabled) {
      playSwapSound();
    }
  };

  const handleButtonClick = () => {
    const message = getRandomSuccessMessage(partnerName, DEFAULT_PROPOSER_NAME);
    setSuccessMessage(message);
    setShowSuccess(true);
    if (soundEnabled) {
      playSuccessSound();
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Valentine\'s Day Proposal',
        text: `Will you be my Valentine?`,
        url: shareUrl,
      }).catch(() => {
        // Fallback to clipboard
        navigator.clipboard.writeText(shareUrl);
        toast.success('Link copied to clipboard!');
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success('Link copied to clipboard!');
    }
  };

  const attemptMessage = getAttemptMessage(sessionAttempts, partnerName);

  return (
    <div className="app-container">
      <FloatingHearts />
      
      <div className="controls-overlay">
        <ThemeSwitcher />
        <SoundToggle enabled={soundEnabled} onToggle={toggleSound} />
        <Button
          variant="ghost"
          size="icon"
          onClick={handleShare}
          className="share-button"
          title="Share this proposal"
        >
          <Share2 className="h-5 w-5" />
        </Button>
      </div>

      <main className="main-content">
        <div className="card-wrapper">
          <CornerDecorations />
          <div className="proposal-card">
            <div className="card-content-inner">
              <h1 className="headline">
                Will you be my Valentine,
              </h1>
              <div className="partner-name-wrapper">
                <span className="partner-name">{partnerName}</span>
                <span className="heart-emoji">💖</span>
              </div>

              <SwapButtons
                onSwap={handleSwap}
                onButtonClick={handleButtonClick}
                attempts={sessionAttempts}
              />

              {attemptMessage && (
                <p className="attempt-message">{attemptMessage}</p>
              )}

              {totalAttempts > 0 && (
                <p className="total-attempts">
                  Total attempts across all sessions: {totalAttempts}
                </p>
              )}

              <p className="proposer-signature">
                With love, {DEFAULT_PROPOSER_NAME} 💝
              </p>
            </div>
          </div>
        </div>

        <CountdownWidget />
      </main>

      <footer className="app-footer">
        <p>
          © 2026. Built with <span className="love-icon">❤️</span> using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="caffeine-link"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {showSuccess && (
        <SuccessOverlay
          message={successMessage}
          onClose={() => setShowSuccess(false)}
        />
      )}

      <Toaster />
    </div>
  );
}

export default App;
