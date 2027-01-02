import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  disabled: boolean;
}

const TRAIL_SPECS = [
  { size: 14, opacity: 0.65, lerp: 0.24 },
  { size: 12, opacity: 0.52, lerp: 0.21 },
  { size: 10, opacity: 0.4, lerp: 0.18 },
  { size: 8, opacity: 0.3, lerp: 0.16 },
  { size: 6, opacity: 0.2, lerp: 0.14 },
  { size: 4, opacity: 0.12, lerp: 0.12 },
];

const TRAIL_COUNT = TRAIL_SPECS.length;

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], [role="link"], input, select, textarea, summary, label[for], [tabindex]:not([tabindex="-1"]), [data-clickable]';

export function CustomCursor({ disabled }: CustomCursorProps) {
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseRef = useRef({ x: -100, y: -100 });
  const mainRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointsRef = useRef(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }))
  );
  const hasMovedRef = useRef(false);

  useEffect(() => {
    if (disabled) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    let rafId = 0;

    const tick = () => {
      const targetX = mouseRef.current.x;
      const targetY = mouseRef.current.y;

      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      const pts = pointsRef.current;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const leader = i === 0 ? mouseRef.current : pts[i - 1];
        const ease = TRAIL_SPECS[i].lerp;
        pts[i].x += (leader.x - pts[i].x) * ease;
        pts[i].y += (leader.y - pts[i].y) * ease;

        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${pts[i].x}px, ${pts[i].y}px, 0) translate(-50%, -50%)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        for (let i = 0; i < TRAIL_COUNT; i++) {
          pointsRef.current[i].x = e.clientX;
          pointsRef.current[i].y = e.clientY;
        }
      }

      setVisible(true);
      const el = e.target as HTMLElement | null;
      const target = el?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(target?.dataset.cursor || '');
      const isClickable =
        Boolean(el?.closest(CLICKABLE_SELECTOR)) ||
        (el instanceof Element &&
          window.getComputedStyle(el).cursor === 'pointer');
      setHovering(isClickable);
    };

    const onClick = () => setLabel('');
    const onLeave = () => {
      setVisible(false);
      setLabel('');
      setHovering(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  if (disabled) return null;

  const showTrails = visible && !label;

  return (
    <>
      {TRAIL_SPECS.map((spec, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="ac-cursor-trail"
          style={{
            width: spec.size,
            height: spec.size,
            opacity: showTrails ? spec.opacity : 0,
          }}
          aria-hidden="true"
        />
      ))}

      <div
        ref={mainRef}
        className={`ac-cursor ${label ? 'is-label' : hovering ? 'is-hover' : ''}`}
        style={{ opacity: visible ? 1 : 0 }}
        aria-hidden="true"
      >
        {label}
      </div>
    </>
  );
}
