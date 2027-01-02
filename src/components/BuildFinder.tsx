import { ArrowRight } from 'lucide-react';
import {
  FINDER_QUESTIONS,
  PROFILE,
  type BuildAnswers,
  type BuildPlan,
} from '../data/portfolio';

interface BuildFinderProps {
  answers: BuildAnswers;
  plan: BuildPlan;
  onChange: (next: BuildAnswers) => void;
}

export function BuildFinder({ answers, plan, onChange }: BuildFinderProps) {
  return (
    <section
      id="ac-finder"
      className="ac-band ac-redbg ac-noise"
      data-nav-tone="red"
      data-xray="finder"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · qualify</span>
        <span className="ac-xr__v">
          Interactive 4-question scoping tool prints a tailored build receipt and pre-fills the contact email with project context.
        </span>
      </div>

      <div className="ac-wrap">
        <div className="ac-eyebrow" style={{ color: 'rgba(244,243,240,0.75)', marginBottom: 12 }}>
          08 / interactive scoping
        </div>
        <h2 className="ac-h2">scope a build.</h2>
        <p className="ac-lede" style={{ marginTop: 14 }}>
          Four quick questions. You get a recommended architecture, and your answers carry straight into the email brief.
        </p>

        <div className="ac-finder__grid">
          <div>
            {FINDER_QUESTIONS.map((q) => (
              <div key={q.id} className="ac-finder__q">
                <h3 className="ac-finder__q-title">
                  <span>{q.index}</span>
                  {q.question}
                </h3>
                <div className="ac-finder__opts" role="radiogroup" aria-label={q.question}>
                  {q.options.map((opt) => {
                    const active = answers[q.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`ac-opt ${active ? 'is-active' : ''}`}
                        onClick={() => onChange({ ...answers, [q.id]: opt })}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="ac-sheet" key={plan.title}>
            <div className="ac-sheet__head">
              <span className="ac-eyebrow" style={{ color: 'var(--red)' }}>
                your recommended build
              </span>
              <span style={{ fontFamily: 'var(--display)', fontWeight: 900, fontSize: 18 }}>
                AC<span className="ac-red-txt">.</span>
              </span>
            </div>

            <h3 className="ac-h3" style={{ fontSize: 'clamp(28px, 3vw, 40px)' }}>
              {plan.title}
            </h3>
            <p style={{ fontSize: 14.5, color: 'var(--mute)', lineHeight: 1.5, marginTop: 10 }}>
              {plan.subtitle}
            </p>

            <ol className="ac-sheet__list">
              {plan.components.map((item, idx) => (
                <li key={item}>
                  <span className="ac-sheet__num">{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            <div style={{ fontSize: 13, marginBottom: 22 }}>
              <strong>Capability:</strong> {plan.recommendedService}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <a href={plan.mailtoHref} className="ac-btn ac-btn--red">
                send this brief <ArrowRight size={15} />
              </a>
              <span className="ac-script" style={{ fontSize: 30 }}>
                {PROFILE.initials}.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
