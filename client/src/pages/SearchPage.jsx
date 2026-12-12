import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import MaterialCard from '../components/MaterialCard';
import PromoBox from '../components/PromoBox';
import { useFetch } from '../lib/useFetch';
import { Loader } from '../components/Loader';
import { SearchIcon } from '../components/Icons';

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [input, setInput] = useState(q);
  useEffect(() => { setInput(q); }, [q]);
  const { data, loading } = useFetch(q ? `/materials?q=${encodeURIComponent(q)}` : null);

  return (
    <>
      <Seo title={q ? `Search: ${q}` : 'Search notes'} noindex />
      <section className="page-hero small">
        <div className="container">
          <h1>Search Notes</h1>
          <form className="big-search" onSubmit={(e) => { e.preventDefault(); setParams(input.trim() ? { q: input.trim() } : {}); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. 9th physics chapter 1, اردو خلاصہ" autoFocus />
            <button className="btn btn-gold"><SearchIcon /> Search</button>
          </form>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {!q ? <p className="muted">Type a class, subject, chapter or topic to search.</p>
            : loading ? <Loader />
            : data?.length ? (<><p className="muted">{data.length} result(s) for "{q}"</p><div className="mgrid">{data.map((m) => <MaterialCard key={m._id} m={m} />)}</div></>)
            : <div className="empty"><p>No notes found for "{q}". Ask us on WhatsApp, we will share them with you!</p></div>}
          <PromoBox className="mt-xl" />
        </div>
      </section>
    </>
  );
}
