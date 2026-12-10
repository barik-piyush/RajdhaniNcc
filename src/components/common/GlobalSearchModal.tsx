import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Compass, Search, UserCheck, X } from 'lucide-react';
import { ACTIVITIES_ARCHIVE } from '../../data/activities';
import { CAMPS_ARCHIVE } from '../../data/camps';
import { OFFICER_SUCCESSION } from '../../data/officers';
import { ANNUAL_REPORTS } from '../../data/reports';
import { searchCadetProfiles, type CadetProfileMatch } from '../../utils/cadetSearch';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchHit {
  id: string;
  type: string;
  title: string;
  meta: string;
  route: string;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedCadet, setSelectedCadet] = useState<CadetProfileMatch | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedCadet) setSelectedCadet(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, selectedCadet]);

  const cadetMatches = useMemo(() => {
    return searchCadetProfiles(query);
  }, [query]);

  const otherResults = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: SearchHit[] = [];

    for (const o of [...OFFICER_SUCCESSION].sort((a, b) => b.slNo - a.slNo)) {
      if (o.name.toLowerCase().includes(q) || o.rank.toLowerCase().includes(q)) {
        hits.push({
          id: `off-${o.slNo}`,
          type: 'NCC Officer',
          title: `${o.rank} ${o.name}`,
          meta: `${o.fromDate} – ${o.toDate}`,
          route: '/leadership',
        });
      }
    }

    for (const c of [...CAMPS_ARCHIVE].sort((a, b) => b.year - a.year)) {
      if (c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)) {
        hits.push({
          id: c.id,
          type: `Camp (${c.year})`,
          title: c.name,
          meta: `${c.dateRange} · ${c.location}`,
          route: `/camps?year=${c.year}`,
        });
      }
    }

    for (const a of [...ACTIVITIES_ARCHIVE].sort((a, b) => b.year - a.year)) {
      if (
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      ) {
        hits.push({
          id: a.id,
          type: `Activity (${a.year})`,
          title: a.title,
          meta: `${a.date} · ${a.location}`,
          route: `/activities?year=${a.year}`,
        });
      }
    }

    for (const r of [...ANNUAL_REPORTS].sort((a, b) => b.year - a.year)) {
      if (
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        String(r.year).includes(q)
      ) {
        hits.push({
          id: `rep-${r.year}`,
          type: 'Year Chronicle',
          title: `${r.year} Chronicle`,
          meta: `${r.documentedCadets.total} cadets · ${r.campCount} camps`,
          route: `/reports?year=${r.year}`,
        });
      }
    }

    return hits.slice(0, 10);
  }, [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Cadets, Officers, Camps & Activities"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1200,
        backgroundColor: 'rgba(6, 9, 6, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '8vh var(--space-4) var(--space-6)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '760px',
          background: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border-brass)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: 'var(--space-4) var(--space-5)',
            borderBottom: '1px solid var(--color-border-subtle)',
          }}
        >
          <Search size={18} style={{ color: 'var(--color-brass)' }} />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedCadet(null);
            }}
            placeholder="Search any cadet name (e.g. Deepak Behera, Pintu Behera), camp, or officer..."
            aria-label="Search cadet or unit record"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--color-ink-primary)',
              fontSize: 'var(--text-base)',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-ink-muted)',
              padding: '0.25rem',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ maxHeight: '66vh', overflowY: 'auto', padding: 'var(--space-4)' }}>
          {selectedCadet ? (
            <div className="tactical-panel" style={{ padding: 'var(--space-6)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                <div>
                  <span className="badge badge--verified">
                    <UserCheck size={12} /> Cadet Profile · Contact Redacted
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '0.5rem 0 0.2rem', textTransform: 'uppercase' }}>
                    {selectedCadet.rank} {selectedCadet.name}
                  </h2>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)' }}>
                    Batch: {selectedCadet.batch} · Division: {selectedCadet.division}
                    {selectedCadet.reportYears.length > 0 && ` · Active Years: ${selectedCadet.reportYears.join(', ')}`}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn--secondary"
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.7rem' }}
                  onClick={() => setSelectedCadet(null)}
                >
                  Back to Results
                </button>
              </div>

              <div style={{ display: 'grid', gap: 'var(--space-4)', marginTop: 'var(--space-5)' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.45rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Compass size={13} /> Attended Camps
                  </h3>
                  {selectedCadet.camps.length === 0 ? (
                    <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                      NA
                    </p>
                  ) : (
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', display: 'grid', gap: '0.3rem' }}>
                      {selectedCadet.camps.map((c, idx) => (
                        <li key={idx}>
                          <strong style={{ color: 'var(--color-ink-primary)' }}>{c.title}</strong>
                          {c.date ? ` · ${c.date}` : ''}
                          {c.location ? ` · ${c.location}` : ''}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <h3 style={{ margin: '0 0 0.45rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Briefcase size={13} /> Current Working / Job Details
                  </h3>
                  <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-primary)' }}>
                    {selectedCadet.career
                      ? `${selectedCadet.career.designation} — ${selectedCadet.career.organization} (Joined: ${selectedCadet.career.dateOfJoining})`
                      : 'NA'}
                  </p>
                </div>

                {selectedCadet.honours.length > 0 && (
                  <div>
                    <h3 style={{ margin: '0 0 0.45rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Award size={13} /> Honours &amp; Distinctions
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: 'var(--text-sm)', color: 'var(--color-ink-primary)' }}>
                      {selectedCadet.honours.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </div>
                )}

                {selectedCadet.activities.length > 0 && (
                  <div>
                    <h3 style={{ margin: '0 0 0.45rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
                      Notable Activities
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                      {selectedCadet.activities.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ) : !query.trim() ? (
            <div style={{ padding: 'var(--space-6)', textAlign: 'center', color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)' }}>
              Search any cadet by name (e.g. <strong style={{ color: 'var(--color-ink-secondary)' }}>Deepak Behera</strong>,{' '}
              <strong style={{ color: 'var(--color-ink-secondary)' }}>Srichandan Dash</strong>,{' '}
              <strong style={{ color: 'var(--color-ink-secondary)' }}>Pintu Behera</strong>,{' '}
              <strong style={{ color: 'var(--color-ink-secondary)' }}>Binmya Rout</strong>) to view their batch, camps, awards, and career details.
            </div>
          ) : cadetMatches.length === 0 && otherResults.length === 0 ? (
            <div style={{ padding: 'var(--space-6)', textAlign: 'center', color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)' }}>
              No unit records match “{query}”.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              {cadetMatches.length > 0 && (
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-brass)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Cadets & Alumni ({cadetMatches.length}) — Click to View Full Dossier
                  </div>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.4rem' }}>
                    {cadetMatches.map((c) => (
                      <li key={c.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedCadet(c)}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            background: 'rgba(66, 87, 52, 0.16)',
                            border: '1px solid var(--color-border-olive)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '0.75rem 0.95rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-ink-primary)' }}>
                              {c.rank} {c.name}
                            </div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)', marginTop: '0.15rem' }}>
                              Batch: <strong style={{ color: 'var(--color-brass)' }}>{c.batch}</strong> · Division: {c.division} · Camps: {c.camps.length}
                              {c.honours.length > 0 ? ` · ${c.honours.length} Honour(s)` : ''}
                            </div>
                          </div>
                          <ArrowRight size={15} style={{ color: 'var(--color-brass)', flexShrink: 0 }} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {otherResults.length > 0 && (
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-ink-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Officers, Camps & Programmes ({otherResults.length})
                  </div>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.35rem' }}>
                    {otherResults.map((hit) => (
                      <li key={hit.id}>
                        <button
                          type="button"
                          onClick={() => {
                            navigate(hit.route);
                            onClose();
                          }}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            background: 'transparent',
                            border: '1px solid var(--color-border-subtle)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '0.65rem 0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                          }}
                        >
                          <div>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--color-brass)' }}>
                              {hit.type}
                            </span>
                            <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-ink-primary)' }}>
                              {hit.title}
                            </div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>{hit.meta}</div>
                          </div>
                          <ArrowRight size={15} style={{ color: 'var(--color-ink-muted)', flexShrink: 0 }} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
