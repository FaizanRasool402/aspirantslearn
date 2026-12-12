import { Helmet } from 'react-helmet-async';

export default function Seo({ title, description, noindex }) {
  const full = title ? `${title} | Aspirant Academy` : 'Aspirant Academy | FBISE Notes & Online Tuition';
  return (
    <Helmet>
      <title>{full}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={full} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content="/logo.webp" />
      {noindex && <meta name="robots" content="noindex" />}
    </Helmet>
  );
}
