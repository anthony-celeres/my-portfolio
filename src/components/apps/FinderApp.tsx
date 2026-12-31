import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Folder,
  Layers,
  LayoutGrid,
  List,
  Palette,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/portfolio';

interface FinderAppProps {
  activeProjectId: string | null;
  onSelectProjectId: (id: string | null) => void;
}

const CATEGORIES: { id: 'All' | ProjectCategory; label: string; color: string }[] = [
  { id: 'All', label: 'All Projects', color: '#0A84FF' },
  { id: 'Full-Stack', label: 'Full-Stack', color: '#FF453A' },
  { id: 'AI / RAG', label: 'AI / RAG', color: '#30D158' },
  { id: 'Open Source', label: 'Open Source', color: '#FF9F0A' },
];

function ProjectGlyph({ iconKey, size }: { iconKey: ProjectItem['iconKey']; size: number }) {
  switch (iconKey) {
    case 'activity':
      return <Activity size={size} strokeWidth={2.1} />;
    case 'palette':
      return <Palette size={size} strokeWidth={2.1} />;
    case 'layers':
      return <Layers size={size} strokeWidth={2.1} />;
    case 'shoppingBag':
      return <ShoppingBag size={size} strokeWidth={2.1} />;
  }
}

export function FinderApp({ activeProjectId, onSelectProjectId }: FinderAppProps) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [query, setQuery] = useState('');
  const [detailTab, setDetailTab] = useState<'overview' | 'architecture'>('overview');

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const activeProject = useMemo(
    () => (activeProjectId ? PROJECTS.find((p) => p.id === activeProjectId) ?? null : null),
    [activeProjectId],
  );

  const openProject = (id: string) => {
    setDetailTab('overview');
    onSelectProjectId(id);
  };

  return (
    <div className="finder-shell">
      {/* Authentic Finder Toolbar */}
      <div className={`finder-toolbar ${activeProject ? 'in-detail' : ''}`}>
        <div className={`finder-toolbar-left ${activeProject ? '' : 'desktop-only'}`}>
          <button
            type="button"
            className="finder-nav-btn"
            disabled={!activeProject}
            onClick={() => onSelectProjectId(null)}
            aria-label="Back to Projects"
            title="Back"
          >
            <ChevronLeft size={16} strokeWidth={2.2} />
          </button>

          <div className="finder-breadcrumb">
            <button
              type="button"
              className="finder-crumb-btn"
              onClick={() => onSelectProjectId(null)}
            >
              {category === 'All' ? 'Projects' : category}
            </button>
            {activeProject && (
              <>
                <span className="finder-crumb-sep">›</span>
                <span className="finder-crumb-current">{activeProject.title}</span>
              </>
            )}
          </div>
        </div>

        {!activeProject && (
          <div className="finder-toolbar-right">
            <div className="finder-view-switch desktop-only" role="group" aria-label="View mode">
              <button
                type="button"
                className={`finder-tool-icon ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Icon view"
                title="Icon view"
              >
                <LayoutGrid size={14} />
              </button>
              <button
                type="button"
                className={`finder-tool-icon ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
                title="List view"
              >
                <List size={14} />
              </button>
            </div>

            <label className="finder-search">
              <Search size={13} />
              <input
                type="text"
                placeholder="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search projects"
              />
            </label>
          </div>
        )}
      </div>

      {/* Main 2-Column Body (Sidebar + Browse/Detail Pane) */}
      <div className={`finder-body ${activeProject ? 'in-detail' : ''}`}>
        <aside className="finder-sidebar" aria-label="Project categories">
          <div className="sidebar-heading">Favorites</div>
          <button
            type="button"
            className={`sidebar-item ${category === 'All' ? 'active' : ''}`}
            onClick={() => {
              setCategory('All');
              onSelectProjectId(null);
            }}
          >
            <span className="sidebar-item-left">
              <Folder size={14} />
              <span>All Projects</span>
            </span>
            <span className="sidebar-count">{PROJECTS.length}</span>
          </button>

          <div className="sidebar-heading" style={{ marginTop: 12 }}>
            Tags
          </div>
          {CATEGORIES.filter((c) => c.id !== 'All').map((cat) => {
            const count = PROJECTS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                className={`sidebar-item ${category === cat.id ? 'active' : ''}`}
                onClick={() => {
                  setCategory(cat.id);
                  onSelectProjectId(null);
                }}
              >
                <span className="sidebar-item-left">
                  <span className="tag-dot" style={{ background: cat.color }} />
                  <span>{cat.label}</span>
                </span>
                <span className="sidebar-count">{count}</span>
              </button>
            );
          })}
        </aside>

        <div className="finder-main">
          {activeProject ? (
            <div className="finder-detail">
              <div className="finder-detail-hero">
                <span
                  className="app-squircle"
                  style={{
                    width: 58,
                    height: 58,
                    flexShrink: 0,
                    background: activeProject.iconGradient,
                  }}
                >
                  <ProjectGlyph iconKey={activeProject.iconKey} size={28} />
                </span>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="preview-header" style={{ marginBottom: 4 }}>
                    <h2 className="preview-title">{activeProject.title}</h2>
                    <span
                      className="preview-badge"
                      style={{ background: activeProject.tagColor }}
                    >
                      {activeProject.category}
                    </span>
                  </div>
                  <div className="preview-subtitle">
                    {activeProject.subtitle} · {activeProject.year}
                  </div>
                </div>
              </div>

              <p className="preview-summary">{activeProject.summary}</p>

              <div className="metrics-row">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="metric-pill">
                    <div className="metric-val">{m.value}</div>
                    <div className="metric-lbl">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="chip-row">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="segmented" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={detailTab === 'overview'}
                  className={`seg-btn ${detailTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setDetailTab('overview')}
                >
                  Overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={detailTab === 'architecture'}
                  className={`seg-btn ${detailTab === 'architecture' ? 'active' : ''}`}
                  onClick={() => setDetailTab('architecture')}
                >
                  Architecture
                </button>
              </div>

              {detailTab === 'overview' ? (
                <>
                  <div className="detail-card">
                    <div className="detail-label">Challenge</div>
                    <p>{activeProject.challenge}</p>
                  </div>
                  <div className="detail-card">
                    <div className="detail-label">Solution</div>
                    <p>{activeProject.solution}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="detail-card">
                    <div className="detail-label">Frontend</div>
                    <p>{activeProject.architecture.frontend}</p>
                  </div>
                  <div className="detail-card">
                    <div className="detail-label">API &amp; Realtime</div>
                    <p>{activeProject.architecture.api}</p>
                  </div>
                  <div className="detail-card">
                    <div className="detail-label">Data &amp; Infra</div>
                    <p>{activeProject.architecture.infra}</p>
                  </div>
                </>
              )}

              <div className="action-row">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mac-btn-primary"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mac-btn-secondary"
                >
                  <Code2 size={13} />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          ) : visibleProjects.length === 0 ? (
            <div className="finder-empty">
              No projects match &ldquo;{query}&rdquo;.
            </div>
          ) : viewMode === 'grid' ? (
            <div className="finder-grid">
              {visibleProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="finder-grid-item"
                  onClick={() => openProject(project.id)}
                >
                  <span
                    className="app-squircle finder-grid-icon"
                    style={{ background: project.iconGradient }}
                  >
                    <ProjectGlyph iconKey={project.iconKey} size={28} />
                  </span>
                  <div className="finder-grid-text">
                    <span className="finder-grid-name">{project.title}</span>
                    <span className="finder-grid-sub mobile-only">{project.subtitle}</span>
                    <span className="finder-grid-meta">
                      {project.category} · {project.year}
                    </span>
                  </div>
                  <ChevronRight size={16} className="finder-grid-chevron mobile-only" aria-hidden="true" />
                </button>
              ))}
            </div>
          ) : (
            <div className="finder-table" role="list">
              <div className="finder-table-head">
                <span>Name</span>
                <span>Category</span>
                <span>Year</span>
              </div>
              {visibleProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="finder-table-row"
                  onClick={() => openProject(project.id)}
                >
                  <span className="finder-table-name">
                    <span
                      className="app-squircle"
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        flexShrink: 0,
                        background: project.iconGradient,
                      }}
                    >
                      <ProjectGlyph iconKey={project.iconKey} size={13} />
                    </span>
                    <span>{project.title}</span>
                  </span>
                  <span className="finder-table-cat">{project.category}</span>
                  <span className="finder-table-year">{project.year}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Finder Status Bar */}
      <div className="finder-statusbar">
        <span>
          {activeProject
            ? `${activeProject.title} · ${activeProject.category}`
            : `${visibleProjects.length} ${visibleProjects.length === 1 ? 'item' : 'items'}`}
        </span>
        <span className="desktop-only">Anthony › Projects</span>
      </div>
    </div>
  );
}
