import { useEffect, useRef, useState } from 'react';
import { MANIFESTO_LINES } from '../data/portfolio';

export function ManifestoScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(total, Math.max(0, -rect.top));
      const ratio = passed / total;
      const idx = Math.min(
        MANIFESTO_LINES.length - 1,
        Math.floor(ratio * MANIFESTO_LINES.length)
      );
      setActiveIndex(idx);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="ac-about"
      ref={sectionRef}
      className="ac-mani"
      data-nav-tone="dark"
      data-xray="manifesto"
    >
      <div className="ac-mani__sticky">
        <div className="ac-xr" aria-hidden="true">
          <span className="ac-xr__k">x-ray · conviction</span>
          <span className="ac-xr__v">
            Scroll-paced manifesto builds tension before introducing the builder behind the work.
          </span>
        </div>

        <div className="ac-mani__cols" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="ac-mani__glow" aria-hidden="true" />

        <div className="ac-wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="ac-eyebrow" style={{ color: 'rgba(244,243,240,0.68)' }}>
            I think about
          </div>

          <div className="ac-mani__list">
            {MANIFESTO_LINES.map((line, i) => {
              const cls =
                i === activeIndex
                  ? 'ac-mani__item is-active'
                  : i < activeIndex
                  ? 'ac-mani__item is-past'
                  : 'ac-mani__item';
              return (
                <div key={line} className={cls}>
                  {line}
                </div>
              );
            })}
          </div>
        </div>

        <div className="ac-mani__counter" aria-hidden="true">
          <span className="ac-mani__big">{String(activeIndex + 1).padStart(2, '0')}</span>
          <span className="ac-mani__total">/ 0{MANIFESTO_LINES.length}</span>
        </div>
      </div>
    </section>
  );
}
