import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, LogOut, Shield } from 'lucide-react';

/* ─── Toast ─── */
function Toast({ toast }) {
  if (!toast) return null;
  return <div className={`toast ${toast.type}`}>{toast.type === 'success' ? '✅' : '❌'} {toast.msg}</div>;
}

/* ─── Password Gate ─── */
function PasswordGate({ onAuth }) {
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (pw === 'bird') { onAuth(); }
    else { setError('Incorrect password. Try again.'); setPw(''); }
  };

  return (
    <div className="gate-wrap">
      <div className="gate-bg"/>
      <div className="gate-card">
        <div className="gate-icon">🔐</div>
        <h2 className="gate-title gradient-text">Admin Access</h2>
        <p className="gate-subtitle">Enter your password to manage portfolio content</p>
        <form className="gate-form" onSubmit={submit}>
          <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={pw}
            onChange={e => { setPw(e.target.value); setError(''); }}
            autoFocus
          />
          {error && <p className="gate-error">⚠️ {error}</p>}
          <button type="submit" className="btn btn-primary">
            <Shield size={15}/> Enter Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}

/* ─── Modal ─── */
function Modal({ title, children, onClose }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal fade-up">
        <button className="modal-close" onClick={onClose}><X size={18}/></button>
        <h2 className="gradient-text">{title}</h2>
        {children}
      </div>
    </div>
  );
}

/* ─── Project Form ─── */
function ProjectForm({ initial = {}, onSave, onClose }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    description: initial.description || '',
    tags: (initial.tags || []).join(', '),
    image_url: initial.image_url || '',
    live_url: initial.live_url || '',
    github_url: initial.github_url || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) });
  };

  return (
    <form className="modal-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Project Title *</label>
        <input className="form-input" required value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} placeholder="e.g. RAG Chatbot System"/>
      </div>
      <div className="form-group">
        <label className="form-label">Description *</label>
        <textarea className="form-textarea" required value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} placeholder="Describe the project..."/>
      </div>
      <div className="form-group">
        <label className="form-label">Tags (comma-separated)</label>
        <input className="form-input" value={form.tags} onChange={e => setForm(f=>({...f,tags:e.target.value}))} placeholder="Python, LangChain, RAG"/>
      </div>
      <div className="form-group">
        <label className="form-label">Image URL</label>
        <input className="form-input" value={form.image_url} onChange={e => setForm(f=>({...f,image_url:e.target.value}))} placeholder="https://..."/>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
        <div className="form-group">
          <label className="form-label">Live URL</label>
          <input className="form-input" value={form.live_url} onChange={e => setForm(f=>({...f,live_url:e.target.value}))} placeholder="https://..."/>
        </div>
        <div className="form-group">
          <label className="form-label">GitHub URL</label>
          <input className="form-input" value={form.github_url} onChange={e => setForm(f=>({...f,github_url:e.target.value}))} placeholder="https://github.com/..."/>
        </div>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
        <button type="submit" className="btn btn-primary btn-sm"><Plus size={14}/> {initial.id ? 'Update' : 'Add'} Project</button>
      </div>
    </form>
  );
}

/* ─── Skill Form ─── */
function SkillForm({ initial = {}, onSave, onClose }) {
  const [form, setForm] = useState({
    name: initial.name || '',
    category: initial.category || 'AI/ML',
    level: initial.level || 80,
  });

  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };

  return (
    <form className="modal-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Skill Name *</label>
        <input className="form-input" required value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. LangChain"/>
      </div>
      <div className="form-group">
        <label className="form-label">Category</label>
        <select className="form-input" value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))}>
          <option>AI/ML</option>
          <option>Automation</option>
          <option>Programming</option>
          <option>General</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Proficiency Level: {form.level}%</label>
        <input type="range" min={10} max={100} value={form.level} onChange={e => setForm(f=>({...f,level:+e.target.value}))}
          style={{width:'100%', accentColor:'var(--purple)'}}/>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
        <button type="submit" className="btn btn-primary btn-sm"><Plus size={14}/> {initial.id ? 'Update' : 'Add'} Skill</button>
      </div>
    </form>
  );
}

