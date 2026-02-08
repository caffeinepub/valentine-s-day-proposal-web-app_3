import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function CornerDecorations() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <>
      <div className={`corner-decoration top-left ${prefersReducedMotion ? 'reduced-motion' : ''}`}>
        🌸
      </div>
      <div className={`corner-decoration top-right ${prefersReducedMotion ? 'reduced-motion' : ''}`}>
        🌹
      </div>
      <div className={`corner-decoration bottom-left ${prefersReducedMotion ? 'reduced-motion' : ''}`}>
        💐
      </div>
      <div className={`corner-decoration bottom-right ${prefersReducedMotion ? 'reduced-motion' : ''}`}>
        🌺
      </div>
    </>
  );
}
