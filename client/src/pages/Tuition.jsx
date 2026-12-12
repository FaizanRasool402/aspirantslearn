import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { ACADEMY, LEVELS, waLink } from '../config';
import { WhatsAppIcon } from '../components/Icons';

const STEPS = [
  ['1', 'Contact us', 'Send a WhatsApp message or fill the admission form.'],
  ['2', 'Free demo class', 'Attend a free demo with your teacher before joining.'],
  ['3', 'Start classes', 'Regular live classes, homework, tests and monthly report.'],
];
const LEVEL_INFO = [
  ['9th & 10th Class', 'FBISE / Punjab and other boards. Science and Arts subjects, full syllabus, past papers and board exam preparation.'],
  ['1st Year & 2nd Year', 'FSc Pre-Medical, Pre-Engineering, ICS and I.Com. Concept building plus board exam test series.'],
  ['O Levels', 'Cambridge O Level Maths, Physics, Chemistry, Biology, Computer Science, English, Urdu, Islamiyat and Pakistan Studies.'],
  ['A Levels', 'Cambridge AS & A2 Maths, Physics, Chemistry, Biology, Computer Science, Economics, Accounting and Business.'],
  ['IGCSE', 'Cambridge and Edexcel IGCSE for students in Pakistan, Gulf countries, UK and worldwide.'],
];

export default function Tuition() {
  return (
    <>
      <Seo title="Online Tuition & Home Tuition" description="Live online tuition and home tuition for 9th, 10th, 1st Year, 2nd Year, O Levels, A Levels and IGCSE students in Pakistan and abroad." />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Online • Home • Group</span>
          <h1>Online & Home Tuition</h1>
          <p>{ACADEMY.years}+ years of teaching students in Pakistan and overseas schools.</p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Online Live Classes</h2>
            <p>Our teachers take live one-on-one or small group classes through Zoom, Google Meet or Microsoft Teams. Every class is planned around the student's school syllabus and board.</p>
            <ul className="ticks">
              <li>One-on-one attention and doubt clearing</li>
              <li>Class notes and recorded lectures on request</li>
              <li>Weekly tests and monthly progress report for parents</li>
              <li>Timings for Pakistan, Gulf, UK, Europe and USA students</li>
              <li>Male and female teachers available</li>
            </ul>
          </div>
          <div id="home-tuition">
            <h2>Home Tuition</h2>
            <p>Want a teacher at home? Tell us your city and area. We will arrange an experienced and verified home tutor for your child.</p>
            <ul className="ticks">
              <li>Verified and experienced teachers</li>
              <li>All subjects, all classes</li>
              <li>Trial class before you decide</li>
            </ul>
            <a href={waLink('Assalam o Alaikum! I need a home tutor. My area is: ')} target="_blank" rel="noreferrer" className="btn btn-wa"><WhatsAppIcon /> Ask for a home tutor</a>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="levels">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Classes we teach</span><h2>Levels & Subjects</h2></div>
          <div className="svc-grid">
            {LEVEL_INFO.map(([t, d]) => (
              <div key={t} className="svc"><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <div className="levels">{LEVELS.map((l) => <span key={l} className="chip">{l}</span>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Simple process</span><h2>How to join</h2></div>
          <div className="steps">
            {STEPS.map(([n, t, d]) => (
              <div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <div className="center"><Link to="/admission" className="btn btn-gold btn-lg">Apply for Admission</Link></div>
        </div>
      </section>
    </>
  );
}
