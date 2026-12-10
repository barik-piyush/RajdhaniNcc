import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, Search, Users } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { CAMPS_ARCHIVE } from '../data/camps';
import type { CampCategory } from '../types/archive';

const CATEGORIES: ('All' | CampCategory)[] = [
  'All',
  'CATC / ATC',
  'RDC / Pre-RDC / IGC',
  'TSC / Pre-TSC',
  'National Selection Camp (ALC)',
  'National / EBSB / NIC / Trekking',
  'Leadership (BLC / SSB)',
  'Army Attachment (AAC)',
  'Sports / Shooting / Officer Training',
];

export function CampsPage() {
  const [searchParams] = useSearchParams();
  const initialYear = searchParams.get('year') ?? 'All';
  const [yearFilter, setYearFilter] = useState<string>(initialYear);
  const [catFilter, setCatFilter] = useState<string>('All');
  const [query, setQuery] = useState('');

  const years = useMemo(() => {
    const yrs = Array.from(new Set(CAMPS_ARCHIVE.map((c) => c.year))).sort((a, b) => b - a);
    return ['All', ...yrs.map(String)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CAMPS_ARCHIVE.filter((c) => {
      if (yearFilter !== 'All' && String(c.year) !== yearFilter) return false;
      if (catFilter !== 'All' && c.category !== catFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.participants?.some((p) => p.toLowerCase().includes(q)) ||
        c.participantCountLabel.toLowerCase().includes(q)
      );
    }).sort((a, b) => b.year - a.year || Number(Boolean(b.image)) - Number(Boolean(a.image)));
  }, [yearFilter, catFilter, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Field & National Training"
        title="Camps & Expeditions (2026–2016)"
        description="Combined Annual Training Camps (CATC), ATC, Pre-RDC/RDC, TSC, EBSB, NIC, Trekking, Leadership (ALC/BLC), and Army Attachment Camps (AAC)."
        breadcrumb="Camps"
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
                placeholder="Search camp name, location, or cadet..."
                aria-label="Search camps"
              />
            </label>

            <select
              className="select-control"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter camps by year"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All Years' : `Year ${y}`}
                </option>
              ))}
            </select>

            <select
              className="select-control"
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              aria-label="Filter camps by category"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Camp Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: 'var(--space-6)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', fontFamily: 'var(--font-mono)' }}>
            Showing {filtered.length} camps
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              No camps match the current filters. Try clearing the search query or selecting All Years.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              {filtered.map((camp) => (
                <article
                  key={camp.id}
                  className={`tactical-panel ${camp.image ? 'card-split-media' : ''}`}
                  style={{ padding: 'var(--space-6)' }}
                >
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                      <span className="badge badge--verified">{camp.year}</span>
                      <span className="badge badge--olive">{camp.level}</span>
                      <span className="badge">{camp.category}</span>
                    </div>

                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-xl)', margin: 'var(--space-3) 0 var(--space-2)' }}>
                      {camp.name}
                    </h2>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-5)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)', marginBottom: 'var(--space-3)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Calendar size={14} style={{ color: 'var(--color-brass)' }} /> {camp.dateRange}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MapPin size={14} style={{ color: 'var(--color-brass)' }} /> {camp.location}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Users size={14} style={{ color: 'var(--color-brass)' }} /> {camp.participantCountLabel}
                      </span>
                    </div>

                    {camp.description && (
                      <p style={{ margin: '0 0 var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                        {camp.description}
                      </p>
                    )}

                    {camp.participants && camp.participants.length > 0 && (
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)' }}>
                        <strong style={{ color: 'var(--color-ink-primary)' }}>Participants:</strong>{' '}
                        {camp.participants.join(', ')}
                      </div>
                    )}
                  </div>

                  {camp.image && (
                    <div className="framed-photo">
                      <img src={camp.image} alt={camp.name} loading="lazy" style={{ maxHeight: '190px', objectFit: 'cover' }} />
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
