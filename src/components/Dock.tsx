import {
  FileText,
  FolderOpen,
  Image,
  Mail,
  Moon,
  NotebookPen,
  Search,
  Sun,
  Terminal,
} from 'lucide-react';
import type { AppId, AppearanceMode } from '../data/portfolio';
import { PhotosFlowerIcon } from './PhotosFlowerIcon';

interface DockProps {
  openApps: Record<AppId, boolean>;
  appearance: AppearanceMode;
  onLaunchApp: (id: AppId) => void;
  onOpenSpotlight: () => void;
  onCycleWallpaper: () => void;
  onToggleAppearance: () => void;
}

const APP_ITEMS: {
  id: AppId;
  label: string;
  gradient: string;
  icon: React.ReactNode;
  desktopOnly?: boolean;
}[] = [
  {
    id: 'finder',
    label: 'Finder · Projects',
    gradient: 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)',
    icon: <FolderOpen size={24} strokeWidth={2.1} />,
    desktopOnly: true,
  },
  {
    id: 'photos',
    label: 'Photos',
    gradient: 'linear-gradient(180deg, #FFFFFF 0%, #F2F2F7 100%)',
    icon: <PhotosFlowerIcon size={34} />,
    desktopOnly: true,
  },
  {
    id: 'about',
    label: 'Notes · About',
    gradient: 'linear-gradient(180deg, #FDE047 0%, #EAB308 100%)',
    icon: <NotebookPen size={23} strokeWidth={2.1} color="#27272A" />,
    desktopOnly: true,
  },
  {
    id: 'terminal',
    label: 'Terminal',
    gradient: 'linear-gradient(180deg, #3F3F46 0%, #18181B 100%)',
    icon: <Terminal size={23} strokeWidth={2.2} color="#30D158" />,
  },
  {
    id: 'resume',
    label: 'Preview · Resume',
    gradient: 'linear-gradient(180deg, #F43F5E 0%, #BE123C 100%)',
    icon: <FileText size={23} strokeWidth={2.1} />,
  },
  {
    id: 'mail',
    label: 'Mail · Contact',
    gradient: 'linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)',
    icon: <Mail size={23} strokeWidth={2.1} />,
    desktopOnly: true,
  },
];

export function Dock({
  openApps,
  appearance,
  onLaunchApp,
  onOpenSpotlight,
  onCycleWallpaper,
  onToggleAppearance,
}: DockProps) {
  return (
    <div className="dock-wrapper">
      <nav className="mac-dock" aria-label="Application Dock">
        {APP_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`dock-item ${item.desktopOnly ? 'desktop-only' : ''}`}
            onClick={() => onLaunchApp(item.id)}
            aria-label={item.label}
          >
            <span className="dock-tooltip">{item.label}</span>
            <span
              className="app-squircle"
              style={{ width: 48, height: 48, background: item.gradient }}
            >
              {item.icon}
            </span>
            <span className={`dock-dot ${openApps[item.id] ? 'visible' : ''}`} />
          </button>
        ))}

        <div className="dock-divider desktop-only" aria-hidden="true" />

        <button
          type="button"
          className="dock-item desktop-only"
          onClick={onOpenSpotlight}
          aria-label="Spotlight Search (⌘K)"
        >
          <span className="dock-tooltip">Spotlight (⌘K)</span>
          <span
            className="app-squircle"
            style={{
              width: 48,
              height: 48,
              background: 'linear-gradient(180deg, #71717A 0%, #3F3F46 100%)',
            }}
          >
            <Search size={22} strokeWidth={2.2} />
          </span>
          <span className="dock-dot" />
        </button>

        <button
          type="button"
          className="dock-item"
          onClick={onCycleWallpaper}
          aria-label="Next Wallpaper"
        >
          <span className="dock-tooltip">Next Wallpaper</span>
          <span
            className="app-squircle"
            style={{
              width: 48,
              height: 48,
              background: 'linear-gradient(180deg, #A855F7 0%, #6D28D9 100%)',
            }}
          >
            <Image size={22} strokeWidth={2.1} />
          </span>
          <span className="dock-dot" />
        </button>

        <button
          type="button"
          className="dock-item mobile-only"
          onClick={onToggleAppearance}
          aria-label={`Switch to ${appearance === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          <span
            className="app-squircle"
            style={{
              width: 48,
              height: 48,
              background:
                appearance === 'dark'
                  ? 'linear-gradient(180deg, #FB923C 0%, #EA580C 100%)'
                  : 'linear-gradient(180deg, #334155 0%, #0F172A 100%)',
            }}
          >
            {appearance === 'dark' ? <Sun size={22} strokeWidth={2.1} /> : <Moon size={22} strokeWidth={2.1} />}
          </span>
          <span className="dock-dot" />
        </button>
      </nav>
    </div>
  );
}
