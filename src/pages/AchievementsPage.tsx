import { useMemo, useState } from 'react';
import { Award, Search, Trophy } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ROLL_OF_HONOUR } from '../data/cadetsAndHonours';

const HONOUR_CATS = [
  'All',
  'RDC',
  'TSC',
  'DG Medallion',
  'YEP',
  'SSB / Defence',
  'State / Institutional Award',
] as const;

export function AchievementsPage() {
  const [cat, setCat] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...ROLL_OF_HONOUR]
      .sort((a, b) => (b.yearTag ?? 0) - (a.yearTag ?? 0) || b.slNo - a.slNo)
      .filter((h) => {
        if (cat !== 'All' && h.category !== cat) return false;
        if (!q) return true;
        return (
          h.name.toLowerCase().includes(q) ||
          h.remark.toLowerCase().includes(q) ||
          (h.rank?.toLowerCase().includes(q) ?? false)
        );
      });
  }, [cat, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Recognitions & Roll of Honour"
        title="Digital Roll of Honour & Shields (2026–2003)"
        description="Institutional parade shields, Best Institution felicitation, DDG appreciation, Officer PRCN firing honours, and all 39 cadet Roll of Honour citations."
        breadcrumb="Achievements"
      />

      <section className="section section--paper">
        <div className="container">
          <span className="eyebrow">Institutional & Officer Highlights</span>
          <h2 className="heading-section" style={{ marginBottom: 'var(--space-8)' }}>
            Unit Shields, Appreciations & Recognitions
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
            <article style={{ background: '#fff', border: '1px solid rgba(38,51,30,0.22)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
              <img src="/images/2016/2016_p25_2.jpg" alt="State Parade Champion Shield 2016" style={{ width: '100%', height: '200px', objectFit: 'cover' }} loading="lazy" />
              <div style={{ padding: 'var(--space-5)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-olive-deep)', fontWeight: 700 }}>
                  2023 · 2017 · 2016 · 2015
                </span>
                <h3 style={{ margin: '0.3rem 0 0.4rem', fontFamily: 'var(--font-heading)', color: 'var(--color-ink-dark)' }}>
                  State Level Republic Day Parade Champions
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-dark-muted)' }}>
                  Awarded State RDC Parade Champion in 2023, 2016 (PMG Square), and 2015, plus State RDC 2017
                  Seal Winner jointly with BJB Auto College.
                </p>
              </div>
            </article>

            <article style={{ background: '#fff', border: '1px solid rgba(38,51,30,0.22)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
              <img src="/images/2017/2017_p66_5.jpg" alt="YEP Singapore representation" style={{ width: '100%', height: '200px', objectFit: 'cover' }} loading="lazy" />
              <div style={{ padding: 'var(--space-5)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-olive-deep)', fontWeight: 700 }}>
                  INTERNATIONAL & PARADE RECOGNITION
                </span>
                <h3 style={{ margin: '0.3rem 0 0.4rem', fontFamily: 'var(--font-heading)', color: 'var(--color-ink-dark)' }}>
                  YEP Singapore & DDG Appreciation
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-dark-muted)' }}>
                  SUO Srichandan Dash represented India at YEP Singapore (2018); unit also won Best Institution
                  by 6(O) Bn Puri and DDG Appreciation Letter for best parade presentation in Bhubaneswar.
                </p>
              </div>
            </article>

            <article style={{ background: '#fff', border: '1px solid rgba(38,51,30,0.22)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
              <img src="/images/2018/2018_p220_3.jpg" alt="PRCN Firing Champion at OTA Kamptee" style={{ width: '100%', height: '200px', objectFit: 'cover' }} loading="lazy" />
              <div style={{ padding: 'var(--space-5)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-olive-deep)', fontWeight: 700 }}>
                  DG MEDALLIONS & OFFICER HONOURS
                </span>
                <h3 style={{ margin: '0.3rem 0 0.4rem', fontFamily: 'var(--font-heading)', color: 'var(--color-ink-dark)' }}>
                  DG Medallions & PRCN Firing Champion
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-dark-muted)' }}>
                  SUO Deepak Behera & JUO Ipsita Paikray earned DG Medallions (2021), and Capt. (Dr.) Bibhuti
                  Bhusan Mohapatra earned PRCN Firing Champion recognition at OTA Kamptee.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
            <div>
              <span className="eyebrow">Digital Roll of Honour</span>
              <h2 className="heading-section">Roll of Honour Cadets (Sl. 1–39)</h2>
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)' }}>
              <Trophy size={15} /> 39 Unit Honours (2023–2003)
            </span>
          </div>

          <div className="filter-bar">
            <label className="input-search">
              <Search size={16} style={{ color: 'var(--color-ink-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cadet name, RDC, TSC, award..."
                aria-label="Search Roll of Honour"
              />
            </label>

            <div className="chip-row">
              {HONOUR_CATS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`chip ${cat === c ? 'chip--active' : ''}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">No Roll of Honour entries match your search.</div>
          ) : (
            <div className="table-wrap" tabIndex={0} aria-label="Roll of Honour Cadets table">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sl.</th>
                    <th>Rank</th>
                    <th>Name / Contingent</th>
                    <th>Honour / Citation</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((h) => (
                    <tr key={h.slNo}>
                      <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-brass)' }}>{h.slNo}</td>
                      <td>{h.rank ?? '—'}</td>
                      <td style={{ fontWeight: 600, color: 'var(--color-ink-primary)' }}>{h.name}</td>
                      <td style={{ color: 'var(--color-ink-primary)' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Award size={14} style={{ color: 'var(--color-brass)', flexShrink: 0 }} />
                          {h.remark}
                        </span>
                      </td>
                      <td>
                        <span className="badge badge--olive">{h.category}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