/* ─── Certificate Form ─── */
function CertForm({ initial = {}, onSave, onClose }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    issuer: initial.issuer || '',
    date: initial.date || '',
    image_url: initial.image_url || '',
    credential_url: initial.credential_url || '',
  });

  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };

  return (
    <form className="modal-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Certificate Title *</label>
        <input className="form-input" required value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} placeholder="e.g. Python for AI Bootcamp"/>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
        <div className="form-group">
          <label className="form-label">Issuing Organization</label>
          <input className="form-input" value={form.issuer} onChange={e => setForm(f=>({...f,issuer:e.target.value}))} placeholder="Coursera, Udemy..."/>
        </div>
        <div className="form-group">
          <label className="form-label">Date</label>
          <input className="form-input" type="month" value={form.date} onChange={e => setForm(f=>({...f,date:e.target.value}))}/>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Certificate Image URL</label>
        <input className="form-input" value={form.image_url} onChange={e => setForm(f=>({...f,image_url:e.target.value}))} placeholder="https://..."/>
      </div>
      <div className="form-group">
        <label className="form-label">Credential URL</label>
        <input className="form-input" value={form.credential_url} onChange={e => setForm(f=>({...f,credential_url:e.target.value}))} placeholder="https://..."/>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
        <button type="submit" className="btn btn-primary btn-sm"><Plus size={14}/> {initial.id ? 'Update' : 'Add'} Certificate</button>
      </div>
    </form>
  );
}

