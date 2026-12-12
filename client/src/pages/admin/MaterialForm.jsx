import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { TYPE_LABELS } from '../../config';

const EMPTY = { title: '', classLevel: '', subject: '', type: 'notes', chapter: '', description: '', content: '', language: 'en', published: true, slug: '' };

export default function MaterialForm({ editId, onSaved }) {
  const [f, setF] = useState(EMPTY);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [file, setFile] = useState(null);
  const [autoExtract, setAutoExtract] = useState(true);
  const [existingPdf, setExistingPdf] = useState(null);
  const [removePdf, setRemovePdf] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get('/classes').then(setClasses);
    api.get('/admin/subjects', { auth: true }).then(setSubjects);
    if (editId) {
      api.get(`/admin/materials/${editId}`, { auth: true }).then((m) => {
        setF({ ...EMPTY, ...m, classLevel: m.classLevel, subject: m.subject, content: m.content || '', description: m.description || '', chapter: m.chapter || '' });
        setExistingPdf(m.pdf?.fileName ? m.pdf : null);
        setAutoExtract(false);
      });
    }
  }, [editId]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const classSubjects = subjects.filter((s) => s.classLevel?._id === f.classLevel);

  // Suggest a good SEO title automatically
  const suggestTitle = () => {
    const c = classes.find((x) => x._id === f.classLevel);
    const s = subjects.find((x) => x._id === f.subject);
    if (!c || !s) return;
    setF({ ...f, title: `${c.name} ${s.name} ${f.chapter ? `${f.chapter} ` : ''}${TYPE_LABELS[f.type]} (FBISE)` });
  };

  const extractNow = async () => {
    if (!file) return;
    setBusy(true); setMsg({ type: '', text: 'Reading PDF text...' });
    const fd = new FormData(); fd.append('pdf', file);
    try {
      const { text } = await api.post('/admin/extract-text', fd, { auth: true, isForm: true });
      setF((p) => ({ ...p, content: text }));
      setMsg({ type: text ? 'ok' : 'err', text: text ? 'Text extracted. Please check it below (fix Urdu if needed).' : 'No text found (PDF may be scanned images). Type/paste text manually if you want.' });
    } catch (e) { setMsg({ type: 'err', text: e.message }); } finally { setBusy(false); }
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg({ type: '', text: '' });
    const fd = new FormData();
    Object.entries(f).forEach(([k, v]) => {
      if (['_id', 'pdf', 'views', 'downloads', 'createdAt', 'updatedAt', '__v'].includes(k)) return;
      fd.append(k, v ?? '');
    });
    if (file) fd.append('pdf', file);
    fd.append('autoExtract', String(autoExtract));
    if (removePdf) fd.append('removePdf', 'true');
    try {
      const saved = editId
        ? await api.put(`/admin/materials/${editId}`, fd, { auth: true, isForm: true })
        : await api.post('/admin/materials', fd, { auth: true, isForm: true });
      setMsg({ type: 'ok', text: `Saved! Link: /note/${saved.slug}` });
      if (!editId) { setF({ ...EMPTY, classLevel: f.classLevel, subject: f.subject, type: f.type }); setFile(null); e.target.reset?.(); }
      setTimeout(() => onSaved?.(), 900);
    } catch (err) { setMsg({ type: 'err', text: err.message }); } finally { setBusy(false); }
  };

  return (
    <>
      <h1>{editId ? 'Edit Material' : 'Upload Notes / Material'}</h1>
      <form className="card pad form" onSubmit={save}>
        <div className="grid3">
          <label>Class *
            <select required value={f.classLevel} onChange={(e) => setF({ ...f, classLevel: e.target.value, subject: '' })}>
              <option value="">Select class</option>
              {classes.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </label>
          <label>Subject *
            <select required value={f.subject} onChange={set('subject')} disabled={!f.classLevel}>
              <option value="">Select subject</option>
              {classSubjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </label>
          <label>Type *
            <select value={f.type} onChange={set('type')}>
              {Object.entries(TYPE_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
          <label>Chapter / unit<input value={f.chapter} onChange={set('chapter')} placeholder="Chapter 1" /></label>
          <label>Language
            <select value={f.language} onChange={set('language')}>
              <option value="en">English</option><option value="ur">Urdu (اردو)</option>
            </select>
          </label>
          <label className="check"><input type="checkbox" checked={f.published} onChange={set('published')} /> Published (visible on site)</label>
        </div>

        <label>Title * <small className="muted">(use words students search on Google)</small>
          <div className="input-row">
            <input required value={f.title} onChange={set('title')} placeholder="9th Class Physics Chapter 1 Notes (FBISE)" />
            <button type="button" className="btn btn-outline btn-sm" onClick={suggestTitle}>Suggest</button>
          </div>
        </label>
        <label>Short description <small className="muted">(shown on Google, ~150 letters)</small>
          <textarea rows="2" value={f.description} onChange={set('description')} maxLength={300} />
        </label>

        <div className="upload-box">
          <label>PDF file {existingPdf && <small className="muted">(current: {existingPdf.originalName})</small>}
            <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0] || null)} />
          </label>
          <div className="row-gap">
            <label className="check"><input type="checkbox" checked={autoExtract} onChange={(e) => setAutoExtract(e.target.checked)} /> Extract text from PDF automatically (if text box is empty)</label>
            <button type="button" className="btn btn-outline btn-sm" disabled={!file || busy} onClick={extractNow}>Extract now & preview</button>
            {existingPdf && <label className="check"><input type="checkbox" checked={removePdf} onChange={(e) => setRemovePdf(e.target.checked)} /> Remove current PDF</label>}
          </div>
        </div>

        <label>Text content <small className="muted">(optional, but helps Google and site search. Urdu text works too.)</small>
          <textarea rows="12" value={f.content} onChange={set('content')} dir={f.language === 'ur' ? 'rtl' : 'ltr'} className={f.language === 'ur' ? 'urdu' : ''} />
        </label>
        {editId && <label>URL slug<input value={f.slug} onChange={set('slug')} /></label>}

        {msg.text && <div className={`alert ${msg.type === 'err' ? 'alert-err' : 'alert-ok'}`}>{msg.text}</div>}
        <button className="btn btn-gold btn-lg" disabled={busy}>{busy ? 'Saving...' : editId ? 'Update' : 'Save & Publish'}</button>
      </form>
    </>
  );
}
