import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, Calendar, Search, Users } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ANNUAL_REPORTS } from '../data/reports';

export function ReportsPage() {
  const [searchParams] = useSearchParams();
  const initialYear = searchParams.get('year') ?? 'All';
  const [yearFilter, setYearFilter] = useState<string>(initialYear);
  const [query, setQuery] = useState('');

  const sortedReports = useMemo(() => [...ANNUAL_REPORTS].sort((a, b) => b.year - a.year), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedReports.filter((r) => {
      if (yearFilter !== 'All' && String(r.year) !== yearFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [sortedReports, yearFilter, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Digital Unit History"
        title="Year-Wise Chronicles (2026–2016)"
        description="Interactive digital summary of all 11 annual sessions—cadet strengths, major camps, honours, and community initiatives across 2026–2016."
        breadcrumb="Year-Wise Chronicles"
        meta="11 Annual Sessions · 2026–2016 · Digital Interactive Overview"
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <label className="input-search">
              <Search size={16} style={{ color: 'var(--color-ink-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search highlights, camps, awards across 2026–2016..."
                aria-label="Search year chronicles"
              />
            </label>

            <select
              className="select-control"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter by year"
            >
              <option value="All">All 11 Years (2026–2016)</option>
              {sortedReports.map((r) => (
                <option key={r.year} value={String(r.year)}>
                  Session {r.year}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">No session chronicles match your current filter.</div>
          ) : (
            <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
              {filtered.map((rep) => (
                <article
                  key={rep.year}
                  className="tactical-panel"
                  style={{ padding: 'var(--space-6)' }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-brass)' }}>
                          {rep.year}
                        </span>
                        <h2 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontSize: 'var(--text-xl)' }}>
                          Session {rep.year} Chronicle
                        </h2>
                      </div>
                      <p style={{ margin: '0.3rem 0 0', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Calendar size={13} style={{ color: 'var(--color-brass)' }} /> {rep.sessionLabel}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <Link to={`/camps?year=${rep.year}`} className="btn btn--secondary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.68rem' }}>
                        View Camps <ArrowRight size={13} />
                      </Link>
                      <Link to={`/activities?year=${rep.year}`} className="btn btn--ghost" style={{ padding: '0.45rem 0.85rem', fontSize: '0.68rem' }}>
                        Activities <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>

                  <p style={{ margin: 'var(--space-4) 0', color: 'var(--color-ink-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                    {rep.summary}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: 'var(--space-4)' }}>
                    <span className="badge badge--verified">
                      <Users size={11} /> Cadets: {rep.documentedCadets.total} (SD {rep.documentedCadets.sd} / SW {rep.documentedCadets.sw})
                    </span>
                    <span className="badge badge--olive">Camps: {rep.campCount}</span>
                    <span className="badge badge--olive">Outreach Events: {rep.activityCount}</span>
                  </div>

                  <div style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border-subtle)' }}>
                    <h3 style={{ margin: '0 0 0.5rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-brass)' }}>
                      Key Session Highlights
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)', display: 'grid', gap: '0.35rem' }}>
                      {rep.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