/* ─── Main Admin Page ─── */
export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('admin_auth') === 'true');
  const [tab, setTab] = useState('projects');
  const [modal, setModal] = useState(null); // { type, data? }
  const [toast, setToast] = useState(null);

  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [certs, setCerts] = useState([]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleAuth = () => {
    sessionStorage.setItem('admin_auth', 'true');
    setAuthed(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    setAuthed(false);
  };

  useEffect(() => {
    if (!authed) return;
    fetch('/api/projects').then(r=>r.json()).then(setProjects);
    fetch('/api/skills').then(r=>r.json()).then(setSkills);
    fetch('/api/certificates').then(r=>r.json()).then(setCerts);
  }, [authed]);

  /* ---- CRUD helpers ---- */
  const saveProject = async (data) => {
    const isEdit = modal?.data?.id;
    const url = isEdit ? `/api/projects/${modal.data.id}` : '/api/projects';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
    const saved = await res.json();
    setProjects(ps => isEdit ? ps.map(p => p.id===saved.id ? saved : p) : [saved, ...ps]);
    setModal(null);
    showToast(isEdit ? 'Project updated!' : 'Project added!');
  };

  const deleteProject = async (id) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method:'DELETE' });
    setProjects(ps => ps.filter(p => p.id !== id));
    showToast('Project deleted.', 'error');
  };

  const saveSkill = async (data) => {
    const isEdit = modal?.data?.id;
    const url = isEdit ? `/api/skills/${modal.data.id}` : '/api/skills';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
    const saved = await res.json();
    setSkills(ss => isEdit ? ss.map(s => s.id===saved.id ? saved : s) : [...ss, saved]);
    setModal(null);
    showToast(isEdit ? 'Skill updated!' : 'Skill added!');
  };

  const deleteSkill = async (id) => {
    if (!confirm('Delete this skill?')) return;
    await fetch(`/api/skills/${id}`, { method:'DELETE' });
    setSkills(ss => ss.filter(s => s.id !== id));
    showToast('Skill deleted.', 'error');
  };

  const saveCert = async (data) => {
    const isEdit = modal?.data?.id;
    const url = isEdit ? `/api/certificates/${modal.data.id}` : '/api/certificates';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
    const saved = await res.json();
    setCerts(cs => isEdit ? cs.map(c => c.id===saved.id ? saved : c) : [saved, ...cs]);
    setModal(null);
    showToast(isEdit ? 'Certificate updated!' : 'Certificate added!');
  };

  const deleteCert = async (id) => {
    if (!confirm('Delete this certificate?')) return;
    await fetch(`/api/certificates/${id}`, { method:'DELETE' });
    setCerts(cs => cs.filter(c => c.id !== id));
    showToast('Certificate deleted.', 'error');
  };

  if (!authed) return <PasswordGate onAuth={handleAuth}/>;

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:16}}>
          <div>
            <h1 className="gradient-text">Admin Dashboard</h1>
            <p>Manage your portfolio content — projects, skills & certificates.</p>
            <a href="/" style={{color:'var(--cyan)', fontSize:14, textDecoration:'none'}}>← Back to Portfolio</a>
          </div>
          <button className="btn btn-outline btn-sm" onClick={handleLogout}><LogOut size={14}/> Logout</button>
        </div>

        <div className="admin-tabs">
          {['projects', 'skills', 'certificates'].map(t => (
            <button key={t} className={`admin-tab ${tab===t?'active':''}`} onClick={() => setTab(t)}>
              {t === 'projects' ? '🚀' : t === 'skills' ? '⚡' : '🏆'} {t.charAt(0).toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Tab */}
        {tab === 'projects' && (
          <div className="admin-panel">
            <button className="admin-add-btn" onClick={() => setModal({type:'project'})}>
              <Plus size={16}/> Add New Project
            </button>
            {projects.length === 0 && <p style={{color:'var(--text-muted)'}}>No projects yet. Add your first one!</p>}
            {projects.map(p => (
              <div key={p.id} className="admin-item-card">
                <div className="admin-item-info">
                  <div className="admin-item-title">🚀 {p.title}</div>
                  <div className="admin-item-meta">{p.description?.slice(0,80)}...</div>
                  <div style={{marginTop:6, display:'flex', gap:6, flexWrap:'wrap'}}>
                    {(p.tags||[]).map(t=><span key={t} className="project-tag" style={{fontSize:11}}>{t}</span>)}
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => setModal({type:'project',data:p})}><Pencil size={13}/></button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteProject(p.id)}><Trash2 size={13}/></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Skills Tab */}
        {tab === 'skills' && (
          <div className="admin-panel">
            <button className="admin-add-btn" onClick={() => setModal({type:'skill'})}>
              <Plus size={16}/> Add New Skill
            </button>
            {skills.map(s => (
              <div key={s.id} className="admin-item-card">
                <div className="admin-item-info">
                  <div className="admin-item-title">⚡ {s.name}</div>
                  <div className="admin-item-meta">{s.category} · {s.level}% proficiency</div>
                  <div className="skill-bar" style={{marginTop:8, maxWidth:300}}>
                    <div className="skill-fill" style={{width:`${s.level}%`}}/>
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => setModal({type:'skill',data:s})}><Pencil size={13}/></button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteSkill(s.id)}><Trash2 size={13}/></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certificates Tab */}
        {tab === 'certificates' && (
          <div className="admin-panel">
            <button className="admin-add-btn" onClick={() => setModal({type:'cert'})}>
              <Plus size={16}/> Add New Certificate
            </button>
            {certs.length === 0 && <p style={{color:'var(--text-muted)'}}>No certificates yet. Add your first one!</p>}
            {certs.map(c => (
              <div key={c.id} className="admin-item-card">
                <div className="admin-item-info">
                  <div className="admin-item-title">🏆 {c.title}</div>
                  <div className="admin-item-meta">{c.issuer} {c.date ? `· ${c.date}` : ''}</div>
                </div>
                <div className="admin-item-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => setModal({type:'cert',data:c})}><Pencil size={13}/></button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteCert(c.id)}><Trash2 size={13}/></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {modal?.type === 'project' && (
        <Modal title={modal.data ? 'Edit Project' : 'Add New Project'} onClose={() => setModal(null)}>
          <ProjectForm initial={modal.data} onSave={saveProject} onClose={() => setModal(null)}/>
        </Modal>
      )}
      {modal?.type === 'skill' && (
        <Modal title={modal.data ? 'Edit Skill' : 'Add New Skill'} onClose={() => setModal(null)}>
          <SkillForm initial={modal.data} onSave={saveSkill} onClose={() => setModal(null)}/>
        </Modal>
      )}
      {modal?.type === 'cert' && (
        <Modal title={modal.data ? 'Edit Certificate' : 'Add Certificate'} onClose={() => setModal(null)}>
          <CertForm initial={modal.data} onSave={saveCert} onClose={() => setModal(null)}/>
        </Modal>
      )}

      <Toast toast={toast}/>
    </div>
  );
}
