import { useEffect, useState, useCallback } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Seo from '../../components/Seo';
import { api } from '../../lib/api';
import MaterialForm from './MaterialForm';
import { TYPE_LABELS } from '../../config';
import { FaChartPie, FaUpload, FaBook, FaClipboardList, FaFolderOpen, FaSignOutAlt, FaCheckCircle, FaMobileAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaTimes } from 'react-icons/fa';
import { SubjectIcon } from '../../components/Icons';

const TABS = [['overview', FaChartPie, 'Overview'], ['upload', FaUpload, 'Upload Notes'], ['materials', FaBook, 'All Materials'], ['admissions', FaClipboardList, 'Admissions'], ['subjects', FaFolderOpen, 'Subjects']];

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [editId, setEditId] = useState(null);
  const nav = useNavigate();
  if (!localStorage.getItem('aa_token')) return <Navigate to="/admin/login" replace />;
  const logout = () => { localStorage.removeItem('aa_token'); nav('/admin/login'); };

  return (
    <div className="admin">
      <Seo title="Admin Dashboard" noindex />
      <aside className="admin-side">
        <Link to="/" className="brand brand-light"><img src="/logo.webp" alt="" width="40" height="40" /><span><b>ASPIRANT</b><small>ADMIN</small></span></Link>
        {TABS.map(([k, Icon, l]) => (
          <button key={k} className={tab === k ? 'active' : ''} onClick={() => { setTab(k); setEditId(null); }}><Icon className="ico" aria-hidden="true" /> {l}</button>
        ))}
        <button onClick={logout} className="logout"><FaSignOutAlt className="ico" aria-hidden="true" /> Logout</button>
      </aside>
      <section className="admin-main">
        {tab === 'overview' && <Overview go={setTab} />}
        {tab === 'upload' && <MaterialForm key={editId || 'new'} editId={editId} onSaved={() => { setEditId(null); setTab('materials'); }} />}
        {tab === 'materials' && <Materials onEdit={(id) => { setEditId(id); setTab('upload'); }} />}
        {tab === 'admissions' && <Admissions />}
        {tab === 'subjects' && <Subjects />}
      </section>
    </div>
  );
}

function Overview({ go }) {
  const [s, setS] = useState(null);
  useEffect(() => { api.get('/admin/stats', { auth: true }).then(setS).catch(() => {}); }, []);
  if (!s) return <p>Loading...</p>;
  return (
    <>
      <h1>Dashboard</h1>
      <div className="stat-grid">
        <div className="stat"><b>{s.materials}</b><span>Materials</span></div>
        <div className="stat"><b>{s.views}</b><span>Total views</span></div>
        <div className="stat"><b>{s.downloads}</b><span>PDF downloads</span></div>
        <div className="stat stat-hl" onClick={() => go('admissions')}><b>{s.admissionsNew}</b><span>New admissions</span></div>
      </div>
      <div className="card pad">
        <h3>Quick start</h3>
        <ol className="help-list">
          <li>Go to <b>Upload Notes</b>, select class and subject, choose PDF and press Save.</li>
          <li>Tick <b>"Extract text from PDF"</b> so Google can read your notes. For Urdu (InPage) PDFs, paste the text manually if it looks wrong.</li>
          <li>Share the note link on your WhatsApp channel. Every note page shows your tuition advert + WhatsApp button.</li>
          <li>Check <b>Admissions</b> daily and mark students as contacted / enrolled.</li>
        </ol>
      </div>
    </>
  );
}

