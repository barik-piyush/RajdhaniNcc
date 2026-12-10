import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, Search, Users } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ACTIVITIES_ARCHIVE } from '../data/activities';
import type { ActivityCategory } from '../types/archive';

const CATEGORIES: ('All' | ActivityCategory)[] = [
  'All',
  'Swachh Bharat & Cleanliness',
  'Yoga & Fitness',
  'Environment & Plantation',
  'National Celebrations & Parades',
  'Blood Donation & Health',
  'COVID-19 Response',
  'Awareness & Community Outreach',
  'Sports & Volunteering',
  'Institutional & Cultural',
];

export function ActivitiesPage() {
  const [searchParams] = useSearchParams();
  const [yearFilter, setYearFilter] = useState<string>(searchParams.get('year') ?? 'All');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [query, setQuery] = useState('');

  const years = useMemo(() => {
    const yrs = Array.from(new Set(ACTIVITIES_ARCHIVE.map((a) => a.year))).sort((a, b) => b - a);
    return ['All', ...yrs.map(String)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACTIVITIES_ARCHIVE.filter((a) => {
      if (yearFilter !== 'All' && String(a.year) !== yearFilter) return false;
      if (catFilter !== 'All' && a.category !== catFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      // Display 2026 down to 2016, prioritizing activities with pictures within each year
      if (b.year !== a.year) return b.year - a.year;
      return Number(Boolean(b.image)) - Number(Boolean(a.image));
    });
  }, [yearFilter, catFilter, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Community Development & Civic Outreach"
        title="Activities & Community Outreach (2026–2016)"
        description="Cleanliness drives, Yoga Day observances, blood donation camps, tree plantations, national parades, COVID-19 response, and sports volunteering."
        breadcrumb="Activities & Outreach"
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
                placeholder="Search activity, location, or theme..."
                aria-label="Search activities"
              />
            </label>

            <select
              className="select-control"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter activities by year"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All Years (2026–2016)' : `Year ${y}`}
                </option>
              ))}
            </select>

            <select
              className="select-control"
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              aria-label="Filter activities by category"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: 'var(--space-6)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', fontFamily: 'var(--font-mono)' }}>
            Showing {filtered.length} activities (newest first, photo-documented entries prioritised)
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              No activities match the current search or filters.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-6)' }}>
              {filtered.map((act) => (
                <article
                  key={act.id}
                  className="tactical-panel"
                  style={{
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {act.image && (
                    <img
                      src={act.image}
                      alt={act.title}
                      loading="lazy"
                      style={{ width: '100%', height: '205px', objectFit: 'cover' }}
                    />
                  )}
                  <div style={{ padding: 'var(--space-5)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.55rem' }}>
                        <span className="badge badge--verified">{act.year}</span>
                        <span className="badge badge--olive">{act.category}</span>
                      </div>
                      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-lg)', margin: '0 0 0.45rem' }}>
                        {act.title}
                      </h2>
                      <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', lineHeight: 1.6 }}>
                        {act.description}
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', display: 'grid', gap: '0.25rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Calendar size={13} style={{ color: 'var(--color-brass)' }} /> {act.date}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MapPin size={13} style={{ color: 'var(--color-brass)' }} /> {act.location}
                      </span>
                      {act.participantCount && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Users size={13} style={{ color: 'var(--color-brass)' }} /> {act.participantCount}
                        </span>
                      )}
                    </div>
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
