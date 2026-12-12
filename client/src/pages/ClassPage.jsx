import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import PromoBox from '../components/PromoBox';
import { useFetch } from '../lib/useFetch';
import { Loader, ErrorBox } from '../components/Loader';
import { SubjectIcon } from '../components/Icons';

export default function ClassPage() {
  const { classSlug } = useParams();
  const { data, loading, error } = useFetch(`/classes/${classSlug}`);
  if (loading) return <div className="container section"><Loader /></div>;
  if (error) return <div className="container section"><ErrorBox msg={error} /></div>;

  const groups = data.subjects.reduce((acc, s) => ((acc[s.group] = acc[s.group] || []).push(s), acc), {});
  return (
    <>
      <Seo title={`${data.name} Notes All Subjects (FBISE)`} description={data.description} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'FBISE Notes', to: '/notes' }, { label: data.name }]} />
          <h1>{data.name} Notes</h1>
          <p>{data.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {Object.entries(groups).map(([group, subs]) => (
            <div key={group} className="subj-group">
              <h2 className="group-title">{group}</h2>
              <div className="subj-grid">
                {subs.map((s) => (
                  <Link key={s._id} to={`/notes/${classSlug}/${s.slug}`} className="subj-card">
                    <span className="subj-icon"><SubjectIcon name={s.name} /></span>
                    <span>
                      <b>{s.name}</b>
                      <small>{s.materialCount ? `${s.materialCount} files` : 'Coming soon'}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <PromoBox className="mt-xl" />
        </div>
      </section>
    </>
  );
}
