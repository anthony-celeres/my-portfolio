import { useState } from 'react';
import { PROFILE, STUDIO_PASS_STATS } from '../data/portfolio';

export function AboutStudioPass() {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [dragging, setDragging] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 16, ry: px * 18 });
  };

  const transform = `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`;

  return (
    <section
      className="ac-band ac-off"
      data-nav-tone="light"
      data-xray="studio-pass"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · tactile proof</span>
        <span className="ac-xr__v">
          Interactive 3D lanyard pass rewards curiosity with key stats on the back while pairing voice &amp; engineering rules.
        </span>
      </div>

      <div className="ac-wrap ac-about__grid">
        <div className="ac-pass-wrap">
          <div className="ac-lanyard" aria-hidden="true">
            <span className="ac-lanyard-text">AC STUDIO · ALL ACCESS</span>
          </div>

          <div
            className={`ac-pass ${dragging ? 'is-dragging' : ''}`}
            role="button"
            tabIndex={0}
            aria-label="Interactive Studio Pass. Click or press Enter to flip."
            data-cursor={flipped ? 'Flip front ↺' : 'Tap to flip ↻'}
            style={{ transform }}
            onPointerMove={(e) => {
              setDragging(true);
              handleMove(e);
            }}
            onPointerLeave={() => {
              setDragging(false);
              setTilt({ rx: 0, ry: 0 });
            }}
            onClick={() => setFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((prev) => !prev);
              }
            }}
          >
            {/* Front face */}
            <div className="ac-pass__face ac-pass__front">
              <div>
                <div className="ac-pass__slot" />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 12,
                  }}
                >
                  <span style={{ fontFamily: 'var(--display)', fontWeight: 900, fontSize: 18 }}>
                    AC<span className="ac-red-txt">.</span> Studio
                  </span>
                  <span className="ac-eyebrow">ALL-ACCESS</span>
                </div>
                <div className="ac-pass__photo">
                  <img src={PROFILE.avatarUrl} alt={PROFILE.name} />
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: 800,
                    fontSize: 26,
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                  }}
                >
                  {PROFILE.name}
                </div>
                <div style={{ fontSize: 13, color: 'var(--mute)', marginTop: 6 }}>
                  {PROFILE.role}
                </div>
              </div>
            </div>

            {/* Back face */}
            <div className="ac-pass__face ac-pass__back">
              <div>
                <div className="ac-pass__slot" />
                <div className="ac-eyebrow" style={{ color: 'rgba(244,243,240,0.75)' }}>
                  admit one · backstage
                </div>
                <div
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: 800,
                    fontSize: 28,
                    lineHeight: 0.96,
                    letterSpacing: '-0.035em',
                    marginTop: 10,
                  }}
                >
                  systems that hold up.
                </div>
              </div>

              <div>
                {STUDIO_PASS_STATS.map((s) => (
                  <div key={s.label} className="ac-pass__stat">
                    <span className="ac-pass__stat-val">{s.value}</span>
                    <span style={{ fontSize: 13, opacity: 0.88 }}>{s.label}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 10, opacity: 0.8 }}>
                  {PROFILE.location}
                </span>
                <span className="ac-script" style={{ color: 'var(--off)', fontSize: 30 }}>
                  Anthony
                </span>
              </div>
            </div>
          </div>

          <span className="ac-eyebrow">tilt · hover · tap to flip</span>
        </div>

        <div className="ac-about__copy">
          <h2 className="ac-h2">
            i don&apos;t just write code.{' '}
            <span className="ac-red-txt">i make systems hold up.</span>
          </h2>

          <p className="ac-lede" style={{ color: 'var(--ink)' }}>
            I&apos;m <strong>{PROFILE.name}</strong>, a Computer Science student at{' '}
            <strong>{PROFILE.school}</strong> building full-stack operational portals, civic
            AI/RAG assistants, and open-source Python libraries.
          </p>
          <p className="ac-lede">
            I work across the stack where architecture, hardware locality, and usable interfaces
            meet. Whether streamlining dormitory operations in <code>mahogany-syc</code>, grounding
            civil registry answers in <code>CLARA</code>, or wrapping <code>fio</code> into a GUI
            for PyPI users, the standard stays the same.
          </p>

          <div className="ac-about__rule">
            If it doesn&apos;t solve the real bottleneck, it doesn&apos;t belong.
          </div>

          <div className="ac-about__pills">
            <span className="ac-tag">{PROFILE.location}</span>
            <span className="ac-tag">{PROFILE.school}</span>
            <span className="ac-tag">Python · TypeScript · React · RAG</span>
          </div>

          <div>
            <span className="ac-script">{PROFILE.name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
