import { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'AI / RAG',
  'Open Source',
];

export function ProjectVault() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const safeIndex = activeIndex >= visible.length ? 0 : activeIndex;

  const prev = () =>
    setActiveIndex((i) => (i - 1 + visible.length) % visible.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % visible.length);

  const handleFilter = (cat: 'All' | ProjectCategory) => {
    setFilter(cat);
    setActiveIndex(0);
  };

  return (
    <section
      id="ac-work"
      className="ac-band ac-grey"
      data-nav-tone="light"
      data-xray="vault"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · project vault</span>
        <span className="ac-xr__v">
          Interactive fanned deck lets visitors filter by domain and inspect architecture breakdowns without leaving the page.
        </span>
      </div>

      <div className="ac-wrap">
        <div className="ac-vault__head">
          <div>
            <div className="ac-eyebrow" style={{ marginBottom: 12 }}>
              04 / selected systems
            </div>
            <h2 className="ac-h2">
              work that does <span className="ac-red-txt">its job.</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14 }}>
            <div className="ac-vault__controls">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`ac-chip ${filter === cat ? 'is-active' : ''}`}
                    onClick={() => handleFilter(cat)}
                  >
                    {cat} <span className="ac-chip__count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className="ac-arrow"
                aria-label="Previous project"
                onClick={prev}
              >
                <ArrowLeft size={16} />
              </button>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, minWidth: 64, textAlign: 'center' }}>
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(visible.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="ac-arrow"
                aria-label="Next project"
                onClick={next}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="ac-fan__stage" role="region" aria-label="Project deck">
          {visible.map((project, i) => {
            const offset = i - safeIndex;
            const abs = Math.abs(offset);
            const translateX = offset * (window.innerWidth < 640 ? 44 : 185);
            const translateY = abs * 14;
            const rotate = offset * 6;
            const scale = Math.max(0.76, 1 - abs * 0.1);
            const zIndex = 20 - abs;
            const brightness = Math.max(0.58, 1 - abs * 0.18);
            const isCurrent = i === safeIndex;

            return (
              <button
                key={project.id}
                type="button"
                className={`ac-fcard ${project.accent ? 'ac-fcard--accent' : ''} ${
                  isCurrent ? 'is-active' : ''
                }`}
                data-cursor={isCurrent ? 'Inspect ↗' : 'Focus'}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                  zIndex,
                  filter: `brightness(${brightness})`,
                  opacity: abs > 3 ? 0 : 1,
                }}
                onClick={() => {
                  if (isCurrent) {
                    setSelected(project);
                  } else {
                    setActiveIndex(i);
                  }
                }}
              >
                <div className="ac-fcard__top">
                  <span className="ac-fcard__num">{project.index}</span>
                  <span className="ac-fcard__badge">{project.category}</span>
                </div>

                <div>
                  <h3 className="ac-fcard__title">{project.title}</h3>
                  <p className="ac-fcard__sub">{project.subtitle}</p>
                  <p style={{ fontSize: 13, lineHeight: 1.45, margin: 0, opacity: 0.85 }}>
                    {project.summary.slice(0, 118)}...
                  </p>
                </div>

                <div className="ac-fcard__foot">
                  <span>{project.org} · {project.year}</span>
                  <span>{isCurrent ? 'Inspect ↗' : 'Select'}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ac-fan__dots">
          {visible.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`ac-fan__dot ${i === safeIndex ? 'is-active' : ''}`}
              aria-label={`View ${p.title}`}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 20 }}>
            got a system worth building?
          </span>
          <a href="#ac-apply" className="ac-btn ac-btn--red">
            work with me <ArrowRight size={15} />
          </a>
        </div>
      </div>

      {selected && (
        <div
          className="ac-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} architecture details`}
          onClick={() => setSelected(null)}
        >
          <div className="ac-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ac-modal__close"
              aria-label="Close project modal"
              onClick={() => setSelected(null)}
            >
              <X size={18} />
            </button>

            <div className="ac-eyebrow" style={{ color: 'var(--red)', marginBottom: 8 }}>
              {selected.frameCode} · {selected.category} · {selected.year}
            </div>
            <h3 className="ac-h2" style={{ fontSize: 'clamp(36px, 5vw, 64px)', marginBottom: 6 }}>
              {selected.title}
            </h3>
            <p className="ac-lede" style={{ marginBottom: 24 }}>
              {selected.subtitle}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 12,
                padding: '16px 0',
                borderTop: '2px solid var(--ink)',
                borderBottom: '1.5px solid var(--line)',
                marginBottom: 24,
              }}
            >
              {selected.metrics.map((m) => (
                <div key={m.label}>
                  <div className="ac-eyebrow">{m.label}</div>
                  <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 22 }}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gap: 18, marginBottom: 24 }}>
              <div>
                <div className="ac-eyebrow" style={{ marginBottom: 6 }}>Challenge</div>
                <p style={{ margin: 0, lineHeight: 1.55 }}>{selected.challenge}</p>
              </div>
              <div>
                <div className="ac-eyebrow" style={{ marginBottom: 6 }}>Solution</div>
                <p style={{ margin: 0, lineHeight: 1.55 }}>{selected.solution}</p>
              </div>
              <div
                style={{
                  background: 'var(--grey)',
                  border: '1.5px solid var(--ink)',
                  padding: 18,
                  display: 'grid',
                  gap: 10,
                }}
              >
                <div className="ac-eyebrow" style={{ color: 'var(--red)' }}>Architecture Breakdown</div>
                <div style={{ fontSize: 14 }}>
                  <strong>Interface / API:</strong> {selected.architecture.frontend}
                </div>
                <div style={{ fontSize: 14 }}>
                  <strong>Core Logic:</strong> {selected.architecture.api}
                </div>
                <div style={{ fontSize: 14 }}>
                  <strong>Distribution / Data:</strong> {selected.architecture.infra}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
              {selected.stack.map((t) => (
                <span key={t} className="ac-tag">{t}</span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="ac-btn ac-btn--red"
              >
                View on {selected.liveLabel} <ExternalLink size={14} />
              </a>
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="ac-btn ac-btn--ghost"
              >
                GitHub <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
