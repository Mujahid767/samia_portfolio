import { ExternalLink } from 'lucide-react';

export default function Certificates({ certificates }) {
  return (
    <section className="section" id="certificates" style={{ background:'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, var(--bg-primary) 100%)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Achievements</span>
          <h2 className="section-title">Certificates & <span className="gradient-text">Credentials</span></h2>
          <p className="section-subtitle">Verified certifications showcasing continuous learning and professional growth.</p>
        </div>

        <div className="certs-grid">
          {certificates.length === 0 ? (
            <div className="empty-state" style={{ gridColumn:'1/-1' }}>
              <div className="empty-state-icon">🏆</div>
              <p style={{color:'var(--text-muted)'}}>Certificates will be displayed here.</p>
            </div>
          ) : certificates.map((cert, i) => (
            <div key={cert.id} className="cert-card fade-up" style={{ animationDelay:`${i*0.1}s` }}>
              {cert.image_url
                ? <img src={cert.image_url} alt={cert.title} className="cert-img"/>
                : <div className="cert-img-placeholder">🏆</div>
              }
              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-date">{cert.date}</p>
                {cert.credential_url && (
                  <a href={cert.credential_url} target="_blank" rel="noopener noreferrer" className="cert-link">
                    <ExternalLink size={12}/> View Credential
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
