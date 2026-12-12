import { Link } from 'react-router-dom';
import { ACADEMY, waLink } from '../config';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand-light">
            <img src="/logo.webp" alt="" width="48" height="48" />
            <span><b>ASPIRANT</b><small>ACADEMY</small></span>
          </div>
          <p className="muted-light">
            {ACADEMY.years}+ years of online tuition for students in Pakistan and abroad. Free FBISE notes, MCQs and test series.
          </p>
        </div>
        <div>
          <h4>FBISE Notes</h4>
          <Link to="/notes/class-9">9th Class Notes</Link>
          <Link to="/notes/class-10">10th Class Notes</Link>
          <Link to="/notes/1st-year">1st Year Notes</Link>
          <Link to="/notes/2nd-year">2nd Year Notes</Link>
        </div>
        <div>
          <h4>Tuition</h4>
          <Link to="/tuition">Online Tuition</Link>
          <Link to="/tuition#home-tuition">Home Tuition</Link>
          <Link to="/tuition#levels">O / A Levels & IGCSE</Link>
          <Link to="/admission">Admission Form</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={waLink()} target="_blank" rel="noreferrer">WhatsApp: {ACADEMY.phoneDisplay}</a>
          <a href={`mailto:${ACADEMY.email}`}>{ACADEMY.email}</a>
          <a href={ACADEMY.whatsappChannel} target="_blank" rel="noreferrer">Join our WhatsApp Channel</a>
          <span className="muted-light">{ACADEMY.address}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">© {new Date().getFullYear()} {ACADEMY.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}
