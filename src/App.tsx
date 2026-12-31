import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  FolderOpen,
  Layers,
  Lock,
  Mail,
  NotebookPen,
  Palette,
  Search,
  ShoppingBag,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  PROFILE,
  PROJECTS,
  WALLPAPERS,
  type AppId,
  type AppearanceMode,
  type WallpaperId,
} from './data/portfolio';
import { MenuBar } from './components/MenuBar';
import { MacWindow } from './components/MacWindow';
import { CursorBubbles } from './components/CursorBubbles';
import { Dock } from './components/Dock';
import { LiveWallpaperCanvas } from './components/LiveWallpaperCanvas';
import { LockScreen } from './components/LockScreen';
import { SpotlightModal } from './components/SpotlightModal';
import { PhotosFlowerIcon } from './components/PhotosFlowerIcon';
import { FinderApp } from './components/apps/FinderApp';
import { PhotosApp } from './components/apps/PhotosApp';
import { AboutApp } from './components/apps/AboutApp';
import { TerminalApp } from './components/apps/TerminalApp';
import { ResumeApp } from './components/apps/ResumeApp';
import { MailApp } from './components/apps/MailApp';

interface WindowState {
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

const APP_TITLES: Record<AppId, string> = {
  finder: 'Finder — Projects',
  photos: 'Photos — Featured Portrait',
  about: 'Notes — About Me',
  terminal: 'Terminal — zsh',
  resume: 'Preview — Resume.pdf',
  mail: 'Mail — New Message',
};

const APP_SHORT_LABELS: Record<AppId, string> = {
  finder: 'Finder',
  photos: 'Photos',
  about: 'Notes',
  terminal: 'Terminal',
  resume: 'Preview',
  mail: 'Mail',
};

const MOBILE_APP_TITLES: Record<AppId, string> = {
  finder: 'Projects',
  photos: 'Photos',
  about: 'About',
  terminal: 'Terminal',
  resume: 'Resume',
  mail: 'Mail',
};

function createInitialWindows(): Record<AppId, WindowState> {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const isMobile = vw <= 820;

  // Keep windows cleanly inside the space between the left Photos widget (266px)
  // and the right-edge project app icons (118px)
  const leftSafe = 290;
  const rightSafe = 126;
  const availableW = Math.max(420, vw - leftSafe - rightSafe);
  const availableH = Math.max(320, vh - 28 - 96);

  const fit = (prefW: number, prefH: number, offsetX = 0, offsetY = 0) => {
    const width = Math.min(prefW, availableW);
    const height = Math.min(prefH, availableH);
    const baseX = leftSafe + Math.max(0, (availableW - width) / 2);
    const baseY = 44 + Math.max(0, (availableH - height) / 2);
    const x = Math.round(Math.max(leftSafe, Math.min(vw - rightSafe - width, baseX + offsetX)));
    const y = Math.round(Math.max(40, Math.min(vh - 96 - height, baseY + offsetY)));
    return { x, y, width, height };
  };

  return {
    finder: {
      open: false,
      minimized: false,
      maximized: false,
      zIndex: 18,
      ...fit(820, 520, -24, -12),
    },
    photos: {
      open: false,
      minimized: false,
      maximized: false,
      zIndex: 22,
      ...fit(780, 510, 26, 18),
    },
    about: {
      open: !isMobile,
      minimized: false,
      maximized: false,
      zIndex: 20,
      ...fit(820, 540, 0, 0),
    },
    terminal: {
      open: false,
      minimized: false,
      maximized: false,
      zIndex: 16,
      ...fit(680, 440, 44, -22),
    },
    resume: {
      open: false,
      minimized: false,
      maximized: false,
      zIndex: 14,
      ...fit(720, 560, 12, 8),
    },
    mail: {
      open: false,
      minimized: false,
      maximized: false,
      zIndex: 12,
      ...fit(620, 440, -16, 40),
    },
  };
}

function renderProjectIcon(iconKey: 'activity' | 'palette' | 'layers' | 'shoppingBag') {
  switch (iconKey) {
    case 'activity':
      return <Activity size={24} strokeWidth={2.2} />;
    case 'palette':
      return <Palette size={24} strokeWidth={2.1} />;
    case 'layers':
      return <Layers size={24} strokeWidth={2.1} />;
    case 'shoppingBag':
      return <ShoppingBag size={24} strokeWidth={2.1} />;
  }
}

export default function App() {
  const [appearance, setAppearance] = useState<AppearanceMode>('dark');
  const [wallpaper, setWallpaper] = useState<WallpaperId>('midnight');
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(createInitialWindows);
  const [focusedApp, setFocusedApp] = useState<AppId>('about');
  const zCounterRef = useRef(25);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [locked, setLocked] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-appearance', appearance);
  }, [appearance]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (locked) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [locked]);

  const focusWindow = useCallback((id: AppId) => {
    setFocusedApp(id);
    const next = ++zCounterRef.current;
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], zIndex: next },
    }));
  }, []);

  const launchApp = useCallback((id: AppId) => {
    setFocusedApp(id);
    const next = ++zCounterRef.current;
    const isMobile = window.innerWidth <= 820;
    setWindows((prev) => {
      if (!isMobile) {
        return {
          ...prev,
          [id]: { ...prev[id], open: true, minimized: false, zIndex: next },
        };
      }
      const updated = { ...prev };
      for (const key of Object.keys(updated) as AppId[]) {
        if (key === id) {
          updated[key] = { ...updated[key], open: true, minimized: false, zIndex: next };
        } else if (updated[key].open) {
          updated[key] = { ...updated[key], minimized: true, maximized: false };
        }
      }
      return updated;
    });
  }, []);

  const closeWindow = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false, maximized: false },
    }));
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true, maximized: false },
    }));
  }, []);

  const toggleMaximize = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized },
    }));
  }, []);

  const moveWindow = useCallback((id: AppId, nextPos: { x: number; y: number }) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], x: nextPos.x, y: nextPos.y },
    }));
  }, []);

  const resizeWindow = useCallback(
    (id: AppId, rect: { x: number; y: number; width: number; height: number }) => {
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], ...rect },
      }));
    },
    [],
  );

  const openAllWindows = useCallback(() => {
    setWindows((prev) => ({
      finder: { ...prev.finder, open: true, minimized: false, zIndex: 31 },
      photos: { ...prev.photos, open: true, minimized: false, zIndex: 32 },
      about: { ...prev.about, open: true, minimized: false, zIndex: 33 },
      terminal: { ...prev.terminal, open: true, minimized: false, zIndex: 34 },
      resume: { ...prev.resume, open: true, minimized: false, zIndex: 35 },
      mail: { ...prev.mail, open: true, minimized: false, zIndex: 36 },
    }));
    zCounterRef.current = 37;
    setFocusedApp('mail');
  }, []);

  const resetLayout = useCallback(() => {
    setWindows(createInitialWindows());
    setFocusedApp('about');
    zCounterRef.current = 25;
  }, []);

  const cycleWallpaper = useCallback(() => {
    setWallpaper((curr) => {
      const idx = WALLPAPERS.findIndex((w) => w.id === curr);
      return WALLPAPERS[(idx + 1) % WALLPAPERS.length].id;
    });
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(CONTACT_EMAIL).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  }, []);

  const handleOpenProject = useCallback(
    (projectId: string) => {
      setSelectedProjectId(projectId);
      launchApp('finder');
    },
    [launchApp],
  );

  const openAppsMap: Record<AppId, boolean> = {
    finder: windows.finder.open,
    photos: windows.photos.open,
    about: windows.about.open,
    terminal: windows.terminal.open,
    resume: windows.resume.open,
    mail: windows.mail.open,
  };

  return (
    <main className="macos-desktop" data-wallpaper={wallpaper}>
      <LiveWallpaperCanvas wallpaper={wallpaper} />

      {!locked && (
        <div className="desktop-unlocked-shell">
          <MenuBar
        activeAppLabel={APP_SHORT_LABELS[focusedApp]}
        appearance={appearance}
        wallpaper={wallpaper}
        onToggleAppearance={setAppearance}
        onSelectWallpaper={setWallpaper}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onOpenApp={launchApp}
        onOpenAll={openAllWindows}
        onResetLayout={resetLayout}
        onLockScreen={() => setLocked(true)}
      />

      {/* Desktop / Mobile Home Screen Layer */}
      <div className="desktop-home-layer">
        <div className="ios-top-row">
          {/* Authentic macOS / iOS Featured Photo Widget */}
          <button
            type="button"
            className="photos-widget"
            onClick={() => launchApp('photos')}
            aria-label="Open Photos portrait"
          >
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="photos-widget-img"
            />
            <div className="photos-widget-scrim" aria-hidden="true" />

            <div className="photos-widget-top">
              <span className="photos-widget-chip">
                <PhotosFlowerIcon size={15} />
                <span>Featured</span>
              </span>
            </div>

            <div className="photos-widget-bottom">
              <div className="photos-widget-name">{PROFILE.name}</div>
              <div className="photos-widget-sub">{PROFILE.role}</div>
            </div>
          </button>

          {/* Installed Project Apps (Desktop Right Edge only) */}
          <div className="desktop-icons desktop-only" aria-label="Installed project applications">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className="desktop-icon-btn"
                onClick={() => handleOpenProject(project.id)}
                title={`Open ${project.title}`}
              >
                <span
                  className="app-squircle"
                  style={{ width: 54, height: 54, background: project.iconGradient }}
                >
                  {renderProjectIcon(project.iconKey)}
                </span>
                <span className="desktop-icon-label">{project.title}</span>
              </button>
            ))}
          </div>

          {/* Mobile 2×2 core apps block beside Featured Photos widget */}
          <div className="ios-util-row mobile-only" aria-label="Core apps">
            <button
              type="button"
              className="desktop-icon-btn"
              onClick={() => launchApp('finder')}
            >
              <span
                className="app-squircle"
                style={{
                  width: 54,
                  height: 54,
                  background: 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)',
                }}
              >
                <FolderOpen size={24} strokeWidth={2.1} />
              </span>
              <span className="desktop-icon-label">Projects</span>
            </button>

            <button
              type="button"
              className="desktop-icon-btn"
              onClick={() => launchApp('photos')}
            >
              <span
                className="app-squircle"
                style={{
                  width: 54,
                  height: 54,
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F2F7 100%)',
                }}
              >
                <PhotosFlowerIcon size={36} />
              </span>
              <span className="desktop-icon-label">Photos</span>
            </button>

            <button
              type="button"
              className="desktop-icon-btn"
              onClick={() => launchApp('about')}
            >
              <span
                className="app-squircle"
                style={{
                  width: 54,
                  height: 54,
                  background: 'linear-gradient(180deg, #FDE047 0%, #EAB308 100%)',
                }}
              >
                <NotebookPen size={23} strokeWidth={2.1} color="#27272A" />
              </span>
              <span className="desktop-icon-label">About</span>
            </button>

            <button
              type="button"
              className="desktop-icon-btn"
              onClick={() => launchApp('mail')}
            >
              <span
                className="app-squircle"
                style={{
                  width: 54,
                  height: 54,
                  background: 'linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)',
                }}
              >
                <Mail size={23} strokeWidth={2.1} />
              </span>
              <span className="desktop-icon-label">Mail</span>
            </button>
          </div>
        </div>
      </div>

      {/* Draggable App Windows */}
      {(['finder', 'photos', 'about', 'terminal', 'resume', 'mail'] as AppId[]).map((id) => {
        const win = windows[id];
        if (!win.open || win.minimized) return null;

        return (
          <MacWindow
            key={id}
            id={id}
            title={APP_TITLES[id]}
            mobileTitle={MOBILE_APP_TITLES[id]}
            isFocused={focusedApp === id}
            isMaximized={win.maximized}
            zIndex={win.zIndex}
            position={{ x: win.x, y: win.y }}
            size={{ width: win.width, height: win.height }}
            onFocus={focusWindow}
            onMove={moveWindow}
            onResize={resizeWindow}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onToggleMaximize={toggleMaximize}
          >
            {id === 'finder' && (
              <FinderApp
                activeProjectId={selectedProjectId}
                onSelectProjectId={setSelectedProjectId}
              />
            )}
            {id === 'photos' && (
              <PhotosApp
                avatarSrc={PROFILE.avatarUrl}
                onOpenProjects={() => launchApp('finder')}
              />
            )}
            {id === 'about' && <AboutApp />}
            {id === 'terminal' && (
              <TerminalApp
                onOpenApp={launchApp}
                onSetAppearance={setAppearance}
                onCycleWallpaper={cycleWallpaper}
              />
            )}
            {id === 'resume' && <ResumeApp avatarSrc={PROFILE.avatarUrl} />}
            {id === 'mail' && (
              <MailApp onCopyEmail={handleCopyEmail} copiedEmail={copiedEmail} />
            )}
          </MacWindow>
        );
      })}

      {/* Mobile floating Search & Lock pills (just like iOS Home Screen) */}
      <div className="ios-quick-pills mobile-only" aria-label="Quick actions">
        <button
          type="button"
          className="ios-quick-pill"
          onClick={() => setSpotlightOpen(true)}
        >
          <Search size={13} strokeWidth={2.3} />
          <span>Search</span>
        </button>
        <button
          type="button"
          className="ios-quick-pill"
          onClick={() => setLocked(true)}
        >
          <Lock size={13} strokeWidth={2.2} />
          <span>Lock</span>
        </button>
      </div>

      <Dock
        openApps={openAppsMap}
        appearance={appearance}
        onLaunchApp={launchApp}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onCycleWallpaper={cycleWallpaper}
        onToggleAppearance={() => setAppearance((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <SpotlightModal
        open={spotlightOpen}
        appearance={appearance}
        onClose={() => setSpotlightOpen(false)}
        onOpenApp={launchApp}
        onOpenProject={handleOpenProject}
        onToggleAppearance={setAppearance}
        onSelectWallpaper={setWallpaper}
        onCopyEmail={handleCopyEmail}
      />
        </div>
      )}

      {locked && (
        <LockScreen
          onUnlock={() => setLocked(false)}
        />
      )}

      <CursorBubbles />
    </main>
  );
}
