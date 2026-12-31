import { useEffect, useRef, useState } from 'react';
import {
  PROJECTS,
  SKILLS,
  type AppId,
  type AppearanceMode,
} from '../../data/portfolio';

interface TerminalAppProps {
  onOpenApp: (id: AppId) => void;
  onSetAppearance: (mode: AppearanceMode) => void;
  onCycleWallpaper: () => void;
}

interface TermLine {
  id: number;
  type: 'cmd' | 'out' | 'accent' | 'muted';
  text: string;
}

const INITIAL_LINES: TermLine[] = [
  { id: 1, type: 'accent', text: 'macOS Portfolio Shell v2.0 — type "help" to list commands.' },
  { id: 2, type: 'muted', text: 'Try: neofetch, projects, skills, open finder, theme light, wallpaper' },
];

export function TerminalApp({
  onOpenApp,
  onSetAppearance,
  onCycleWallpaper,
}: TerminalAppProps) {
  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(3);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const append = (entries: Omit<TermLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: nextIdRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((h) => [cmd, ...h]);
    setHistIdx(-1);

    const lower = cmd.toLowerCase();
    append([{ type: 'cmd', text: cmd }]);

    if (lower === 'clear') {
      setLines([]);
      return;
    }

    if (lower === 'help') {
      append([
        { type: 'accent', text: 'Available commands:' },
        { type: 'out', text: '  whoami           Show developer profile' },
        { type: 'out', text: '  neofetch         Print portfolio specs' },
        { type: 'out', text: '  ls / projects    List featured projects' },
        { type: 'out', text: '  skills           Show tech stack groups' },
        { type: 'out', text: '  open <app>       Open finder | about | resume | mail' },
        { type: 'out', text: '  theme <mode>     Switch theme: light | dark' },
        { type: 'out', text: '  wallpaper        Cycle desktop wallpaper' },
        { type: 'out', text: '  clear            Clear terminal output' },
      ]);
      return;
    }

    if (lower === 'whoami') {
      append([
        { type: 'out', text: 'Anthony Celeres — Full-Stack & Open Source Developer' },
        { type: 'muted', text: 'PyPI Author (auto-fio, cfm64) · AI4Gov Intern · MMH VSU' },
      ]);
      return;
    }

    if (lower === 'neofetch') {
      append([
        { type: 'accent', text: 'anthony@macbook-pro' },
        { type: 'muted', text: '-------------------' },
        { type: 'out', text: 'OS:       macOS Portfolio Edition' },
        { type: 'out', text: 'Role:     Full-Stack & Open Source Developer' },
        { type: 'out', text: 'Focus:    Python/PyPI, RAG & AI-Augmented Dev, Web Portals' },
        { type: 'out', text: 'Projects: mahogany-syc, CLARA, auto-fio, cfm64' },
      ]);
      return;
    }

    if (lower === 'ls' || lower === 'projects') {
      append(
        PROJECTS.map((p) => ({
          type: 'out',
          text: `• ${p.title.padEnd(18)} [${p.category}]  ${p.year}`,
        })),
      );
      return;
    }

    if (lower === 'skills') {
      append(
        SKILLS.map((g) => ({
          type: 'out',
          text: `${g.group}: ${g.items.join(', ')}`,
        })),
      );
      return;
    }

    if (lower === 'wallpaper') {
      onCycleWallpaper();
      append([{ type: 'accent', text: 'Switched desktop wallpaper.' }]);
      return;
    }

    if (lower === 'theme light' || lower === 'theme dark') {
      const mode: AppearanceMode = lower.endsWith('light') ? 'light' : 'dark';
      onSetAppearance(mode);
      append([{ type: 'accent', text: `Appearance set to ${mode} mode.` }]);
      return;
    }

    if (lower.startsWith('open ')) {
      const target = lower.replace('open ', '').trim();
      const map: Record<string, AppId> = {
        finder: 'finder',
        projects: 'finder',
        about: 'about',
        notes: 'about',
        resume: 'resume',
        mail: 'mail',
        contact: 'mail',
      };
      const appId = map[target];
      if (appId) {
        onOpenApp(appId);
        append([{ type: 'accent', text: `Launching ${target}...` }]);
      } else {
        append([{ type: 'muted', text: `Unknown app "${target}". Try: finder, about, resume, mail.` }]);
      }
      return;
    }

    append([{ type: 'muted', text: `zsh: command not found: ${cmd}. Type "help" for options.` }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(history.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
      {lines.map((line) => (
        <div key={line.id} className="term-line">
          {line.type === 'cmd' ? (
            <>
              <span className="term-prompt">anthony@macbook-pro ~ % </span>
              <span>{line.text}</span>
            </>
          ) : (
            <span
              className={
                line.type === 'accent'
                  ? 'term-accent'
                  : line.type === 'muted'
                    ? 'term-muted'
                    : ''
              }
            >
              {line.text}
            </span>
          )}
        </div>
      ))}

      <div className="term-input-row">
        <span className="term-prompt">anthony@macbook-pro ~ %</span>
        <input
          ref={inputRef}
          type="text"
          className="term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