function Materials({ onEdit }) {
  const [list, setList] = useState(null);
  const [q, setQ] = useState('');
  const load = useCallback(() => api.get('/admin/materials', { auth: true }).then(setList), []);
  useEffect(() => { load(); }, [load]);
  const del = async (m) => {
    if (!confirm(`Delete "${m.title}"? This cannot be undone.`)) return;
    await api.del(`/admin/materials/${m._id}`, { auth: true }); load();
  };
  if (!list) return <p>Loading...</p>;
  const shown = list.filter((m) => `${m.title} ${m.classLevel?.name} ${m.subject?.name}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="row-head"><h1>All Materials ({list.length})</h1><input className="admin-search" placeholder="Filter..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Title</th><th>Class</th><th>Subject</th><th>Type</th><th>PDF</th><th>Views</th><th>Downloads</th><th /></tr></thead>
          <tbody>
            {shown.map((m) => (
              <tr key={m._id} className={m.published ? '' : 'faded'}>
                <td><a href={`/note/${m.slug}`} target="_blank" rel="noreferrer">{m.title}</a>{!m.published && <small> (hidden)</small>}</td>
                <td>{m.classLevel?.name}</td><td>{m.subject?.name}</td><td>{TYPE_LABELS[m.type]}</td>
                <td>{m.pdf?.fileName ? <FaCheckCircle className="ico ico-ok" title="Has PDF" /> : '—'}</td><td>{m.views}</td><td>{m.downloads}</td>
                <td className="nowrap"><button className="btn btn-sm btn-outline" onClick={() => onEdit(m._id)}>Edit</button> <button className="btn btn-sm btn-danger" onClick={() => del(m)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Admissions() {
  const [list, setList] = useState(null);
  const [filter, setFilter] = useState('');
  const load = useCallback(() => api.get(`/admin/admissions${filter ? `?status=${filter}` : ''}`, { auth: true }).then(setList), [filter]);
  useEffect(() => { load(); }, [load]);
  const setStatus = async (id, status) => { await api.patch(`/admin/admissions/${id}`, { status }, { auth: true }); load(); };
  const del = async (a) => { if (confirm(`Delete entry of ${a.studentName}?`)) { await api.del(`/admin/admissions/${a._id}`, { auth: true }); load(); } };
  const wa = (p) => `https://wa.me/${String(p).replace(/\D/g, '').replace(/^0/, '92')}`;
  return (
    <>
      <div className="row-head">
        <h1>Admissions & Enquiries</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="admin-search">
          <option value="">All</option><option value="new">New</option><option value="contacted">Contacted</option><option value="enrolled">Enrolled</option><option value="closed">Closed</option>
        </select>
      </div>
      {!list ? <p>Loading...</p> : !list.length ? <p className="muted">No entries yet.</p> : (
        <div className="adm-list">
          {list.map((a) => (
            <div key={a._id} className={`adm card status-${a.status}`}>
              <div className="adm-head">
                <b>{a.studentName}</b>
                <span className="tag">{a.kind === 'contact' ? 'Contact msg' : a.classLevel}</span>
                <small className="muted">{new Date(a.createdAt).toLocaleString()}</small>
              </div>
              <div className="adm-body">
                {a.parentName && <span>Parent: {a.parentName}</span>}
                <span><FaMobileAlt className="ico" aria-hidden="true" /> {a.phone}</span>
                {a.email && <span><FaEnvelope className="ico" aria-hidden="true" /> {a.email}</span>}
                {(a.city || a.country) && <span><FaMapMarkerAlt className="ico" aria-hidden="true" /> {[a.city, a.country].filter(Boolean).join(', ')}</span>}
                {a.subjects && <span><FaBook className="ico" aria-hidden="true" /> {a.subjects}</span>}
                {a.kind !== 'contact' && <span>Mode: {a.mode}</span>}
                {a.board && <span>Board: {a.board}</span>}
                {a.preferredTime && <span><FaClock className="ico" aria-hidden="true" /> {a.preferredTime}</span>}
              </div>
              {a.message && <p className="adm-msg">{a.message}</p>}
              <div className="adm-actions">
                <a className="btn btn-wa btn-sm" href={wa(a.phone)} target="_blank" rel="noreferrer">WhatsApp</a>
                <select value={a.status} onChange={(e) => setStatus(a._id, e.target.value)}>
                  <option value="new">New</option><option value="contacted">Contacted</option><option value="enrolled">Enrolled</option><option value="closed">Closed</option>
                </select>
                <button className="btn btn-sm btn-danger" onClick={() => del(a)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function Subjects() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [f, setF] = useState({ classLevel: '', name: '', group: 'Compulsory', icon: '📘' });
  const [err, setErr] = useState('');
  const load = () => {
    api.get('/classes').then(setClasses);
    api.get('/admin/subjects', { auth: true }).then(setSubjects);
  };
  useEffect(() => { load(); }, []);
  const add = async (e) => {
    e.preventDefault(); setErr('');
    try { await api.post('/admin/subjects', f, { auth: true }); setF({ ...f, name: '' }); load(); } catch (e2) { setErr(e2.message); }
  };
  const del = async (s) => {
    if (!confirm(`Delete subject ${s.name}?`)) return;
    try { await api.del(`/admin/subjects/${s._id}`, { auth: true }); load(); } catch (e2) { alert(e2.message); }
  };
  return (
    <>
      <h1>Subjects</h1>
      <form className="card pad form inline-form" onSubmit={add}>
        <select required value={f.classLevel} onChange={(e) => setF({ ...f, classLevel: e.target.value })}>
          <option value="">Class</option>{classes.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input required placeholder="Subject name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input placeholder="Group (Science, I.Com...)" value={f.group} onChange={(e) => setF({ ...f, group: e.target.value })} />
        <button className="btn btn-gold">Add subject</button>
        {err && <div className="alert alert-err">{err}</div>}
      </form>
      {classes.map((c) => (
        <div key={c._id} className="card pad mt">
          <h3>{c.name}</h3>
          <div className="chips">
            {subjects.filter((s) => s.classLevel?._id === c._id).map((s) => (
              <span key={s._id} className="chip"><SubjectIcon name={s.name} /> {s.name} <small className="muted">({s.group})</small> <button onClick={() => del(s)} title="Delete" aria-label={`Delete ${s.name}`}><FaTimes className="ico" aria-hidden="true" /></button></span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
