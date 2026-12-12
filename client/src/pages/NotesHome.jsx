import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import MaterialCard from '../components/MaterialCard';
import PromoBox from '../components/PromoBox';
import { useFetch } from '../lib/useFetch';
import { Loader } from '../components/Loader';
import { FaArrowRight } from 'react-icons/fa';

export default function NotesHome() {
  const classes = useFetch('/classes');
  const popular = useFetch('/materials?limit=6&sort=popular');
  return (
    <>
      <Seo title="FBISE Notes for 9th, 10th, 1st Year & 2nd Year" description="Free FBISE notes, MCQs, important questions and test series for 9th class, 10th class, 1st year and 2nd year. Read online or download PDF." />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Federal Board (FBISE)</span>
          <h1>Free Study Notes</h1>
          <p>Notes • MCQs • Test Series • Important Questions • Past Papers</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {classes.loading ? <Loader /> : (
            <div className="class-grid">
              {(classes.data || []).map((c) => (
                <Link key={c._id} to={`/notes/${c.slug}`} className="class-card">
                  <div className="class-num">{c.shortName}</div>
                  <h3>{c.name}</h3>
                  <p>{c.subjectCount} subjects • {c.materialCount} files</p>
                  <span className="link-gold">Open <FaArrowRight className="ico" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          )}
          <h2 className="mt-xl">Most viewed</h2>
          <div className="mgrid">{(popular.data || []).map((m) => <MaterialCard key={m._id} m={m} />)}</div>
          <PromoBox className="mt-xl" />
        </div>
      </section>
    </>
  );
}
