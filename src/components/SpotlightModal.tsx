import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import {
  CONTACT_EMAIL,
  PROJECTS,
  WALLPAPERS,
  type AppId,
  type AppearanceMode,
  type WallpaperId,
} from '../data/portfolio';

interface SpotlightAction {
  id: string;
  label: string;
  meta: string;
  run: () => void;
}

interface SpotlightModalProps {
  open: boolean;
  appearance: AppearanceMode;
  onClose: () => void;
  onOpenApp: (id: AppId) => void;
  onOpenProject: (projectId: string) => void;
  onToggleAppearance: (next: AppearanceMode) => void;
  onSelectWallpaper: (wp: WallpaperId) => void;
  onCopyEmail: () => void;
}

export function SpotlightModal({
  open,
  appearance,
  onClose,
  onOpenApp,
  onOpenProject,
  onToggleAppearance,
  onSelectWallpaper,
  onCopyEmail,
}: SpotlightModalProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<SpotlightAction[]>(
    () => [
      {
        id: 'app-finder',
        label: 'Finder — Projects',
        meta: 'Application',
        run: () => onOpenApp('finder'),
      },
      {
        id: 'app-photos',
        label: 'Photos — Portrait',
        meta: 'Application',
        run: () => onOpenApp('photos'),
      },
      {
        id: 'app-about',
        label: 'Notes — About Me & Skills',
        meta: 'Application',
        run: () => onOpenApp('about'),
      },
      {
        id: 'app-terminal',
        label: 'Terminal — Interactive Shell',
        meta: 'Application',
        run: () => onOpenApp('terminal'),
      },
      {
        id: 'app-resume',
        label: 'Preview — Resume.pdf',
        meta: 'Application',
        run: () => onOpenApp('resume'),
      },
      {
        id: 'app-mail',
        label: 'Mail — Contact Anthony',
        meta: 'Application',
        run: () => onOpenApp('mail'),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: `${p.title} (${p.year})`,
        meta: p.category,
        run: () => onOpenProject(p.id),
      })),
      ...WALLPAPERS.map((wp) => ({
        id: `wp-${wp.id}`,
        label: `Wallpaper: ${wp.label}`,
        meta: 'Appearance',
        run: () => onSelectWallpaper(wp.id),
      })),
      {
        id: 'toggle-mode',
        label: `Switch to ${appearance === 'dark' ? 'Light' : 'Dark'} Mode`,
        meta: 'Appearance',
        run: () => onToggleAppearance(appearance === 'dark' ? 'light' : 'dark'),
      },
      {
        id: 'copy-email',
        label: `Copy Email (${CONTACT_EMAIL})`,
        meta: 'Action',
        run: onCopyEmail,
      },
    ],
    [
      appearance,
      onCopyEmail,
      onOpenApp,
      onOpenProject,
      onSelectWallpaper,
      onToggleAppearance,
    ],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 9);
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="spotlight-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="spotlight-box">
        <div className="spotlight-input-row">
          <Search size={20} style={{ color: 'var(--ink-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            className="spotlight-input"
            placeholder="Spotlight Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="spotlight-list">
          {filtered.length === 0 ? (
            <div style={{ padding: '18px 12px', textAlign: 'center', fontSize: 13, color: 'var(--ink-muted)' }}>
              No results found
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`spotlight-row ${idx === activeIdx ? 'active' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
              >
                <span>{item.label}</span>
                <span className="spotlight-meta">{item.meta}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
