import { useState } from 'react';
import Seo from '../components/Seo';
import { api } from '../lib/api';
import { ACADEMY, waLink } from '../config';
import { WhatsAppIcon } from '../components/Icons';
import { FaCheckCircle, FaCommentDots, FaEnvelope, FaBullhorn, FaMapMarkerAlt } from 'react-icons/fa';

export default function Contact() {
  const [f, setF] = useState({ studentName: '', phone: '', message: '', website: '' });
  const [st, setSt] = useState({ sending: false, done: false, error: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setSt({ sending: true });
    try { await api.post('/admissions', { ...f, kind: 'contact' }); setSt({ done: true }); }
    catch (err) { setSt({ error: err.message }); }
  };
  return (
    <>
      <Seo title="Contact Us" description="Contact Aspirant Academy on WhatsApp for online tuition, home tuition and study notes." />
      <section className="page-hero"><div className="container"><h1>Contact Us</h1><p>We usually reply on WhatsApp within a few hours.</p></div></section>
      <section className="section">
        <div className="container two-col">
          <div className="contact-info">
            <a href={waLink()} target="_blank" rel="noreferrer" className="contact-item"><span><FaCommentDots aria-hidden="true" /></span><div><b>WhatsApp</b><p>{ACADEMY.phoneDisplay}</p></div></a>
            <a href={`mailto:${ACADEMY.email}`} className="contact-item"><span><FaEnvelope aria-hidden="true" /></span><div><b>Email</b><p>{ACADEMY.email}</p></div></a>
            <a href={ACADEMY.whatsappChannel} target="_blank" rel="noreferrer" className="contact-item"><span><FaBullhorn aria-hidden="true" /></span><div><b>WhatsApp Channel</b><p>Daily notes & updates</p></div></a>
            <div className="contact-item"><span><FaMapMarkerAlt aria-hidden="true" /></span><div><b>Address</b><p>{ACADEMY.address}</p></div></div>
          </div>
          {st.done ? <div className="success-box"><h2><FaCheckCircle className="ico ico-ok" aria-hidden="true" /> Message sent!</h2><p>We will contact you soon.</p></div> : (
            <form className="form card" onSubmit={submit}>
              <label>Your name *<input required value={f.studentName} onChange={set('studentName')} /></label>
              <label>WhatsApp number *<input required value={f.phone} onChange={set('phone')} /></label>
              <label>Message<textarea rows="4" value={f.message} onChange={set('message')} /></label>
              <input className="hp" tabIndex="-1" autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
              {st.error && <div className="alert alert-err">{st.error}</div>}
              <button className="btn btn-gold" disabled={st.sending}>{st.sending ? 'Sending...' : 'Send Message'}</button>
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn-wa"><WhatsAppIcon /> Or chat on WhatsApp</a>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
