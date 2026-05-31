import { useState } from 'react';
import { Send, Mail } from 'lucide-react';

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: '', email: '', subject: '', message: '' });
      showToast('Message sent! Samia will get back to you soon. ✨', 'success');
    }, 1500);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Let's <span className="gradient-text">Work Together</span></h2>
          <p className="section-subtitle">Have a project in mind or want to collaborate? I'd love to hear from you!</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info fade-up">
            <h3>Get In Touch</h3>
            <p>
              I'm always excited about new opportunities in AI, automation, and generative AI projects. Whether you need a Python developer, an AI workflow builder, or just want to connect — reach out!
            </p>
            <div className="social-links">
              <a href="mailto:samiahaque509@gmail.com" className="social-link">
                <div className="social-icon" style={{ background:'rgba(234,67,53,0.15)' }}>✉️</div>
                <div>
                  <div className="social-name">Email</div>
                  <div className="social-handle">samiahaque509@gmail.com</div>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/samia-haque-4a853a354/" target="_blank" rel="noopener noreferrer" className="social-link">
                <div className="social-icon" style={{ background:'rgba(10,102,194,0.15)' }}>💼</div>
                <div>
                  <div className="social-name">LinkedIn</div>
                  <div className="social-handle">samia-haque-4a853a354</div>
                </div>
              </a>
              <a href="https://www.facebook.com/emdadsadek" target="_blank" rel="noopener noreferrer" className="social-link">
                <div className="social-icon" style={{ background:'rgba(24,119,242,0.15)' }}>📘</div>
                <div>
                  <div className="social-name">Facebook</div>
                  <div className="social-handle">Samia Haque</div>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form fade-up" onSubmit={handleSubmit} style={{ animationDelay:'0.2s' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input className="form-input" type="text" placeholder="John Doe" required
                  value={form.name} onChange={e => setForm(f => ({...f, name:e.target.value}))}/>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" placeholder="john@example.com" required
                  value={form.email} onChange={e => setForm(f => ({...f, email:e.target.value}))}/>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input className="form-input" type="text" placeholder="Project Collaboration / Hire Request"
                value={form.subject} onChange={e => setForm(f => ({...f, subject:e.target.value}))}/>
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" placeholder="Tell me about your project or idea..." required
                value={form.message} onChange={e => setForm(f => ({...f, message:e.target.value}))}/>
            </div>
            <button type="submit" className="btn btn-primary" disabled={sending} style={{ alignSelf:'flex-start' }}>
              {sending ? '⏳ Sending...' : <><Send size={15}/> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
