import { Link } from 'react-router-dom';
import { TYPE_LABELS } from '../config';
import { FaArrowRight } from 'react-icons/fa';

export default function MaterialCard({ m }) {
  return (
    <Link to={`/note/${m.slug}`} className="mcard">
      <div className="mcard-top">
        <span className={`tag tag-${m.type}`}>{TYPE_LABELS[m.type] || m.type}</span>
        {m.pdf?.fileName && <span className="tag tag-pdf">PDF</span>}
        {m.language === 'ur' && <span className="tag tag-ur">اردو</span>}
      </div>
      <h3 className={m.language === 'ur' ? 'mixed' : ''}>{m.title}</h3>
      <p className="muted small">
        {[m.classLevel?.name, m.subject?.name, m.chapter].filter(Boolean).join(' • ')}
      </p>
      <span className="mcard-go">Read / Download <FaArrowRight className="ico" aria-hidden="true" /></span>
    </Link>
  );
}
