import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Seo from '../../components/Seo';
import { api } from '../../lib/api';

export default function AdminLogin() {
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const { token } = await api.post('/auth/login', f);
      localStorage.setItem('aa_token', token);
      nav('/admin');
    } catch (e2) { setErr(e2.message); } finally { setBusy(false); }
  };
  return (
    <div className="admin-login">
      <Seo title="Admin Login" noindex />
      <form className="card form" onSubmit={submit}>
        <img src="/logo.webp" alt="" width="90" height="90" className="center-img" />
        <h2 className="center">Admin Login</h2>
        <label>Email<input type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label>Password<input type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        {err && <div className="alert alert-err">{err}</div>}
        <button className="btn btn-gold" disabled={busy}>{busy ? 'Please wait...' : 'Login'}</button>
      </form>
    </div>
  );
}
