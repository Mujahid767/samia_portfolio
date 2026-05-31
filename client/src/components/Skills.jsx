import { useState, useEffect, useRef } from 'react';

const CATEGORIES = ['All', 'AI/ML', 'Automation', 'Programming'];

export default function Skills({ skills }) {
  const [active, setActive] = useState('All');
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const filtered = active === 'All' ? skills : skills.filter(s => s.category === active);

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Expertise</span>
          <h2 className="section-title">My <span className="gradient-text">Skills & Tools</span></h2>
          <p className="section-subtitle">Technologies I've mastered to build intelligent, automated, and AI-powered solutions.</p>
        </div>

        <div className="skills-categories">
          {CATEGORIES.map(c => (
            <button key={c} className={`skill-cat-btn ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>

        <div className="skills-grid" ref={ref}>
          {filtered.map(skill => (
            <div key={skill.id} className="skill-card">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ width: animated ? `${skill.level}%` : '0%' }} />
              </div>
              <span className="skill-category-tag">{skill.category}</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ color:'var(--text-muted)', textAlign:'center', padding:'40px', gridColumn:'1/-1' }}>
              No skills in this category yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
