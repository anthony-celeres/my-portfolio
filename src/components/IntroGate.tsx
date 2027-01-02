import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface IntroGateProps {
  open: boolean;
  onEnter: () => void;
  onStartAudio?: () => void;
}

export function IntroGate({ open, onEnter, onStartAudio }: IntroGateProps) {
  const [wiping, setWiping] = useState(false);

  if (!open) return null;

  const triggerEnter = () => {
    if (wiping) return;
    onStartAudio?.();
    setWiping(true);
    window.setTimeout(() => {
      onEnter();
      setWiping(false);
    }, 340);
  };

  return (
    <div
      className={`ac-gate ac-noise ${wiping ? 'is-wiping' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="AC Dev Welcome"
    >
      <div className="ac-gate__wipe" aria-hidden="true" />

      <div className="ac-gate__meta">
        <span>AC DEV · ANTHONY CELERES</span>
        <button
          type="button"
          className="ac-gate__skip"
          onClick={() => {
            onStartAudio?.();
            onEnter();
          }}
        >
          Skip intro
        </button>
      </div>

      <div className="ac-gate__center">
        <img
          src="/ac-logo.png"
          alt="AC logo"
          className="ac-gate__logo-img"
        />

        <p className="ac-gate__tag">
          systems built <span className="ac-red-txt">to scale.</span>
        </p>

        <span className="ac-gate__sig">best, Anthony Celeres</span>

        <div className="ac-gate__actions">
          <button
            type="button"
            className="ac-gate__btn ac-gate__btn--primary"
            onClick={triggerEnter}
          >
            explore my work <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <div className="ac-gate__meta">
        <span>Full-Stack Developer · Software Builder</span>
        <span>Based in the Philippines</span>
      </div>
    </div>
  );
}
