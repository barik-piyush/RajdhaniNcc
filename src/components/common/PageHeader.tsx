import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  meta?: string;
}

export function PageHeader({ eyebrow, title, description, breadcrumb, meta }: PageHeaderProps) {
  return (
    <header
      style={{
        paddingTop: 'calc(var(--header-height) + var(--space-8))',
        paddingBottom: 'var(--space-12)',
        background:
          'radial-gradient(ellipse 70% 60% at 85% 20%, rgba(66, 87, 52, 0.28), transparent 60%), linear-gradient(180deg, #0d140c 0%, #090e09 100%)',
        borderBottom: '2px solid var(--color-olive-deep)',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Persistent Unit & Battalion Banner */}
        <div className="unit-identity-strip" style={{ marginBottom: 'var(--space-6)' }}>
          <span>
            <strong>NCC (ARMY) 1/3 COY</strong> · RAJDHANI COLLEGE, BHUBANESWAR
          </span>
          <span>
            <strong>6TH ODISHA BATTALION NCC, PURI</strong> · BERHAMPUR GROUP
          </span>
        </div>

        <nav aria-label="Breadcrumb" style={{ marginBottom: 'var(--space-4)' }}>
          <ol
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              listStyle: 'none',
              margin: 0,
              padding: 0,
              fontSize: 'var(--text-xs)',
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-ink-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.09em',
            }}
          >
            <li>
              <Link to="/" style={{ color: 'var(--color-brass)' }}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" style={{ color: 'var(--color-ink-primary)' }}>
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <span className="eyebrow">{eyebrow}</span>
        <h1
          className="heading-display"
          style={{
            fontSize: 'var(--text-4xl)',
            marginTop: 'var(--space-3)',
            maxWidth: '24ch',
          }}
        >
          {title}
        </h1>
        <p className="lead" style={{ marginTop: 'var(--space-4)', marginBottom: 0 }}>
          {description}
        </p>
        {meta && (
          <div
            style={{
              marginTop: 'var(--space-5)',
              display: 'inline-block',
              padding: '0.45rem 0.85rem',
              borderLeft: '3px solid var(--color-brass)',
              background: 'rgba(226, 190, 74, 0.1)',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-brass)',
              letterSpacing: '0.06em',
            }}
          >
            {meta}
          </div>
        )}
      </div>
    </header>
  );
}
