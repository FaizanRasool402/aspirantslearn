import { Link } from 'react-router-dom';
import { ACADEMY, waLink } from '../config';
import { WhatsAppIcon } from './Icons';
import { FaGraduationCap } from 'react-icons/fa';

// Academy advertisement shown with every note
export default function PromoBox({ subject, className = '', compact }) {
  const msg = `Assalam o Alaikum! I need a tutor${subject ? ` for ${subject}` : ''}. Please share details.`;
  if (compact) {
    return (
      <div className={`promo-strip ${className}`}>
        <span><FaGraduationCap className="ico" aria-hidden="true" /> Need a teacher{subject ? ` for ${subject}` : ''}? <b>Online & home tuition available.</b></span>
        <a href={waLink(msg)} target="_blank" rel="noreferrer" className="btn btn-wa btn-sm"><WhatsAppIcon size={16} /> WhatsApp</a>
      </div>
    );
  }
  return (
    <aside className={`promo ${className}`}>
      <div className="promo-badge">Aspirant Academy</div>
      <h3>Do you need online tuition, home tuition or an experienced teacher{subject ? ` for ${subject}` : ''}?</h3>
      <p>
        {ACADEMY.years}+ years of teaching 9th, 10th, 1st Year, 2nd Year, O Levels, A Levels & IGCSE students in Pakistan and abroad.
        Live one-on-one classes, weekly tests and full exam preparation.
      </p>
      <p className="urdu promo-ur">کیا آپ کو آن لائن ٹیوشن یا ہوم ٹیوشن کے لیے تجربہ کار ٹیچر کی ضرورت ہے؟ ابھی رابطہ کریں۔</p>
      <div className="promo-actions">
        <a href={waLink(msg)} target="_blank" rel="noreferrer" className="btn btn-wa"><WhatsAppIcon /> WhatsApp {ACADEMY.phoneDisplay}</a>
        <Link to="/admission" className="btn btn-gold">Get Admission</Link>
      </div>
    </aside>
  );
}
