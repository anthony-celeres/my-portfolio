import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface StudioNavProps {
  xrayMode: boolean;
  soundOn: boolean;
  onToggleXray: () => void;
  onToggleSound: () => void;
}

const NAV_LINKS = [
  { href: '#ac-work', label: 'Work' },
  { href: '#ac-about', label: 'About' },
  { href: '#ac-services', label: 'Services' },
  { href: '#ac-roles', label: 'Tech Stack' },
  { href: '#ac-finder', label: 'Architecture' },
];

export function StudioNav({
  xrayMode,
  soundOn,
  onToggleXray,
  onToggleSound,
}: StudioNavProps) {
  const [tone, setTone] = useState<'light' | 'dark' | 'red'>('light');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeHref, setActiveHref] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));

      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-nav-tone], footer[data-nav-tone]'));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        const rect = el.getBoundingClientRect();
        if (rect.top <= 90) {
          const t = el.dataset.navTone as 'light' | 'dark' | 'red' | undefined;
          setTone(t || 'light');
          if (el.id) {
            const match = NAV_LINKS.find((l) => l.href === `#${el.id}`);
            if (match) setActiveHref(match.href);
          }
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClass = [
    'ac-nav',
    tone === 'dark' ? 'on-dark' : tone === 'red' ? 'on-red' : '',
    scrolled ? 'is-solid' : 'is-top',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={navClass}>
        <a href="#ac-top" className="ac-nav__brand" onClick={() => setMenuOpen(false)}>
          <img src="/ac-logo.png" alt="AC" className="ac-nav__logo-img" />
          <span className="ac-nav__brand-sub">AC Studio</span>
        </a>

        <nav className="ac-nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`ac-nav__link ${activeHref === item.href ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ac-nav__right">
          <button
            type="button"
            className={`ac-tg ${xrayMode ? 'is-on' : ''}`}
            aria-pressed={xrayMode}
            onClick={onToggleXray}
          >
            Code Audit
          </button>
          <button
            type="button"
            className={`ac-tg ${soundOn ? 'is-on' : ''}`}
            aria-pressed={soundOn}
            onClick={onToggleSound}
          >
            Sound
          </button>
          <a href="#ac-apply" className="ac-btn ac-btn--red ac-nav__cta">
            work with me <ArrowRight size={14} />
          </a>
        </div>

        <button
          type="button"
          className={`ac-burger ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <div
          className="ac-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <div className={`ac-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="ac-drawer__links">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ac-drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href="#ac-apply" className="ac-drawer__link" onClick={() => setMenuOpen(false)}>
            Work with me →
          </a>
        </div>

        <div className="ac-drawer__toggles">
          <button
            type="button"
            className={`ac-tg ${xrayMode ? 'is-on' : ''}`}
            onClick={onToggleXray}
          >
            Code Audit
          </button>
          <button
            type="button"
            className={`ac-tg ${soundOn ? 'is-on' : ''}`}
            onClick={onToggleSound}
          >
            Sound
          </button>
        </div>
      </div>
    </>
  );
}
