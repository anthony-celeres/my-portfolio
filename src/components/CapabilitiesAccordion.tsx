import { Plus } from 'lucide-react';
import { CAPABILITIES, EDUCATION } from '../data/portfolio';

export function CapabilitiesAccordion() {
  return (
    <section
      id="ac-services"
      className="ac-band ac-off"
      data-nav-tone="light"
      data-xray="capabilities"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · capabilities</span>
        <span className="ac-xr__v">
          Expandable accordion keeps technical depth, real experience (MMH · VSU, AI4Gov, PyPI), and education scannable.
        </span>
      </div>

      <div className="ac-wrap">
        <div className="ac-eyebrow" style={{ marginBottom: 12 }}>
          07 / capabilities &amp; ledger
        </div>
        <h2 className="ac-h2">
          not just features.
          <br />
          <span className="ac-red-txt">the whole stack.</span>
        </h2>

        <div className="ac-svc__list">
          {CAPABILITIES.map((cap, i) => (
            <details key={cap.index} className="ac-svc__item" open={i === 0}>
              <summary className="ac-svc__summary">
                <span className="ac-svc__idx">{cap.index}</span>
                <span className="ac-svc__title">{cap.title}</span>
                <span className="ac-svc__plus" aria-hidden="true">
                  <Plus size={22} />
                </span>
              </summary>

              <div className="ac-svc__body">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <p style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 20, margin: 0 }}>
                    {cap.summary}
                  </p>
                  <p className="ac-lede">{cap.detail}</p>

                  {cap.ledger && (
                    <div style={{ marginTop: 8, display: 'grid', gap: 14 }}>
                      {cap.ledger.map((exp) => (
                        <div
                          key={`${exp.company}-${exp.period}`}
                          style={{
                            borderTop: '1px solid var(--line)',
                            paddingTop: 12,
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                            <strong style={{ fontFamily: 'var(--display)', fontSize: 16 }}>
                              {exp.role} · {exp.company}
                            </strong>
                            <span className="ac-eyebrow">{exp.period}</span>
                          </div>
                          <p style={{ fontSize: 13.5, color: 'var(--mute)', margin: '6px 0 0', lineHeight: 1.5 }}>
                            {exp.highlight}
                          </p>
                        </div>
                      ))}

                      {EDUCATION.map((ed) => (
                        <div
                          key={ed.school}
                          style={{
                            borderTop: '1.5px solid var(--ink)',
                            paddingTop: 12,
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                            <strong style={{ fontFamily: 'var(--display)', fontSize: 16 }}>
                              {ed.degree} · {ed.school}
                            </strong>
                            <span className="ac-eyebrow">{ed.period}</span>
                          </div>
                          <p style={{ fontSize: 13.5, color: 'var(--mute)', margin: '6px 0 0' }}>
                            {ed.details}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="ac-svc__pills">
                  {cap.pills.map((pill) => (
                    <span key={pill} className="ac-tag">{pill}</span>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
