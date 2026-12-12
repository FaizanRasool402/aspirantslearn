import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import MaterialCard from '../components/MaterialCard';
import PromoBox from '../components/PromoBox';
import { useFetch } from '../lib/useFetch';
import { Loader, ErrorBox } from '../components/Loader';
import { TYPE_LABELS } from '../config';
import { FaBook } from 'react-icons/fa';
import { SubjectIcon } from '../components/Icons';

export default function SubjectPage() {
  const { classSlug, subjectSlug } = useParams();
  const { data, loading, error } = useFetch(`/classes/${classSlug}/${subjectSlug}`);
  const [tab, setTab] = useState('all');
  if (loading) return <div className="container section"><Loader /></div>;
  if (error) return <div className="container section"><ErrorBox msg={error} /></div>;

  const { classLevel, subject, materials } = data;
  const counts = materials.reduce((a, m) => ((a[m.type] = (a[m.type] || 0) + 1), a), {});
  const shown = tab === 'all' ? materials : materials.filter((m) => m.type === tab);
  const withNames = shown.map((m) => ({ ...m, classLevel, subject }));

  return (
    <>
      <Seo
        title={`${classLevel.name} ${subject.name} Notes, MCQs & Test Series (FBISE)`}
        description={`Free FBISE ${classLevel.name} ${subject.name} notes, MCQs, important questions and test series. Read online or download PDF.`}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'FBISE Notes', to: '/notes' }, { label: classLevel.name, to: `/notes/${classLevel.slug}` }, { label: subject.name }]} />
          <h1><SubjectIcon name={subject.name} /> {classLevel.name} {subject.name}</h1>
          <p>Notes, MCQs, test series and important questions (Federal Board)</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="tabs">
            <button className={tab === 'all' ? 'active' : ''} onClick={() => setTab('all')}>All ({materials.length})</button>
            {Object.entries(TYPE_LABELS).map(([k, label]) => (
              <button key={k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)} disabled={!counts[k]}>
                {label} ({counts[k] || 0})
              </button>
            ))}
          </div>
          {withNames.length ? (
            <div className="mgrid">{withNames.map((m) => <MaterialCard key={m._id} m={m} />)}</div>
          ) : (
            <div className="empty">
              <p><FaBook className="ico" aria-hidden="true" /> Material for this section is being uploaded. Join our WhatsApp channel to get it first!</p>
            </div>
          )}
          <PromoBox subject={`${classLevel.name} ${subject.name}`} className="mt-xl" />
        </div>
      </section>
    </>
  );
}
