import { useEffect, useState } from 'react';
import {
  BatteryCharging,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  Wifi,
} from 'lucide-react';
import {
  WALLPAPERS,
  type AppId,
  type AppearanceMode,
  type WallpaperId,
} from '../data/portfolio';

interface MenuBarProps {
  activeAppLabel: string;
  appearance: AppearanceMode;
  wallpaper: WallpaperId;
  onToggleAppearance: (next: AppearanceMode) => void;
  onSelectWallpaper: (wp: WallpaperId) => void;
  onOpenSpotlight: () => void;
  onOpenApp: (id: AppId) => void;
  onOpenAll: () => void;
  onResetLayout: () => void;
  onLockScreen: () => void;
}

function formatMacClock(date: Date): string {
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  const month = date.toLocaleDateString('en-US', { month: 'short' });
  const day = date.getDate();
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${weekday} ${month} ${day}  ${time}`;
}

function formatShortClock(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function MenuBar({
  activeAppLabel,
  appearance,
  wallpaper,
  onToggleAppearance,
  onSelectWallpaper,
  onOpenSpotlight,
  onOpenApp,
  onOpenAll,
  onResetLayout,
  onLockScreen,
}: MenuBarProps) {
  const [clock, setClock] = useState(() => formatMacClock(new Date()));
  const [shortClock, setShortClock] = useState(() => formatShortClock(new Date()));
  const [openMenu, setOpenMenu] = useState<'apple' | 'control' | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = new Date();
      setClock(formatMacClock(now));
      setShortClock(formatShortClock(now));
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const close = () => setOpenMenu(null);
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [openMenu]);

  return (
    <>
      <header className="mac-menubar" onPointerDown={(e) => e.stopPropagation()}>
        <div className="menubar-left">
          <button
            type="button"
            className={`menubar-item menubar-brand ${openMenu === 'apple' ? 'active' : ''}`}
            onClick={() => setOpenMenu((m) => (m === 'apple' ? null : 'apple'))}
            aria-label="Portfolio menu"
          >
            <img
              src="/logo-transparent.png"
              alt="Anthony Celeres"
              className="menubar-logo"
            />
          </button>
          <span className="menubar-item menubar-app-name desktop-only">{activeAppLabel}</span>
          <button type="button" className="menubar-item desktop-only" onClick={() => onOpenApp('finder')}>
            File
          </button>
          <button type="button" className="menubar-item desktop-only" onClick={() => setOpenMenu('control')}>
            View
          </button>
          <button type="button" className="menubar-item desktop-only" onClick={onResetLayout}>
            Window
          </button>
          <span className="menubar-clock mobile-only">{shortClock}</span>
        </div>

        <div className="menubar-right">
          <button
            type="button"
            className="menubar-item"
            onClick={onOpenSpotlight}
            aria-label="Open Spotlight Search"
          >
            <Search size={15} strokeWidth={2.15} />
          </button>
          <button
            type="button"
            className={`menubar-item ${openMenu === 'control' ? 'active' : ''}`}
            onClick={() => setOpenMenu((m) => (m === 'control' ? null : 'control'))}
            aria-label="Open Control Center"
          >
            <SlidersHorizontal size={15} strokeWidth={2.15} />
          </button>
          <span className="menubar-item" aria-hidden="true">
            <Wifi size={16} strokeWidth={2.15} />
          </span>
          <span className="menubar-item" aria-hidden="true">
            <BatteryCharging size={17} strokeWidth={2.15} />
          </span>
          <span className="menubar-clock desktop-only">{clock}</span>
        </div>
      </header>

      {openMenu === 'apple' && (
        <div
          className="menu-dropdown menu-dropdown-left"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="menu-action"
            onClick={() => {
              onOpenApp('about');
              setOpenMenu(null);
            }}
          >
            About This Portfolio
          </button>
          <div className="menu-sep" />
          <button
            type="button"
            className="menu-action"
            onClick={() => {
              onOpenAll();
              setOpenMenu(null);
            }}
          >
            Open All Windows
          </button>
          <button
            type="button"
            className="menu-action"
            onClick={() => {
              onResetLayout();
              setOpenMenu(null);
            }}
          >
            Reset Desktop Layout
          </button>
          <div className="menu-sep" />
          <button
            type="button"
            className="menu-action"
            onClick={() => {
              onOpenApp('resume');
              setOpenMenu(null);
            }}
          >
            View Resume.pdf
          </button>
          <button
            type="button"
            className="menu-action"
            onClick={() => {
              onOpenApp('mail');
              setOpenMenu(null);
            }}
          >
            Contact Anthony…
          </button>
          <div className="menu-sep" />
          <button
            type="button"
            className="menu-action"
            onClick={() => {
              onLockScreen();
              setOpenMenu(null);
            }}
          >
            <span>Lock Screen</span>
            <span style={{ opacity: 0.65, fontSize: 12 }}>⌃⌘Q</span>
          </button>
        </div>
      )}

      {openMenu === 'control' && (
        <div
          className="menu-dropdown menu-dropdown-right"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className="cc-section">
            <div className="cc-label">Appearance</div>
            <div className="cc-appearance-row">
              <button
                type="button"
                className={`cc-pill ${appearance === 'light' ? 'active' : ''}`}
                onClick={() => onToggleAppearance('light')}
              >
                <Sun size={13} />
                <span>Light</span>
              </button>
              <button
                type="button"
                className={`cc-pill ${appearance === 'dark' ? 'active' : ''}`}
                onClick={() => onToggleAppearance('dark')}
              >
                <Moon size={13} />
                <span>Dark</span>
              </button>
            </div>
          </div>

          <div className="cc-section">
            <div className="cc-label">Wallpaper</div>
            <div className="wallpaper-grid">
              {WALLPAPERS.map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  className={`wallpaper-swatch ${wallpaper === wp.id ? 'active' : ''}`}
                  onClick={() => onSelectWallpaper(wp.id)}
                >
                  <span className="wallpaper-preview" style={{ background: wp.swatch }} />
                  <span className="wallpaper-name">{wp.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="mac-btn-secondary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => {
              onResetLayout();
              setOpenMenu(null);
            }}
          >
            Reset Window Layout
          </button>
        </div>
      )}
    </>
  );
}
