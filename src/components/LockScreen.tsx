import { useCallback, useEffect, useState } from 'react';
import { BatteryCharging, Fingerprint, Wifi } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface LockScreenProps {
  onUnlock: () => void;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  });
}

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [now, setNow] = useState(() => new Date());
  const [unlocking, setUnlocking] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const triggerUnlock = useCallback(() => {
    if (unlocking) return;
    setUnlocking(true);
    window.setTimeout(() => {
      onUnlock();
    }, 420);
  }, [onUnlock, unlocking]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerUnlock();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerUnlock]);

  return (
    <div
      className={`mac-lockscreen ${unlocking ? 'lockscreen-unlocking' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Lock Screen"
    >
      <div className="lockscreen-vignette" aria-hidden="true" />

      {/* Minimal top-right status icons */}
      <div className="lockscreen-status" aria-hidden="true">
        <Wifi size={16} />
        <BatteryCharging size={18} />
      </div>

      {/* Upper-center monumental macOS clock */}
      <div className="lockscreen-clock-group">
        <div className="lockscreen-date">{formatDate(now)}</div>
        <div className="lockscreen-time">{formatTime(now)}</div>
      </div>

      {/* Lower-center user login block */}
      <div className="lockscreen-user-block">
        <button
          type="button"
          className="lockscreen-avatar-btn"
          onClick={triggerUnlock}
          aria-label={`Unlock ${PROFILE.name}'s portfolio`}
        >
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            className="lockscreen-avatar"
          />
        </button>

        <div className="lockscreen-name">{PROFILE.name}</div>
        <div className="lockscreen-role">{PROFILE.role}</div>

        <button
          type="button"
          className="lockscreen-unlock-btn"
          onClick={triggerUnlock}
        >
          <Fingerprint size={15} />
          <span>Click to Unlock</span>
        </button>

        <div className="lockscreen-hint">Press Enter or tap to enter</div>
      </div>

      <div className="lockscreen-home-bar" aria-hidden="true" />
    </div>
  );
}
