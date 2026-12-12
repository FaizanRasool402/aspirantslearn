import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import PromoBox from '../components/PromoBox';
import { useFetch } from '../lib/useFetch';
import { pdfUrl } from '../lib/api';
import { Loader, ErrorBox } from '../components/Loader';
import { DownloadIcon, WhatsAppIcon } from '../components/Icons';
import { TYPE_LABELS } from '../config';
import { FaEye, FaFilePdf, FaArrowRight } from 'react-icons/fa';

export default function NotePage() {
  const { slug } = useParams();
  const { data: m, loading, error } = useFetch(`/materials/${slug}`);
  if (loading) return <div className="container section"><Loader /></div>;
  if (error) return <div className="container section"><ErrorBox msg={error} /></div>;

  const isUr = m.language === 'ur';
  const subjectName = `${m.classLevel.name} ${m.subject.name}`;
  const share = `https://wa.me/?text=${encodeURIComponent(`${m.title}\n${location.href}`)}`;

  return (
    <>
      <Seo title={m.title} description={m.description} />
      <section className="page-hero small">
        <div className="container">
          <Breadcrumbs items={[
            { label: m.classLevel.name, to: `/notes/${m.classLevel.slug}` },
            { label: m.subject.name, to: `/notes/${m.classLevel.slug}/${m.subject.slug}` },
            { label: TYPE_LABELS[m.type] },
          ]} />
          <h1 className={isUr ? 'mixed' : ''}>{m.title}</h1>
          <div className="meta-row">
            <span className={`tag tag-${m.type}`}>{TYPE_LABELS[m.type]}</span>
            {m.chapter && <span className="tag">{m.chapter}</span>}
            <span className="muted-light"><FaEye className="ico" aria-hidden="true" /> {m.views} views • <DownloadIcon size={14} /> {m.downloads} downloads</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container note-layout">
          <article className="note-main">
            <PromoBox compact subject={subjectName} />

            {m.pdf?.fileName && (
              <div className="pdf-box">
                <div className="pdf-head">
                  <b><FaFilePdf className="ico" aria-hidden="true" /> PDF File</b>
                  <div className="pdf-actions">
                    <a className="btn btn-gold btn-sm" href={pdfUrl(m.slug, true)}><DownloadIcon size={16} /> Download PDF</a>
                    <a className="btn btn-outline btn-sm" href={pdfUrl(m.slug)} target="_blank" rel="noreferrer">Open full screen</a>
                  </div>
                </div>
                <iframe title={m.title} src={pdfUrl(m.slug)} className="pdf-frame" loading="lazy" />
              </div>
            )}

            {m.content && (
              <div className={`note-content ${isUr ? 'urdu' : ''}`} dir={isUr ? 'rtl' : 'ltr'} lang={isUr ? 'ur' : 'en'}>
                {m.content}
              </div>
            )}

            <div className="share-row">
              <a href={share} target="_blank" rel="noreferrer" className="btn btn-wa btn-sm"><WhatsAppIcon size={16} /> Share on WhatsApp</a>
            </div>

            <PromoBox subject={subjectName} className="mt-lg" />
          </article>

          <aside className="note-side">
            <div className="side-card">
              <h3>More {m.subject.name}</h3>
              {m.related.length ? m.related.map((r) => (
                <Link key={r._id} to={`/note/${r.slug}`} className="side-link">
                  <span className={`tag tag-${r.type}`}>{TYPE_LABELS[r.type]}</span>
                  <span className={r.language === 'ur' ? 'mixed' : ''}>{r.title}</span>
                </Link>
              )) : <p className="muted small">More files coming soon.</p>}
              <Link to={`/notes/${m.classLevel.slug}/${m.subject.slug}`} className="link-gold">All {m.subject.name} files <FaArrowRight className="ico" aria-hidden="true" /></Link>
            </div>
            <div className="side-card side-cta">
              <h3>Online Tuition</h3>
              <p>Weak in {m.subject.name}? Join live classes with an expert teacher.</p>
              <Link to="/admission" className="btn btn-gold btn-block">Get Admission</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
