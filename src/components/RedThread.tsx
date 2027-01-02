import { useEffect, useState } from 'react';

export function RedThread() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dashOffset = 1000 * (1 - progress);

  return (
    <svg
      className="ac-thread-rail"
      viewBox="0 0 28 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M14 0 C22 140, 6 260, 14 400 C22 540, 6 680, 14 820 C20 900, 12 960, 14 1000"
        fill="none"
        stroke="rgba(227,39,29,0.16)"
        strokeWidth="1.5"
      />
      <path
        d="M14 0 C22 140, 6 260, 14 400 C22 540, 6 680, 14 820 C20 900, 12 960, 14 1000"
        fill="none"
        stroke="#e3271d"
        strokeWidth="2"
        strokeDasharray="1000"
        strokeDashoffset={dashOffset}
      />
    </svg>
  );
}
