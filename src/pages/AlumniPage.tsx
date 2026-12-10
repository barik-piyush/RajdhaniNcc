import { useState } from 'react';
import { Award, Briefcase, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { CAREER_PLACEMENTS, ROLL_OF_HONOUR } from '../data/cadetsAndHonours';

export function AlumniPage() {
  const [selectedSector, setSelectedSector] = useState<string>('All');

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

  const notableAlumni = [...ROLL_OF_HONOUR]
    .filter((h) => h.name !== 'Rajdhani College')
    .sort((a, b) => (b.yearTag ?? 0) - (a.yearTag ?? 0) || b.slNo - a.slNo)
    .slice(0, 12);

  return (
    <div>
      <PageHeader
        eyebrow="Alumni & Service Placements"
        title="Alumni Serving The Nation"
        description="Graduates of NCC (Army) 1/3 COY, Rajdhani College serving in the Indian Army, Central Armed Police Forces (CAPF), State Police, and civil leadership."
        breadcrumb="Alumni"
        meta="Indian Army · BSF · CRPF · CISF · ITBP · RPSF · Odisha Police & Fire Services"
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="eyebrow">Post-Training Career Trajectory</span>
              <h2 className="heading-section">Career Achievements of Alumni</h2>
            </div>
            <Link to="/cadets" className="btn btn--secondary">
              Search Cadet Directory
            </Link>
          </div>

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

          <div className="table-wrap" tabIndex={0} aria-label="Career achievements of alumni table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Service / Organization</th>
                  <th>Designation</th>
                  <th>Joining</th>
                  <th>NCC Batch</th>
                  <th>Sector</th>
                </tr>
              </thead>
              <tbody>
                {filteredCareers.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600, color: 'var(--color-ink-primary)' }}>{c.name}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Briefcase size={13} style={{ color: 'var(--color-brass)', flexShrink: 0 }} />
                        {c.organization}
                      </span>
                    </td>
                    <td>{c.designation}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{c.dateOfJoining}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{c.nccBatch}</td>
                    <td>
                      <span className="badge badge--olive">{c.sector}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
            <div>
              <span className="eyebrow">Legacy Torchbearers</span>
              <h2 className="heading-section">Early Roll of Honour Alumni (2003–2012)</h2>
            </div>
            <Link to="/achievements" className="btn btn--primary">
              <Award size={16} /> View All 39 Citations
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 'var(--space-4)' }}>
            {notableAlumni.map((a) => (
              <article
                key={a.slNo}
                style={{
                  padding: 'var(--space-5)',
                  background: '#131811',
                  color: '#f6f3ea',
                  border: '1px solid var(--color-brass)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-brass)' }}>
                    {a.rank ?? 'CDT'}
                  </span>
                  <Shield size={14} style={{ color: 'var(--color-brass)' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', margin: '0.35rem 0 0.25rem' }}>
                  {a.name}
                </h3>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)' }}>
                  {a.remark}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
