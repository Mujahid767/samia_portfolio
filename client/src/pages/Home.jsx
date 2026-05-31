import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  const [data, setData] = useState({ skills: [], projects: [], certificates: [] });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/skills').then(r => r.json()),
      fetch('/api/projects').then(r => r.json()),
      fetch('/api/certificates').then(r => r.json()),
    ]).then(([skills, projects, certificates]) => {
      setData({ skills, projects, certificates });
    }).catch(console.error);
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills skills={data.skills} />
      <Projects projects={data.projects} />
      <Certificates certificates={data.certificates} />
      <Contact showToast={showToast} />
      <Footer />
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
        </div>
      )}
    </>
  );
}
