import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { waLink } from '../config';
import { SearchIcon, WhatsAppIcon } from './Icons';
import { FaGraduationCap } from 'react-icons/fa';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const nav = useNavigate();
  const close = () => setOpen(false);
  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    nav(`/search?q=${encodeURIComponent(q.trim())}`);
    setQ(''); close();
  };

  return (
    <header className="nav">
      <div className="topbar">
        <div className="container topbar-in">
          <span><FaGraduationCap className="ico" aria-hidden="true" /> FBISE | Online Live Classes | 10+ Years of Trust</span>
          <a href={waLink()} target="_blank" rel="noreferrer"><WhatsAppIcon size={14} /> WhatsApp us</a>
        </div>
      </div>
      <div className="container nav-in">
        <Link to="/" className="brand" onClick={close}>
          <img src="/logo.webp" alt="Aspirant Academy logo" width="52" height="52" />
          <span>
            <b>ASPIRANT</b>
            <small>ACADEMY</small>
          </span>
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/tuition" onClick={close}>Online Tuition</NavLink>
          <NavLink to="/notes" onClick={close}>FBISE Notes</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
          <form className="nav-search" onSubmit={submit} role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes..." aria-label="Search notes" />
            <button aria-label="Search"><SearchIcon size={16} /></button>
          </form>
          <Link to="/admission" className="btn btn-gold btn-sm" onClick={close}>Get Admission</Link>
        </nav>

        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
