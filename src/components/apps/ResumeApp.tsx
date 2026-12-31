import { Printer } from 'lucide-react';
import {
  CERTIFICATES_ACHIEVEMENTS,
  CONTACT_EMAIL,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILLS,
} from '../../data/portfolio';

interface ResumeAppProps {
  avatarSrc: string;
}

export function ResumeApp({ avatarSrc }: ResumeAppProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="preview-toolbar">
        <span style={{ color: 'var(--ink-muted)' }}>Resume.pdf · 1 Page</span>
        <button
          type="button"
          className="mac-btn-secondary"
          style={{ padding: '4px 10px', fontSize: 11.5 }}
          onClick={() => window.print()}
        >
          <Printer size={13} />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <div className="resume-scroll">
        <article className="resume-sheet">
          <div className="resume-header-row">
            <img
              src={avatarSrc}
              alt={PROFILE.name}
              className="resume-avatar"
            />
            <div>
              <h2>{PROFILE.name}</h2>
              <div style={{ fontSize: 12.5, color: '#6e6e73', marginTop: 3 }}>
                {PROFILE.role} · {PROFILE.location} · {CONTACT_EMAIL}
              </div>
            </div>
          </div>

          <h3>Summary</h3>
          <p style={{ fontSize: 12.5, lineHeight: 1.55, margin: 0, color: '#3a3a3c' }}>
            Full-Stack &amp; Open Source Developer focused on Python libraries (PyPI), AI-Augmented
            Development with RAG systems, and institutional web applications. Builder of{' '}
            <strong>mahogany-syc</strong>, <strong>CLARA</strong>, <strong>auto-fio</strong>, and{' '}
            <strong>cfm64</strong>.
          </p>

          <h3>Experience</h3>
          {EXPERIENCE.map((exp) => (
            <div key={exp.period} className="resume-entry">
              <div className="resume-entry-head">
                <span>
                  {exp.role} — {exp.company}
                </span>
                <span style={{ color: '#6e6e73', fontWeight: 500 }}>{exp.period}</span>
              </div>
              <div className="resume-entry-sub">{exp.location}</div>
              <p style={{ fontSize: 12, color: '#3a3a3c', margin: '4px 0 0', lineHeight: 1.48 }}>
                {exp.highlight}
              </p>
            </div>
          ))}

          <h3>Education</h3>
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="resume-entry">
              <div className="resume-entry-head">
                <span>
                  {edu.degree} — {edu.school}
                </span>
                <span style={{ color: '#6e6e73', fontWeight: 500 }}>{edu.period}</span>
              </div>
              <div className="resume-entry-sub">{edu.location}</div>
              <p style={{ fontSize: 12, color: '#3a3a3c', margin: '4px 0 0', lineHeight: 1.48 }}>
                {edu.details}
              </p>
            </div>
          ))}

          <h3>Certificates &amp; Achievements</h3>
          {CERTIFICATES_ACHIEVEMENTS.map((item) => (
            <div key={item.title} className="resume-entry">
              <div className="resume-entry-head">
                <span>
                  {item.title} — {item.issuer}
                </span>
                <span style={{ color: '#6e6e73', fontWeight: 500 }}>{item.year}</span>
              </div>
              <div className="resume-entry-sub">{item.type}</div>
              <p style={{ fontSize: 12, color: '#3a3a3c', margin: '4px 0 0', lineHeight: 1.48 }}>
                {item.details}
              </p>
            </div>
          ))}

          <h3>Core Skills</h3>
          {SKILLS.map((g) => (
            <div key={g.group} style={{ fontSize: 12, color: '#3a3a3c', marginBottom: 5 }}>
              <strong>{g.group}:</strong> {g.items.join(', ')}
            </div>
          ))}
        </article>
      </div>
    </div>
  );
}
