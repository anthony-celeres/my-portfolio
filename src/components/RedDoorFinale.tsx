import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import {
  CONTACT_EMAIL,
  PROFILE,
  SOCIAL_LINKS,
  type BuildPlan,
} from '../data/portfolio';

interface RedDoorFinaleProps {
  plan: BuildPlan;
}

export function RedDoorFinale({ plan }: RedDoorFinaleProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="ac-apply"
      className="ac-door"
      data-nav-tone="dark"
      data-xray="door"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · convert</span>
        <span className="ac-xr__v">
          Theatrical Red Door finale turns contact into a memorable click while carrying the user&apos;s Scope a Build recommendation forward.
        </span>
      </div>

      <div className="ac-door__floor" aria-hidden="true" />

      <div className="ac-wrap ac-door__grid">
        {!open ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22 }}>
              <span className="ac-pill ac-pill--dark">
                <span className="ac-dot" aria-hidden="true" />
                after hours
              </span>

              <h2 className="ac-h2">
                You&apos;ve seen what I build.{' '}
                <span className="ac-red-lit">Your move.</span>
              </h2>

              <p className="ac-lede">
                Open the door for direct contact, email copy, socials, and your attached{' '}
                <strong>{plan.title}</strong> brief.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
                <button
                  type="button"
                  className="ac-btn ac-btn--red"
                  onClick={() => setOpen(true)}
                >
                  Open the Red Door <ArrowRight size={15} />
                </button>
                <a
                  href={plan.mailtoHref}
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 13.5,
                    textDecoration: 'underline',
                    textUnderlineOffset: 4,
                    color: 'rgba(244,243,240,0.8)',
                  }}
                >
                  skip the door, email directly ↗
                </a>
              </div>
            </div>

            <div className="ac-door__stage">
              <span className="ac-pill ac-pill--dark" style={{ fontSize: 11 }}>
                tap the door
              </span>
              <div className="ac-door__frame">
                <div className="ac-door__inside">
                  <span className="ac-eyebrow" style={{ color: 'var(--red)' }}>WELCOME IN</span>
                  <span style={{ fontFamily: 'var(--display)', fontWeight: 900, fontSize: 42 }}>
                    AC<span className="ac-red-txt">.</span>
                  </span>
                </div>
                <button
                  type="button"
                  className="ac-door__leaf"
                  aria-label="Open the Red Door to reveal contact details"
                  data-cursor="Open door →"
                  onClick={() => setOpen(true)}
                >
                  <div className="ac-door__panel" />
                  <div className="ac-door__panel" />
                  <span className="ac-door__knob" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="ac-door__room" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 24 }}>
              <button
                type="button"
                className="ac-btn ac-btn--ghost"
                style={{ padding: '8px 14px', fontSize: 12 }}
                onClick={() => setOpen(false)}
              >
                <ArrowLeft size={14} /> close the door
              </button>
              <span className="ac-eyebrow" style={{ color: 'var(--red)' }}>
                attached brief · {plan.title}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 36, alignItems: 'start' }}>
              <div>
                <h2 className="ac-h2" style={{ fontSize: 'clamp(36px, 4.8vw, 68px)' }}>
                  got a system worth building?{' '}
                  <span className="ac-red-txt">let&apos;s ship it.</span>
                </h2>
                <p className="ac-lede" style={{ marginTop: 16 }}>
                  Reach out for full-stack web portals, civic/AI RAG systems, or open-source Python collaborations. Based in {PROFILE.location}.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                  <a href={plan.mailtoHref} className="ac-btn ac-btn--red">
                    <Mail size={15} /> send {plan.title} brief
                  </a>
                  <button
                    type="button"
                    className="ac-btn ac-btn--ink"
                    onClick={handleCopy}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Copied email' : CONTACT_EMAIL}
                  </button>
                </div>
              </div>

              <div style={{ borderTop: '2px solid var(--ink)' }}>
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '18px 4px',
                      borderBottom: '1.5px solid var(--line)',
                      fontFamily: 'var(--display)',
                      fontWeight: 800,
                      fontSize: 22,
                    }}
                  >
                    <span>
                      <span className="ac-eyebrow" style={{ marginRight: 12, color: 'var(--red)' }}>
                        {s.index}
                      </span>
                      {s.label}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontFamily: 'var(--mono)', fontWeight: 400, color: 'var(--mute)' }}>
                      {s.handle} <ExternalLink size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
