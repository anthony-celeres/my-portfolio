import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type FocusModel = 'back' | 'middle' | 'front';

export function HeroStage() {
  const [focusedModel, setFocusedModel] = useState<FocusModel>('middle');

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth <= 900) {
      delete e.currentTarget.dataset.clickable;
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    const overRibbon = Boolean(
      (e.target as HTMLElement | null)?.closest('.ac-ribbon-bridge')
    );

    let overModel = false;
    if (rx >= 0.41 && rx < 0.54 && ry >= 0.16 && ry <= 0.82) {
      setFocusedModel('back');
      overModel = true;
    } else if (rx >= 0.54 && rx < 0.75 && ry >= 0.14 && ry <= 0.92) {
      setFocusedModel('middle');
      overModel = true;
    } else if (rx >= 0.75 && ry >= 0.05) {
      setFocusedModel('front');
      overModel = true;
    } else {
      setFocusedModel('middle');
    }

    if (overModel && !overRibbon) {
      e.currentTarget.dataset.clickable = 'true';
    } else {
      delete e.currentTarget.dataset.clickable;
    }
  };

  return (
    <section
      id="ac-top"
      className="ac-hero"
      data-nav-tone="light"
      data-xray="hero"
      onMouseMove={handleMove}
      onMouseLeave={(e) => {
        delete e.currentTarget.dataset.clickable;
        setFocusedModel('middle');
      }}
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">code audit · hook + authority</span>
        <span className="ac-xr__v">
          High-contrast statement + role box + dual CTAs establish full-stack, AI/RAG, and PyPI credibility above the fold.
        </span>
      </div>

      {/* Full-bleed 3-plane studio cutout composition with rack-focus blur */}
      <div
        className="ac-hero__scene"
        data-focus={focusedModel}
        aria-hidden="true"
      >
        {/* Layer 1: Background full-body standing figure + grounded shoe shadow */}
        <div className="ac-hero__l1-wrap">
          <div className="ac-hero__l1-shadow" />
          <img src="/hero-fg.svg" alt="" className="ac-hero__l1" />
        </div>

        {/* Layer 2: Centerpiece seated in red chair + grounded floor shadows */}
        <div className="ac-hero__l2-wrap">
          <div className="ac-hero__l2-shadow" />
          <div className="ac-hero__l2-leg-shadow" />
          <img
            src="/hero-chair.svg"
            alt={PROFILE.name}
            className="ac-hero__l2"
          />
        </div>

        {/* Layer 3: Close-up foreground right edge */}
        <img
          src="/hero-standing.svg"
          alt=""
          className="ac-hero__l3"
        />

        <div className="ac-hero__floor-shadow" />
      </div>

      <div className="ac-hero__grid">
        <div className="ac-hero__left">
          <div className="ac-pill">
            <span className="ac-dot" aria-hidden="true" />
            <span>Available for projects</span>
          </div>

          <h1 className="ac-hero__h1">
            <span className="ac-hero__line">
              <span>I build systems</span>
            </span>
            <span className="ac-hero__line">
              <span>
                that <span className="ac-red-txt">scale</span> &amp;
              </span>
            </span>
            <span className="ac-hero__line">
              <span>
                software <span className="ac-red-txt">harder</span>
              </span>
            </span>
            <span className="ac-hero__line">
              <span>
                <span className="ac-red-txt">to f*ck up.</span>
              </span>
            </span>
          </h1>

          <div className="ac-hero__role">
            Full-Stack Developer / Software Builder
          </div>

          <div className="ac-hero__ctas">
            <a
              href="#ac-apply"
              className="ac-btn ac-btn--red"
              data-cursor="Let's build ↗"
            >
              work with me <ArrowRight size={15} />
            </a>
            <a href="#ac-work" className="ac-hero__see-work">
              see the work <ArrowDown size={15} />
            </a>
          </div>

          <div className="ac-hero__meta-row">
            <div className="ac-hero__meta">
              <span>Based in the Philippines</span>
            </div>

            <div className="ac-hero__sig" aria-hidden="true">
              <span>best,</span>
              <span>Anthony Celeres</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated unclipped dark-gradient ribbon bridge below models */}
      <div className="ac-ribbon-bridge" aria-hidden="true">
        <div className="ac-marquee ac-marquee--light">
          <div className="ac-marquee__track">
            <span>
              SYSTEMS <span className="ac-dia-red">✦</span> DESIGN{' '}
              <span className="ac-dia-red">✦</span> FULL-STACK{' '}
              <span className="ac-dia-red">✦</span> AI / RAG{' '}
              <span className="ac-dia-red">✦</span> WORK THAT HOLDS UP{' '}
              <span className="ac-dia-red">✦</span> PYPI OPEN SOURCE{' '}
              <span className="ac-dia-red">✦</span> SYSTEMS THAT SCALE
            </span>
          </div>
        </div>

        <div className="ac-marquee ac-marquee--red">
          <div className="ac-marquee__track">
            <span>
              FULL-STACK DEVELOPER <span className="ac-dia-ink">✦</span>{' '}
              SYSTEMS THAT{' '}
              <span className="ac-ribbon-ink">SCALE FAST</span>{' '}
              <span className="ac-dia-ink">✦</span> ARCHITECTURE &amp; CODE{' '}
              <span className="ac-dia-ink">✦</span> WORK THAT HOLDS UP
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
