import { useState } from 'react';
import Seo from '../components/Seo';
import { api } from '../lib/api';
import { LEVELS, waLink, ACADEMY } from '../config';
import { WhatsAppIcon } from '../components/Icons';
import { FaCheckCircle } from 'react-icons/fa';

const EMPTY = { studentName: '', parentName: '', phone: '', email: '', country: 'Pakistan', city: '', classLevel: '', board: '', subjects: '', mode: 'online', preferredTime: '', message: '', website: '' };

export default function Admission() {
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState({ sending: false, done: false, error: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ sending: true, done: false, error: '' });
    try {
      await api.post('/admissions', f);
      setState({ sending: false, done: true, error: '' });
    } catch (err) {
      setState({ sending: false, done: false, error: err.message });
    }
  };

  const waText = `Assalam o Alaikum! I have submitted the admission form.\nName: ${f.studentName}\nClass: ${f.classLevel}\nSubjects: ${f.subjects}`;

  return (
    <>
      <Seo title="Admission Form - Online & Home Tuition" description="Apply for admission at Aspirant Academy for online or home tuition. 9th, 10th, 1st Year, 2nd Year, O Levels, A Levels and IGCSE." />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Admissions Open</span>
          <h1>Admission Form</h1>
          <p>Fill this form and our team will contact you on WhatsApp within 24 hours. First demo class is free.</p>
        </div>
      </section>
      <section className="section">
        <div className="container form-wrap">
          {state.done ? (
            <div className="success-box">
              <h2><FaCheckCircle className="ico ico-ok" aria-hidden="true" /> Thank you, {f.studentName}!</h2>
              <p>Your admission request has been received. We will contact you soon on {f.phone}.</p>
              <a href={waLink(waText)} target="_blank" rel="noreferrer" className="btn btn-wa"><WhatsAppIcon /> Message us now on WhatsApp</a>
            </div>
          ) : (
            <form className="form card" onSubmit={submit}>
              <div className="grid2">
                <label>Student name *<input required value={f.studentName} onChange={set('studentName')} /></label>
                <label>Parent / guardian name<input value={f.parentName} onChange={set('parentName')} /></label>
                <label>WhatsApp number *<input required value={f.phone} onChange={set('phone')} placeholder="+92 3xx xxxxxxx" /></label>
                <label>Email<input type="email" value={f.email} onChange={set('email')} /></label>
                <label>Country<input value={f.country} onChange={set('country')} /></label>
                <label>City<input value={f.city} onChange={set('city')} /></label>
                <label>Class / level *
                  <select required value={f.classLevel} onChange={set('classLevel')}>
                    <option value="">Select class</option>
                    {LEVELS.map((l) => <option key={l}>{l}</option>)}
                    <option>Other</option>
                  </select>
                </label>
                <label>Board / system<input value={f.board} onChange={set('board')} placeholder="FBISE, Cambridge, Punjab..." /></label>
                <label>Subjects<input value={f.subjects} onChange={set('subjects')} placeholder="Maths, Physics..." /></label>
                <label>Tuition type
                  <select value={f.mode} onChange={set('mode')}>
                    <option value="online">Online (one-on-one)</option>
                    <option value="group">Online (group class)</option>
                    <option value="home">Home tuition</option>
                  </select>
                </label>
                <label>Preferred time<input value={f.preferredTime} onChange={set('preferredTime')} placeholder="e.g. 5pm - 7pm (PK time)" /></label>
              </div>
              <label>Message<textarea rows="3" value={f.message} onChange={set('message')} /></label>
              <input className="hp" tabIndex="-1" autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
              {state.error && <div className="alert alert-err">{state.error}</div>}
              <button className="btn btn-gold btn-lg" disabled={state.sending}>{state.sending ? 'Sending...' : 'Submit Admission Form'}</button>
              <p className="muted small">Or WhatsApp us directly at {ACADEMY.phoneDisplay}</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
