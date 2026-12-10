import { useMemo, useState } from 'react';
import { Award, Briefcase, Compass, Search, ShieldCheck, UserCheck } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import {
  BATCH_STRENGTHS,
  CAREER_PLACEMENTS,
} from '../data/cadetsAndHonours';
import { SITE_CONTENT, UNIT_IDENTITY } from '../data/unitInfo';
import { searchCadetProfiles } from '../utils/cadetSearch';

export function CadetsPage() {
  const [cadetQuery, setCadetQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('All');

  const cadetSearchResults = useMemo(() => searchCadetProfiles(cadetQuery), [cadetQuery]);

  const sectors = [
    'All',
    'Armed Forces',
    'CAPF / Paramilitary',
    'Police & Fire / Forest',
    'Banking / Hospitality / Education / Sports',
  ];

  const filteredCareers = CAREER_PLACEMENTS.filter(
    (c) => selectedSector === 'All' || c.sector === selectedSector
  ).sort((a, b) => b.reportYear - a.reportYear);

  const sortedBatchStrengths = [...BATCH_STRENGTHS].sort((a, b) => b.reportYear - a.reportYear);
  const certificatePassRates = [...SITE_CONTENT.certificatePassRates].sort((a, b) => b.year - a.year);

  return (
    <div>
      <PageHeader
        eyebrow="Cadet Search, Batches & Alumni"
        title="Cadet Corner & Directory Lookup"
        description="Search any cadet or alumni by name to view their Batch, Attended Camps, and Current Working / Job Details (contact details excluded)."
        breadcrumb="Cadet Corner"
        meta="Privacy-Protected · Regimental Numbers & Cadet Contact Numbers Excluded"
      />

      {/* Interactive Cadet & Alumni Profile Lookup */}
      <section className="section section--graphite">
        <div className="container">
          <span className="eyebrow">Cadet &amp; Alumni Search</span>
          <h2 className="heading-section">Find Any Cadet or Alumni by Name</h2>
          <p className="lead" style={{ marginTop: 'var(--space-3)' }}>
            Enter a name (e.g. <strong>Piyush Barik</strong>, <strong>Deepak Behera</strong>,{' '}
            <strong>Pintu Behera</strong>, <strong>Om Prasad Nayak</strong>, or <strong>Surendra Chaudhury</strong>)
            to view their Batch, Attended Camps, and Current Working Details (shows <strong>NA</strong> if unavailable).
          </p>

          <div className="filter-bar" style={{ marginTop: 'var(--space-6)' }}>
            <label className="input-search">
              <Search size={16} style={{ color: 'var(--color-brass)' }} />
              <input
                type="search"
                value={cadetQuery}
                onChange={(e) => setCadetQuery(e.target.value)}
                placeholder="Type cadet or alumni name (e.g. Piyush Barik, Pintu Behera)..."
                aria-label="Search cadet or alumni by name"
              />
            </label>
          </div>

          {!cadetQuery.trim() ? (
            <div className="notice-box">
              <ShieldCheck size={20} style={{ color: 'var(--color-brass)', flexShrink: 0, marginTop: '0.15rem' }} />
              <div>
                <strong style={{ display: 'block', marginBottom: '0.2rem' }}>223+ Indexed Cadet &amp; Alumni Profiles (2003–2029)</strong>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                  {UNIT_IDENTITY.privacyNotice}
                </span>
              </div>
            </div>
          ) : cadetSearchResults.length === 0 ? (
            <div className="empty-state">
              No cadet or alumni profile found matching “{cadetQuery}”.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-5)' }}>
              {cadetSearchResults.map((c) => (
                <article key={c.id} className="tactical-panel" style={{ padding: 'var(--space-5)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="badge badge--verified">
                      <UserCheck size={12} /> Batch: {c.batch || 'NA'}
                    </span>
                    <span className="badge badge--olive">Division: {c.division}</span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', margin: '0.65rem 0 0.25rem', textTransform: 'uppercase' }}>
                    {c.rank} {c.name}
                  </h3>

                  <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-3)', marginTop: 'var(--space-3)', display: 'grid', gap: '0.65rem', fontSize: 'var(--text-xs)' }}>
                    <div>
                      <strong style={{ color: 'var(--color-brass)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Compass size={14} /> Attended Camps:
                      </strong>
                      {c.camps.length === 0 ? (
                        <div style={{ color: 'var(--color-ink-secondary)', marginTop: '0.2rem' }}>NA</div>
                      ) : (
                        <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', color: 'var(--color-ink-secondary)', display: 'grid', gap: '0.25rem' }}>
                          {c.camps.map((camp, i) => (
                            <li key={i}>
                              {camp.title}
                              {camp.date ? ` (${camp.date})` : ''}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div>
                      <strong style={{ color: 'var(--color-brass)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Briefcase size={14} /> Current Working / Job Details:
                      </strong>
                      <div style={{ color: 'var(--color-ink-primary)', marginTop: '0.2rem' }}>
                        {c.career
                          ? `${c.career.designation} — ${c.career.organization} (Joined: ${c.career.dateOfJoining})`
                          : 'NA'}
                      </div>
                    </div>

                    {c.honours.length > 0 && (
                      <div>
                        <strong style={{ color: 'var(--color-brass)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Award size={14} /> Honours:
                        </strong>
                        <div style={{ color: 'var(--color-ink-primary)', marginTop: '0.2rem' }}>
                          {c.honours.join(' · ')}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Batch Strength (2026–2016)</span>
          <h2 className="heading-section" style={{ marginBottom: 'var(--space-6)' }}>
            Year-Wise Cadet Enrollment &amp; Rank-Holders
          </h2>

          <div className="table-wrap" tabIndex={0} aria-label="Year-wise cadet enrollment table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Session</th>
                  <th>3rd Yr</th>
                  <th>2nd Yr</th>
                  <th>1st Yr</th>
                  <th>Total</th>
                  <th>SD / SW Split</th>
                  <th>Rank-Holders</th>
                </tr>
              </thead>
              <tbody>
                {sortedBatchStrengths.map((b) => (
                  <tr key={b.reportYear}>
                    <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-brass)' }}>
                      {b.reportYear}
                    </td>
                    <td>{b.sessionLabel}</td>
                    <td>{b.thirdYear}</td>
                    <td>{b.secondYear}</td>
                    <td>{b.firstYear}</td>
                    <td style={{ fontWeight: 700, color: 'var(--color-ink-primary)' }}>{b.total}</td>
                    <td>
                      SD: {b.sd} / SW: {b.sw}
                      {b.uncoded ? ` (+${b.uncoded} uncoded)` : ''}
                    </td>
                    <td style={{ maxWidth: '340px' }}>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)' }}>
                        {b.rankHolders.join(', ')}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Academic Course Results — ONLY Certificate Types & Pass Percentages (2025–2016) */}
      <section className="section section--paper">
        <div className="container">
          <span className="eyebrow">Academic Course Results</span>
          <h2 className="heading-section">‘B’ &amp; ‘C’ Certificate Passing Percentages (2025–2016)</h2>

          <div className="table-wrap" tabIndex={0} aria-label="B and C Certificate Passing Percentages table" style={{ marginTop: 'var(--space-8)', background: '#fff', borderColor: 'rgba(38,51,30,0.28)' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Exam Year</th>
                  <th>‘B’ Certificate Pass Percentage</th>
                  <th>‘C’ Certificate Pass Percentage</th>
                </tr>
              </thead>
              <tbody>
                {certificatePassRates.map((row) => (
                  <tr key={row.year}>
                    <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-ink-dark)' }}>
                      {row.year}
                    </td>
                    <td style={{ fontWeight: 700, color: row.bCertPass === 'NA' ? 'var(--color-ink-dark-muted)' : '#173a15' }}>
                      {row.bCertPass || 'NA'}
                    </td>
                    <td style={{ fontWeight: 700, color: row.cCertPass === 'NA' ? 'var(--color-ink-dark-muted)' : '#173a15' }}>
                      {row.cCertPass || 'NA'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Post-Training Career Records</span>
          <h2 className="heading-section">Career Achievements of Alumni</h2>

          <div className="filter-bar" style={{ marginTop: 'var(--space-6)' }}>
            <div className="chip-row">
              {sectors.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSelectedSector(sec)}
                  className={`chip ${selectedSector === sec ? 'chip--active' : ''}`}
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap" tabIndex={0} aria-label="Alumni career records table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Service / Organization</th>
                  <th>Designation</th>
                  <th>Joining</th>
                  <th>NCC Batch</th>
                </tr>
              </thead>
              <tbody>
                {filteredCareers.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600, color: 'var(--color-ink-primary)' }}>{c.name}</td>
                    <td>{c.organization}</td>
                    <td>{c.designation}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>{c.dateOfJoining}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>{c.nccBatch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
