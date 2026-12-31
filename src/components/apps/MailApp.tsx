import { useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { CONTACT_EMAIL } from '../../data/portfolio';

interface MailAppProps {
  onCopyEmail: () => void;
  copiedEmail: boolean;
}

export function MailApp({ onCopyEmail, copiedEmail }: MailAppProps) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setSubject('');
    setMessage('');
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <form className="mail-body" onSubmit={handleSend}>
      <div className="mail-field">
        <span className="mail-field-label">To:</span>
        <span style={{ fontWeight: 500, flex: 1 }}>{CONTACT_EMAIL}</span>
        <button
          type="button"
          className="mac-btn-secondary"
          style={{ padding: '4px 10px', fontSize: 11.5 }}
          onClick={onCopyEmail}
        >
          {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
          <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="mail-field">
        <span className="mail-field-label">Subject:</span>
        <input
          type="text"
          className="mail-input"
          placeholder="Let's build something together"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>

      <textarea
        className="mail-textarea"
        placeholder={
          sent
            ? 'Message sent! (Demo mode — no email was actually transmitted.)'
            : 'Write a quick note about your project, team, or role…'
        }
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <div className="mail-footer">
        <div className="mail-social-links">
          <a
            href="https://github.com/anthony-celeres"
            target="_blank"
            rel="noreferrer"
            className="mail-social-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/aceleres-nimbus"
            target="_blank"
            rel="noreferrer"
            className="mail-social-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
            </svg>
          </a>
          <a
            href="https://x.com/tonioJPEG"
            target="_blank"
            rel="noreferrer"
            className="mail-social-btn"
            aria-label="X"
            title="X"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
            </svg>
          </a>
        </div>

        <button type="submit" className="mac-btn-primary">
          {sent ? <Check size={13} /> : <Send size={13} />}
          <span>{sent ? 'Sent' : 'Send Message'}</span>
        </button>
      </div>
    </form>
  );
}
