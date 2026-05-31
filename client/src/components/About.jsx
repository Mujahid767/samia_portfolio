import { GraduationCap, MapPin, Mail, Code2 } from 'lucide-react';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Pharmacy Meets <span className="gradient-text">Artificial Intelligence</span></h2>
          <p className="section-subtitle">A unique blend of life sciences and cutting-edge technology, driven by curiosity and a passion for innovation.</p>
        </div>

        <div className="about-grid">
          <div className="about-image-wrap fade-up">
            <div className="about-image-card">
              <img src="/samia.jpg" alt="Samia Haque - AI Specialist" style={{ width:'100%', display:'block', maxHeight:'500px', objectFit:'cover', objectPosition:'center top' }}/>
            </div>
            {/* Decorative elements */}
            <div style={{
              position:'absolute', bottom:'-20px', right:'-20px',
              width:'120px', height:'120px', borderRadius:'50%',
              background:'radial-gradient(circle, rgba(139,92,246,0.3), transparent)',
              zIndex:-1
            }}/>
          </div>

          <div className="about-details fade-up" style={{ animationDelay:'0.2s' }}>
            <p className="about-tagline">🎯 From Pharmacy to AI — Redefining What's Possible</p>
            <p className="about-text">
              I'm <strong style={{color:'var(--text-primary)'}}>Samia Haque</strong>, a 2nd-year Pharmacy student at Bangladesh University who discovered a burning passion for technology and artificial intelligence. While my academic roots are in pharmaceutical sciences, I've independently built expertise in Python programming, AI automation, and generative AI systems.
            </p>
            <p className="about-text">
              My journey into tech is driven by one belief: <em style={{color:'var(--purple-light)'}}>AI is the most powerful tool of our generation</em>, and I want to be at the forefront of it. I specialize in building intelligent workflows using n8n, developing RAG-powered applications, and integrating LLMs into practical, real-world solutions.
            </p>

            <div className="about-info-grid">
              <div className="about-info-item">
                <div className="about-info-label"><GraduationCap size={11} style={{display:'inline', marginRight:4}}/>University</div>
                <div className="about-info-value">Bangladesh University</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">📚 Department</div>
                <div className="about-info-value">Pharmacy (2nd Year)</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label"><MapPin size={11} style={{display:'inline', marginRight:4}}/>Location</div>
                <div className="about-info-value">Bangladesh</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label"><Mail size={11} style={{display:'inline', marginRight:4}}/>Email</div>
                <div className="about-info-value" style={{fontSize:'12px'}}>samiahaque509@gmail.com</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">💼 Status</div>
                <div className="about-info-value" style={{color:'var(--cyan)'}}>Open to Work ✓</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label"><Code2 size={11} style={{display:'inline', marginRight:4}}/>Focus</div>
                <div className="about-info-value">AI & Automation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
