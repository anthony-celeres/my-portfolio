import { useRef } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { AppId } from '../data/portfolio';

type ResizeDir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const RESIZE_DIRS: ResizeDir[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];

interface MacWindowProps {
  id: AppId;
  title: string;
  isFocused: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  minWidth?: number;
  minHeight?: number;
  onFocus: (id: AppId) => void;
  onMove: (id: AppId, nextPos: { x: number; y: number }) => void;
  onResize: (id: AppId, rect: { x: number; y: number; width: number; height: number }) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  children: React.ReactNode;
}

export function MacWindow({
  id,
  title,
  isFocused,
  isMaximized,
  zIndex,
  position,
  size,
  minWidth = 420,
  minHeight = 300,
  onFocus,
  onMove,
  onResize,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}: MacWindowProps) {
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null,
  );
  const resizeRef = useRef<{
    dir: ResizeDir;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized || e.button !== 0 || window.innerWidth <= 820) return;
    onFocus(id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleTitlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const minY = 28;
    const maxY = Math.max(minY, window.innerHeight - 130);
    const minX = -size.width + 140;
    const maxX = Math.max(0, window.innerWidth - 140);

    onMove(id, {
      x: Math.max(minX, Math.min(maxX, drag.origX + dx)),
      y: Math.max(minY, Math.min(maxY, drag.origY + dy)),
    });
  };

  const handleTitlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleResizePointerDown = (dir: ResizeDir, e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized || e.button !== 0 || window.innerWidth <= 820) return;
    e.stopPropagation();
    onFocus(id);
    resizeRef.current = {
      dir,
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
      origW: size.width,
      origH: size.height,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rs = resizeRef.current;
    if (!rs) return;
    const dx = e.clientX - rs.startX;
    const dy = e.clientY - rs.startY;
    const maxBottom = window.innerHeight - 16;

    let x = rs.origX;
    let y = rs.origY;
    let width = rs.origW;
    let height = rs.origH;

    if (rs.dir.includes('e')) {
      width = Math.min(window.innerWidth - x, Math.max(minWidth, rs.origW + dx));
    }
    if (rs.dir.includes('s')) {
      height = Math.min(maxBottom - y, Math.max(minHeight, rs.origH + dy));
    }
    if (rs.dir.includes('w')) {
      const nextW = Math.max(minWidth, rs.origW - dx);
      const nextX = rs.origX + (rs.origW - nextW);
      if (nextX >= 0) {
        x = nextX;
        width = nextW;
      } else {
        x = 0;
        width = rs.origX + rs.origW;
      }
    }
    if (rs.dir.includes('n')) {
      const nextH = Math.max(minHeight, rs.origH - dy);
      const nextY = rs.origY + (rs.origH - nextH);
      if (nextY >= 28) {
        y = nextY;
        height = nextH;
      } else {
        y = 28;
        height = rs.origY + rs.origH - 28;
      }
    }

    onResize(id, { x, y, width, height });
  };

  const handleResizePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizeRef.current) return;
    resizeRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <section
      className={`mac-window ${isFocused ? 'focused' : ''} ${isMaximized ? 'maximized' : ''}`}
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        zIndex,
      }}
      onPointerDown={() => onFocus(id)}
      aria-label={title}
    >
      <div className="mobile-sheet-grabber mobile-only" aria-hidden="true" />
      <div
        className="mac-titlebar"
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onPointerCancel={handleTitlePointerUp}
        onDoubleClick={() => onToggleMaximize(id)}
      >
        <div
          className="traffic-lights desktop-only"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="tl-btn tl-close"
            onClick={() => onClose(id)}
            aria-label={`Close ${title}`}
          >
            <svg className="tl-glyph" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3.2 3.2L8.8 8.8M8.8 3.2L3.2 8.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="tl-btn tl-min"
            onClick={() => onMinimize(id)}
            aria-label={`Minimize ${title}`}
          >
            <svg className="tl-glyph" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.6 6H9.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="tl-btn tl-max"
            onClick={() => onToggleMaximize(id)}
            aria-label={`Zoom ${title}`}
          >
            <svg className="tl-glyph" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M6 2.6V9.4M2.6 6H9.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <button
          type="button"
          className="mobile-back-btn mobile-only"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onClose(id)}
        >
          <ChevronLeft size={18} strokeWidth={2.3} />
          <span>Home</span>
        </button>

        <div className="mac-window-title">{title}</div>
        <div aria-hidden="true" />
      </div>

      <div className="mac-window-body">{children}</div>

      {!isMaximized &&
        RESIZE_DIRS.map((dir) => (
          <div
            key={dir}
            className={`resize-handle resize-${dir}`}
            onPointerDown={(e) => handleResizePointerDown(dir, e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={handleResizePointerUp}
            onPointerCancel={handleResizePointerUp}
            aria-hidden="true"
          />
        ))}
    </section>
  );
}
