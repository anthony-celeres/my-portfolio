import { useEffect, useRef } from 'react';

interface FollowNode {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

const CHAIN_COUNT = 5;

function createChain(x: number, y: number): FollowNode[] {
  return Array.from({ length: CHAIN_COUNT }, (_, i) => {
    const t = i / (CHAIN_COUNT - 1);
    return {
      x,
      y,
      r: 10 - t * 7, // 10px -> 3px
      alpha: 0.18 - t * 0.14,
    };
  });
}

export function CursorBubbles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isTouchOnly = window.matchMedia?.('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isTouchOnly || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    let visible = false;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let ringR = 16;
    let targetRingR = 16;
    let isPressed = false;
    let isInteractive = false;

    const chain = createChain(-100, -100);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        curX = targetX;
        curY = targetY;
        for (const node of chain) {
          node.x = targetX;
          node.y = targetY;
        }
        visible = true;
      }

      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(target?.closest('button, a, input, textarea, [role="option"], [role="tab"]'));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      isPressed = true;
    };

    const onPointerUp = () => {
      isPressed = false;
    };

    const onPointerLeave = () => {
      visible = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (visible) {
        const headEase = 1 - Math.exp(-dt * 24);
        const radEase = 1 - Math.exp(-dt * 16);

        curX += (targetX - curX) * headEase;
        curY += (targetY - curY) * headEase;

        // Pull each circle smoothly with a staggered trailing delay
        let prevX = curX;
        let prevY = curY;
        for (let i = 0; i < chain.length; i++) {
          const node = chain[i];
          const nodeEase = 1 - Math.exp(-dt * (10 - i * 0.9));
          node.x += (prevX - node.x) * nodeEase;
          node.y += (prevY - node.y) * nodeEase;
          prevX = node.x;
          prevY = node.y;
        }

        // Draw from tail to head: 5 simple decreasing emerald-teal circles
        for (let i = chain.length - 1; i >= 0; i--) {
          const b = chain[i];
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(21, 180, 141, ${b.alpha})`;
          ctx.fill();
        }

        // Border-only emerald-teal pointer circle
        targetRingR = isPressed ? 12 : isInteractive ? 22 : 16;
        ringR += (targetRingR - ringR) * radEase;

        ctx.beginPath();
        ctx.arc(curX, curY, ringR, 0, Math.PI * 2);
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#15B48D';
        ctx.stroke();
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2500,
      }}
      aria-hidden="true"
    />
  );
}
