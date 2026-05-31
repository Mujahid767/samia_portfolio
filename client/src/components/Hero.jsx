import { useState, useEffect } from 'react';
import { ArrowDown, Download, Sparkles } from 'lucide-react';

const ROLES = [
  'AI Automation Specialist',
  'Python Developer',
  'Generative AI Engineer',
  'LLM & RAG Expert',
  'n8n Workflow Builder',
  'Agentic AI Developer',
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = ROLES[roleIdx];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(d => d.slice(0, -1)), 35);
      } else {
        setRoleIdx(i => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIdx]);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container hero-content">
        {/* Left */}
        <div className="fade-up">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for Projects & Collaborations
          </div>
          <h1 className="hero-name">
            Hi, I'm{' '}
            <span className="gradient-text">Samia Haque</span>
          </h1>
          <p className="hero-typewriter">
            I am a{' '}<span>{displayed}<span style={{ opacity: 0.6, animation: 'pulse 1s infinite' }}>|</span></span>
          </p>
          <p className="hero-desc">
            A pharmacy student turned tech enthusiast — blending scientific precision with cutting-edge AI to build intelligent automation systems and generative AI solutions that solve real problems.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              <Sparkles size={16} /> View My Work
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
              Get In Touch
            </button>
          </div>
          <div className="hero-stats">
            <div>
              <div className="hero-stat-num gradient-text">8+</div>
              <div className="hero-stat-label">Technologies</div>
            </div>
            <div>
              <div className="hero-stat-num gradient-text">AI</div>
              <div className="hero-stat-label">Focused</div>
            </div>
            <div>
              <div className="hero-stat-num gradient-text">∞</div>
              <div className="hero-stat-label">Curiosity</div>
            </div>
          </div>
        </div>

        {/* Right — Photo */}
        <div className="hero-photo-wrap fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="hero-photo-ring">
            <div className="hero-photo-glow" />
            <div className="hero-photo-inner">
              <img src="/samia.jpg" alt="Samia Haque" />
            </div>
            <div className="hero-float-badge b1">
              🐍 Python Expert
            </div>
            <div className="hero-float-badge b2">
              🤖 AI Specialist
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', animation:'float 2s ease-in-out infinite', cursor:'pointer', color:'var(--text-muted)' }}
        onClick={() => scrollTo('about')}>
        <ArrowDown size={20}/>
      </div>
    </section>
  );
}
