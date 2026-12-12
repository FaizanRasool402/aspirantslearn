import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <section className="section">
      <Seo title="Page not found" noindex />
      <div className="container center">
        <h1>404</h1>
        <p>This page does not exist.</p>
        <Link to="/notes" className="btn btn-gold">Browse notes</Link>
      </div>
    </section>
  );
}
