import { PROFILE } from '../data/portfolio';

interface StudioFooterProps {
  onReplayIntro: () => void;
}

export function StudioFooter({ onReplayIntro }: StudioFooterProps) {
  return (
    <footer className="ac-foot" data-nav-tone="dark">
      <div className="ac-wrap">
        <div className="ac-foot__top">
          <div>
            <div className="ac-eyebrow" style={{ marginBottom: 10 }}>DISCIPLINES</div>
            <div style={{ fontSize: 15, lineHeight: 1.7 }}>
              Full-Stack Web Portals
              <br />
              AI / RAG Systems
              <br />
              Python &amp; PyPI Libraries
            </div>
          </div>

          <div>
            <div className="ac-eyebrow" style={{ marginBottom: 10 }}>LOCATION</div>
            <div style={{ fontSize: 15, lineHeight: 1.7 }}>
              {PROFILE.location}
              <br />
              {PROFILE.school}
              <br />
              Available for select collaborations.
            </div>
          </div>

          <div>
            <div className="ac-eyebrow" style={{ marginBottom: 10 }}>NAVIGATE</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15 }}>
              <a href="#ac-work">Work ↗</a>
              <a href="#ac-services">Capabilities ↗</a>
              <a href="#ac-finder">Scope a build ↗</a>
              <a href="#ac-apply">Contact ↗</a>
            </div>
          </div>
        </div>

        <div className="ac-foot__wordmark" aria-hidden="true">
          AC<span>.</span>
        </div>

        <div className="ac-foot__base">
          <span>© 2026 AC Studio · {PROFILE.name}</span>
          <button
            type="button"
            style={{
              textDecoration: 'underline',
              textUnderlineOffset: 4,
              color: 'var(--off)',
              fontFamily: 'var(--mono)',
              fontSize: 11,
            }}
            onClick={onReplayIntro}
          >
            Replay intro
          </button>
          <span>Designed &amp; Built by {PROFILE.name}</span>
        </div>
      </div>
    </footer>
  );
}
