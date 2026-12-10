import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { TIMELINE_MILESTONES } from '../data/timeline';

const ERAS = ['All', 'Annual Archive (2016–2026)', 'Pre-Archive Honours (2003–2015)', 'Foundation (1972–1979)'] as const;

export function HistoryPage() {
  const [selectedEra, setSelectedEra] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'ms-2026': true,
    'ms-2025': true,
  });

  const filtered = [...TIMELINE_MILESTONES]
    .sort((a, b) => b.sortYear - a.sortYear)
    .filter((m) => selectedEra === 'All' || m.era === selectedEra);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <PageHeader
        eyebrow="Chronological Record"
        title="History & Institutional Timeline (2026–1972)"
        description="Milestones spanning 2026–2016 annual accomplishments, 2015–2003 Roll of Honour citations, 1979 NCC 1/3 COY establishment, and Rajdhani College’s 1972 foundation."
        breadcrumb="History & Timeline"
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
              Filter Era:
            </span>
            <div className="chip-row">
              {ERAS.map((era) => (
                <button
                  key={era}
                  type="button"
                  onClick={() => setSelectedEra(era)}
                  className={`chip ${selectedEra === era ? 'chip--active' : ''}`}
                >
                  {era}
                </button>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative', paddingLeft: 'var(--space-8)', borderLeft: '2px solid var(--color-brass-muted)', display: 'grid', gap: 'var(--space-6)' }}>
            {filtered.map((item) => {
              const isOpen = Boolean(expandedIds[item.id]);
              return (
                <article
                  key={item.id}
                  className="tactical-panel"
                  style={{
                    position: 'relative',
                    padding: 'var(--space-6)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 'calc(-1 * var(--space-8) - 7px)',
                      top: '1.75rem',
                      width: '12px',
                      height: '12px',
                      borderRadius: '9999px',
                      background: 'var(--color-brass)',
                      border: '2px solid var(--color-bg-primary)',
                    }}
                  />

                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-brass)' }}>
                        {item.year}
                      </span>
                      <span className="badge badge--olive">{item.era}</span>
                    </div>
                  </div>

                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-xl)', margin: 'var(--space-3) 0 var(--space-2)' }}>
                    {item.title}
                  </h2>

                  <p style={{ margin: 0, color: 'var(--color-ink-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.7 }}>
                    {item.summary}
                  </p>

                  <div style={{ marginTop: 'var(--space-4)', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isOpen}
                      style={{ fontSize: 'var(--text-xs)' }}
                    >
                      {isOpen ? 'Hide Details' : 'Expand Details'}
                      {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>

                  {isOpen && (
                    <div
                      className={item.image ? 'card-split-media' : ''}
                      style={{
                        marginTop: 'var(--space-4)',
                        paddingTop: 'var(--space-4)',
                        borderTop: '1px solid var(--color-border-subtle)',
                      }}
                    >
                      <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--color-ink-secondary)', fontSize: 'var(--text-sm)', display: 'grid', gap: '0.45rem' }}>
                        {item.details.map((d, idx) => (
                          <li key={idx}>{d}</li>
                        ))}
                      </ul>
                      {item.image && (
                        <div className="framed-photo">
                          <img src={item.image} alt={`${item.year} — ${item.title}`} loading="lazy" />
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
