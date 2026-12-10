import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="section" style={{ paddingTop: 'calc(var(--header-height) + var(--space-20))', minHeight: '75vh' }}>
      <div className="container" style={{ maxWidth: '640px' }}>
        <span className="eyebrow">404 · Route Not Found</span>
        <h1 className="heading-display" style={{ fontSize: 'var(--text-4xl)', marginTop: 'var(--space-3)' }}>
          Archival Page Not Found
        </h1>
        <p className="lead" style={{ marginTop: 'var(--space-4)' }}>
          The requested path does not exist in the Rajdhani College NCC Army Wing digital archive.
        </p>
        <Link to="/" className="btn btn--primary" style={{ marginTop: 'var(--space-6)' }}>
          <ArrowLeft size={16} />
          Return to Home
        </Link>
      </div>
    </section>
  );
}
