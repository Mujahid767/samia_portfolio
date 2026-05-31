import { ExternalLink, GitBranch } from 'lucide-react';

const EMOJI_MAP = ['🤖', '🧠', '⚡', '🔮', '🌐', '🛠️', '📊', '🚀'];

export default function Projects({ projects }) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">Real-world AI and automation projects I've built to solve meaningful problems.</p>
        </div>

        <div className="projects-grid">
          {projects.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🚀</div>
              <p style={{color:'var(--text-muted)'}}>Projects coming soon — check back shortly!</p>
            </div>
          ) : projects.map((p, i) => (
            <div key={p.id} className="project-card fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              {p.image_url
                ? <img src={p.image_url} alt={p.title} className="project-img" />
                : <div className="project-img-placeholder">{EMOJI_MAP[i % EMOJI_MAP.length]}</div>
              }
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                {p.tags && p.tags.length > 0 && (
                  <div className="project-tags">
                    {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
                  </div>
                )}
                <div className="project-links">
                  {p.live_url && (
                    <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                      <ExternalLink size={13}/> Live Demo
                    </a>
                  )}
                  {p.github_url && (
                    <a href={p.github_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      <GitBranch size={13}/> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
