import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a className="navbar-logo" href="/">SH<span style={{color:'var(--cyan)'}}>.</span></a>
        <button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)}>
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {['about','skills','projects','certificates','contact'].map(s => (
            <button key={s} className="nav-link" onClick={() => scrollTo(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
          <a className="nav-admin-btn" href="/admin">
            <Zap size={13} style={{display:'inline', marginRight:4}}/> Admin
          </a>
        </div>
      </div>
    </nav>
  );
}
