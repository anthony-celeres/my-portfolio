import { useState } from 'react';
import {
  CERTIFICATES_ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILLS,
} from '../../data/portfolio';

type NoteId = 'bio' | 'experience' | 'education' | 'certificates' | 'skills';

const NOTES: { id: NoteId; title: string; sub: string }[] = [
  { id: 'bio', title: 'About Me', sub: 'Frontend & Full-Stack' },
  { id: 'experience', title: 'Experience', sub: '2019 — Present' },
  { id: 'education', title: 'Education', sub: 'Degree & Certs' },
  { id: 'certificates', title: 'Certificates', sub: 'Certs & Awards' },
  { id: 'skills', title: 'Skills', sub: 'Tools & Stack' },
];

export function AboutApp() {
  const [activeNote, setActiveNote] = useState<NoteId>('bio');

  return (
    <div className="notes-layout">
      <aside className="notes-list" aria-label="Notes">
        {NOTES.map((note) => (
          <button
            key={note.id}
            type="button"
            className={`note-item ${activeNote === note.id ? 'active' : ''}`}
            onClick={() => setActiveNote(note.id)}
          >
            <div className="note-item-title">{note.title}</div>
            <div className="note-item-sub">{note.sub}</div>
          </button>
        ))}
      </aside>

      <div className="notes-content">
        {activeNote === 'bio' && (
          <>
            <div style={{ marginBottom: 16 }}>
              <h2 style={{ margin: 0 }}>Hey, I&apos;m {PROFILE.name}</h2>
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                {PROFILE.role} · {PROFILE.location}
              </div>
            </div>
            <p>
              I&apos;m an Open Source Developer on PyPI, AI4Gov Student Intern alumni, and Student
              Assistant at MMH Visayas State University. I build practical software across
              Python systems tooling, AI-Augmented Development with RAG, and full-stack web
              applications.
            </p>
            <p>
              My ongoing work includes <strong>auto-fio</strong> and <strong>cfm64</strong> on
              PyPI, <strong>CLARA</strong> (a RAG chatbot for civil registry documents), and{' '}
              <strong>mahogany-syc</strong> (a dormitory management portal with a complex
              occupant retention Evaluation System).
            </p>
            <div className="detail-card" style={{ marginTop: 14 }}>
              <div className="detail-label">Currently</div>
              <p>
                Maintaining PyPI libraries (auto-fio &amp; cfm64) and building mahogany-syc for
                MMH at Visayas State University.
              </p>
            </div>
            <p className="desktop-only" style={{ fontSize: 12, marginTop: 16 }}>
              Tip: Try dragging windows around, toggling Dark/Light mode &amp; wallpapers from
              Control Center (top-right), or pressing <strong>⌘K</strong> for Spotlight Search.
            </p>
          </>
        )}

        {activeNote === 'experience' && (
          <>
            <h2>Experience</h2>
            {EXPERIENCE.map((exp) => (
              <div key={exp.period} className="detail-card">
                <div className="detail-label">{exp.period}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{exp.role}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 6 }}>
                  {exp.company} · {exp.location}
                </div>
                <p>{exp.highlight}</p>
              </div>
            ))}
          </>
        )}

        {activeNote === 'education' && (
          <>
            <h2>Education</h2>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="detail-card">
                <div className="detail-label">{edu.period}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{edu.degree}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 6 }}>
                  {edu.school} · {edu.location}
                </div>
                <p>{edu.details}</p>
              </div>
            ))}
          </>
        )}

        {activeNote === 'certificates' && (
          <>
            <h2>Certificates &amp; Achievements</h2>
            {CERTIFICATES_ACHIEVEMENTS.map((item) => (
              <div key={item.title} className="detail-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span className="detail-label" style={{ marginBottom: 0 }}>
                    {item.year}
                  </span>
                  <span className="chip" style={{ fontSize: 10.5, padding: '2px 7px' }}>
                    {item.type}
                  </span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 6 }}>
                  {item.issuer}
                </div>
                <p>{item.details}</p>
              </div>
            ))}
          </>
        )}

        {activeNote === 'skills' && (
          <>
            <h2>Skills &amp; Stack</h2>
            {SKILLS.map((group) => (
              <div key={group.group} style={{ marginBottom: 16 }}>
                <div className="detail-label" style={{ marginBottom: 8 }}>
                  {group.group}
                </div>
                <div className="chip-row" style={{ marginBottom: 0 }}>
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
