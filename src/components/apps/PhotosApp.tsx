import { useState } from 'react';
import {
  FolderOpen,
  Heart,
  Image as ImageIcon,
  Info,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface PhotosAppProps {
  avatarSrc: string;
  onOpenProjects: () => void;
}

type AlbumId = 'all' | 'favorites' | 'portrait';

export function PhotosApp({ avatarSrc, onOpenProjects }: PhotosAppProps) {
  const [album, setAlbum] = useState<AlbumId>('all');
  const [liked, setLiked] = useState(true);
  const [showInfo, setShowInfo] = useState(true);
  const [zoomed, setZoomed] = useState(false);

  const showEmptyFavorites = album === 'favorites' && !liked;

  return (
    <div className="photos-layout">
      {/* Sidebar */}
      <aside className="photos-sidebar" aria-label="Photos library">
        <div className="sidebar-heading">Library</div>
        <button
          type="button"
          className={`sidebar-item ${album === 'all' ? 'active' : ''}`}
          onClick={() => setAlbum('all')}
        >
          <span className="sidebar-item-left">
            <ImageIcon size={14} />
            <span>All Photos</span>
          </span>
          <span style={{ fontSize: 11, opacity: 0.7 }}>1</span>
        </button>

        <button
          type="button"
          className={`sidebar-item ${album === 'favorites' ? 'active' : ''}`}
          onClick={() => setAlbum('favorites')}
        >
          <span className="sidebar-item-left">
            <Heart size={14} />
            <span>Favorites</span>
          </span>
          <span style={{ fontSize: 11, opacity: 0.7 }}>{liked ? 1 : 0}</span>
        </button>

        <div className="sidebar-heading" style={{ marginTop: 12 }}>
          Albums
        </div>
        <button
          type="button"
          className={`sidebar-item ${album === 'portrait' ? 'active' : ''}`}
          onClick={() => setAlbum('portrait')}
        >
          <span className="sidebar-item-left">
            <FolderOpen size={14} />
            <span>Portrait</span>
          </span>
          <span style={{ fontSize: 11, opacity: 0.7 }}>1</span>
        </button>
      </aside>

      {/* Main area */}
      <div className="photos-main">
        <div className="photos-toolbar">
          <div className="photos-toolbar-title">
            <span className="desktop-only">{album === 'favorites' ? 'Favorites' : album === 'portrait' ? 'Portrait' : 'Featured Portrait'}</span>
            <span className="photos-toolbar-date">Dec 31, 2026</span>
          </div>

          <div className="photos-toolbar-actions">
            <button
              type="button"
              className={`photos-tool-btn ${liked ? 'liked' : ''}`}
              onClick={() => setLiked((v) => !v)}
              aria-label={liked ? 'Remove from Favorites' : 'Add to Favorites'}
              title={liked ? 'Favorited' : 'Favorite'}
            >
              <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className={`photos-tool-btn ${zoomed ? 'active' : ''}`}
              onClick={() => setZoomed((v) => !v)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              title={zoomed ? 'Fit' : 'Zoom 1.2×'}
            >
              {zoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
            </button>
            <button
              type="button"
              className={`photos-tool-btn ${showInfo ? 'active' : ''}`}
              onClick={() => setShowInfo((v) => !v)}
              aria-label="Toggle Photo Info"
              title="Info"
            >
              <Info size={15} />
            </button>
          </div>
        </div>

        <div className={`photos-content ${showInfo && !showEmptyFavorites ? 'with-info' : ''}`}>
          <div className="photos-stage">
            {showEmptyFavorites ? (
              <div style={{ textAlign: 'center', color: 'var(--ink-muted)', fontSize: 13 }}>
                <Heart size={28} style={{ opacity: 0.35, marginBottom: 8 }} />
                <div>No Favorites Yet</div>
                <button
                  type="button"
                  className="mac-btn-secondary"
                  style={{ marginTop: 10 }}
                  onClick={() => setLiked(true)}
                >
                  Favorite Portrait
                </button>
              </div>
            ) : (
              <img
                src={avatarSrc}
                alt={PROFILE.name}
                className={`photos-hero-img ${zoomed ? 'zoomed' : ''}`}
                onClick={() => setZoomed((v) => !v)}
              />
            )}
          </div>

          {showInfo && !showEmptyFavorites && (
            <aside className="photos-inspector" aria-label="Photo details">
              <div className="detail-label" style={{ marginBottom: 6 }}>
                Portrait Info
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>
                {PROFILE.name}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 12 }}>
                {PROFILE.role}
              </div>

              <div className="photos-meta-list">
                <div className="photos-meta-row">
                  <span>File</span>
                  <span>avatar.jpg</span>
                </div>
                <div className="photos-meta-row">
                  <span>Location</span>
                  <span>{PROFILE.location}</span>
                </div>
                <div className="photos-meta-row">
                  <span>Focus</span>
                  <span>Python · AI/RAG · Full-Stack</span>
                </div>
              </div>

              <button
                type="button"
                className="mac-btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: 14 }}
                onClick={onOpenProjects}
              >
                Open Projects
              </button>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
