import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import MaterialCard from '../components/MaterialCard';
import { useFetch } from '../lib/useFetch';
import { ACADEMY, LEVELS, waLink } from '../config';
import { WhatsAppIcon } from '../components/Icons';
import { FaLaptop, FaHome, FaGlobeAsia, FaClipboardList, FaArrowRight } from 'react-icons/fa';

const SERVICES = [
  { icon: FaLaptop, title: 'Online Live Tuition', text: 'One-on-one and small group live classes on Zoom / Google Meet with a dedicated teacher.' },
  { icon: FaHome, title: 'Home Tuition', text: 'Experienced home tutors for all subjects. Tell us your area and we arrange the best teacher.' },
  { icon: FaGlobeAsia, title: 'Overseas Students', text: 'Students in UAE, Saudi Arabia, UK, USA and Europe learn with us in their own time zone.' },
  { icon: FaClipboardList, title: 'Test Series & Exam Prep', text: 'Weekly tests, past papers and full-book revision to score top marks in board exams.' },
];
const WHY = [
  ['10+ Years', 'of online teaching experience'],
  ['Expert Teachers', 'subject specialists for every class'],
  ['Weekly Tests', 'and progress report to parents'],
  ['Flexible Timing', 'classes at a time that suits you'],
];
const CLASS_ICONS = { 'class-9': '9', 'class-10': '10', '1st-year': 'XI', '2nd-year': 'XII' };

export default function Home() {
  const classes = useFetch('/classes');
  const latest = useFetch('/materials?limit=6');
  const stats = useFetch('/stats');

  return (
    <>
      <Seo
        title="FBISE Notes, Test Series & Online Tuition"
        description="Aspirant Academy: 10+ years of online tuition for 9th, 10th, 1st Year, 2nd Year, O Levels, A Levels and IGCSE. Free FBISE notes, MCQs, test series and important questions."
      />

      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">FBISE • O Levels • A Levels • IGCSE</span>
            <h1>
              Learn from the best.<br /><span className="gold">Achieve</span> your best.
            </h1>
            <p className="lead">
              For the last <b>{ACADEMY.years} years</b>, Aspirant Academy has helped students in Pakistan and abroad with
              <b> live online tuition</b>, home tuition and free study notes for every subject.
            </p>
            <div className="hero-actions">
              <Link to="/admission" className="btn btn-gold btn-lg">Get Admission</Link>
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg"><WhatsAppIcon /> Free Demo Class</a>
            </div>
            <div className="hero-stats">
              <div><b>{ACADEMY.years}+</b><span>Years</span></div>
              <div><b>{LEVELS.length}</b><span>Levels</span></div>
              <div><b>{stats.data ? stats.data.materials : '…'}</b><span>Free notes</span></div>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-ring" />
            <img src="/logo.webp" alt="Aspirant Academy" width="420" height="420" />
          </div>
        </div>
      </section>

      {/* NOTES QUICK ACCESS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Free Study Material</span>
            <h2>FBISE Notes, MCQs & Test Series</h2>
            <p>Choose your class to see all subjects. Read online or download PDF.</p>
          </div>
          <div className="class-grid">
            {(classes.data || []).map((c) => (
              <Link key={c._id} to={`/notes/${c.slug}`} className="class-card">
                <div className="class-num">{CLASS_ICONS[c.slug] || c.shortName}</div>
                <h3>{c.name}</h3>
                <p>{c.subjectCount} subjects • {c.materialCount} files</p>
                <span className="link-gold">View subjects <FaArrowRight className="ico" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Services</span>
            <h2>Tuition that fits every student</h2>
          </div>
          <div className="svc-grid">
            {SERVICES.map((s) => (
              <div className="svc" key={s.title}>
                <div className="svc-icon"><s.icon aria-hidden="true" /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="levels">
            {LEVELS.map((l) => <span key={l} className="chip">{l}</span>)}
          </div>
          <div className="center"><Link to="/tuition" className="btn btn-navy">See tuition details</Link></div>
        </div>
      </section>

      {/* LATEST */}
      <section className="section">
        <div className="container">
          <div className="section-head row-head">
            <div>
              <span className="eyebrow">Just Uploaded</span>
              <h2>Latest notes</h2>
            </div>
            <Link to="/notes" className="link-gold">All notes <FaArrowRight className="ico" aria-hidden="true" /></Link>
          </div>
          <div className="mgrid">
            {(latest.data || []).map((m) => <MaterialCard key={m._id} m={m} />)}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section why">
        <div className="container">
          <div className="section-head light">
            <span className="eyebrow">Why Aspirant Academy</span>
            <h2>Trusted by parents for {ACADEMY.years}+ years</h2>
          </div>
          <div className="why-grid">
            {WHY.map(([a, b]) => <div key={a} className="why-item"><b>{a}</b><span>{b}</span></div>)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Join our WhatsApp Channel</h2>
              <p>Get new notes, test series and exam updates directly on WhatsApp.</p>
            </div>
            <div className="cta-actions">
              <a href={ACADEMY.whatsappChannel} target="_blank" rel="noreferrer" className="btn btn-wa btn-lg"><WhatsAppIcon /> Join Channel</a>
              <Link to="/admission" className="btn btn-gold btn-lg">Admission Form</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
