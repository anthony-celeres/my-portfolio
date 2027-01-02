import { useState } from 'react';
import { METHOD_STEPS } from '../data/portfolio';

export function MethodTrack() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="ac-method"
      className="ac-band ac-grey"
      data-nav-tone="light"
      data-xray="method"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · process</span>
        <span className="ac-xr__v">
          Turns abstract engineering discipline into six concrete steps from bottleneck diagnosis to shipping in production.
        </span>
      </div>

      <div className="ac-wrap">
        <div className="ac-eyebrow" style={{ marginBottom: 12 }}>
          06 / how i work
        </div>
        <h2 className="ac-h2">
          no random code.
          <br />
          <span className="ac-red-txt">every step has a job.</span>
        </h2>

        <div className="ac-method__grid">
          {METHOD_STEPS.map((step, i) => {
            const isActive = i === active;
            return (
              <button
                key={step.index}
                type="button"
                className={`ac-step-card ${isActive ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <div className="ac-eyebrow">{step.index}</div>
                <div>
                  <div className="ac-step-card__word">
                    {step.word}
                    <span>.</span>
                  </div>
                  <p style={{ fontWeight: 700, fontSize: 15, margin: '14px 0 6px' }}>
                    {step.summary}
                  </p>
                  <p style={{ fontSize: 13.5, color: 'var(--mute)', margin: 0, lineHeight: 1.5 }}>
                    {step.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ac-rail" role="tablist" aria-label="Method progress rail">
          {METHOD_STEPS.map((step, i) => (
            <button
              key={step.index}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`ac-rail__btn ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              {step.index} {step.word}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
