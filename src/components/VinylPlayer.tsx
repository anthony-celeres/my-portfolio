import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Pause, Play } from 'lucide-react';

interface VinylPlayerProps {
  playing: boolean;
  onTogglePlay: () => void;
}

const DEFAULT_DURATION = 187; // 3:07

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function VinylPlayer({ playing, onTogglePlay }: VinylPlayerProps) {
  const [tucked, setTucked] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [missingFile, setMissingFile] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.play().catch(() => {
        // Autoplay or missing audio file prevented playback
      });
    } else {
      audio.pause();
    }
  }, [playing]);

  const effectiveDuration = duration > 0 ? duration : DEFAULT_DURATION;
  const progress = Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100));
  const isSpinning = playing && !missingFile;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || missingFile || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const next = ratio * duration;
    audio.currentTime = next;
    setCurrentTime(next);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/moonlight.mp3"
        loop
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          setMissingFile(false);
        }}
        onCanPlay={() => {
          setMissingFile(false);
          if (playing && audioRef.current?.paused) {
            audioRef.current.play().catch(() => {});
          }
        }}
        onError={() => setMissingFile(true)}
      />

      <div
        className={`ac-player ${tucked ? 'is-tucked' : ''}`}
        role="region"
        aria-label="Kali Uchis - Moonlight audio player"
      >
        <div className="ac-vinyl-deck">
          <div className={`ac-vinyl ${isSpinning ? 'is-spinning' : ''}`}>
            <div className="ac-vinyl__label">
              <span>AC</span>
              <div className="ac-vinyl__hole" aria-hidden="true" />
            </div>
          </div>

          <div
            className={`ac-vinyl-arm ${isSpinning ? 'is-playing' : ''}`}
            aria-hidden="true"
          >
            <div className="ac-vinyl-arm__pivot" />
            <div className="ac-vinyl-arm__rod" />
            <div className="ac-vinyl-arm__head" />
          </div>
        </div>

        <div className="ac-player__info">
          <div className="ac-player__status">
            <div className={`ac-eq ${isSpinning ? 'is-on' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <span>
              {missingFile ? 'ADD AUDIO FILE' : playing ? 'NOW PLAYING' : 'SOUNDTRACK'}
            </span>
          </div>

          <div className="ac-player__title">Kali Uchis — Moonlight</div>

          {missingFile ? (
            <div className="ac-player__time">Place public/moonlight.mp3</div>
          ) : (
            <>
              <div
                className="ac-player__seek"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={Math.round(effectiveDuration)}
                aria-valuenow={Math.round(currentTime)}
                aria-label="Seek track position"
                onClick={handleSeek}
              >
                <div className="ac-player__seek-fill" style={{ width: `${progress}%` }} />
              </div>
              <div className="ac-player__time">
                {formatTime(currentTime)} / {formatTime(effectiveDuration)}
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          className="ac-player__play"
          aria-label={playing ? 'Pause Moonlight' : 'Play Moonlight'}
          onClick={onTogglePlay}
        >
          {playing ? (
            <Pause size={16} fill="currentColor" strokeWidth={0} />
          ) : (
            <Play size={16} fill="currentColor" strokeWidth={0} style={{ marginLeft: 2 }} />
          )}
        </button>

        <button
          type="button"
          className="ac-player__tuck"
          aria-label="Tuck audio player"
          onClick={() => setTucked(true)}
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      <button
        type="button"
        className={`ac-player-dock ${tucked ? 'is-visible' : ''}`}
        aria-label="Expand audio player"
        onClick={() => setTucked(false)}
      >
        <div className="ac-player-dock__ring" aria-hidden="true" />
        <div className={`ac-vinyl ac-vinyl--dock ${isSpinning ? 'is-spinning' : ''}`}>
          <div className="ac-vinyl__label">
            <span>AC</span>
            <div className="ac-vinyl__hole" aria-hidden="true" />
          </div>
        </div>
      </button>
    </>
  );
}
