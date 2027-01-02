import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FOUR_HATS, PROFILE } from '../data/portfolio';

export function FourHats() {
  const [activeId, setActiveId] = useState(FOUR_HATS[0].id);
  const current = FOUR_HATS.find((h) => h.id === activeId) || FOUR_HATS[0];

  return (
    <section
      id="ac-roles"
      className="ac-band ac-dark ac-noise"
      data-nav-tone="dark"
      data-xray="roles"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · range</span>
        <span className="ac-xr__v">
          Breaks multidisciplinary engineering into four clear hats so visitors quickly see where their problem fits.
        </span>
      </div>

      <div className="ac-wrap">
        <div className="ac-roles__head">
          <h2 className="ac-h2">
            one builder.
            <br />
            four hats. <span className="ac-red-lit">zero bloat.</span>
          </h2>
          <p className="ac-lede" style={{ maxWidth: '34ch' }}>
            Full-stack portals, grounded AI/RAG, storage benchmarking, and PyPI open source. Pick a hat.
          </p>
        </div>

        <div className="ac-roles__grid" role="tablist" aria-label="Engineering roles">
          {FOUR_HATS.map((hat) => {
            const isActive = hat.id === activeId;
            return (
              <button
                key={hat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ac-role-card ${isActive ? 'is-active' : ''}`}
                data-cursor={isActive ? 'Active' : 'Inspect'}
                onClick={() => setActiveId(hat.id)}
              >
                <div className="ac-role-card__frame">
                  <img src={PROFILE.avatarUrl} alt={hat.label} />
                  <div className="ac-role-card__tint" style={{ background: hat.tint }} />
                  <span className="ac-role-card__idx">{hat.index}</span>
                </div>
                <div>
                  <div className="ac-role-card__title">
                    <span>{hat.index}</span>
                    {hat.label}
                  </div>
                  <div className="ac-role-card__sub">{hat.short}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ac-role-panel" role="tabpanel">
          <div>
            <div className="ac-eyebrow" style={{ color: 'var(--red-lit)', marginBottom: 8 }}>
              {current.index} · {current.label}
            </div>
            <h3 className="ac-h3" style={{ color: 'var(--off)' }}>
              {current.headline}
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="ac-lede">{current.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {current.deliverables.map((d) => (
                <span key={d} className="ac-tag ac-tag--dark">{d}</span>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
              <a href="#ac-finder" className="ac-btn ac-btn--red">
                scope a build <ArrowRight size={15} />
              </a>
              <a href="#ac-services" className="ac-btn ac-btn--ghost-d">
                all capabilities
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
