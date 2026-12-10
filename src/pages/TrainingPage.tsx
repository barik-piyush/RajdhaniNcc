import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { INSTITUTIONAL_TRAINING_LOGS, TRAINING_SYLLABUS } from '../data/syllabus';

export function TrainingPage() {
  const [streamFilter, setStreamFilter] = useState<'All' | 'Common' | 'Specialised'>('All');
  const [expandedId, setExpandedId] = useState<string>('com-3');

  const subjects = TRAINING_SYLLABUS.filter(
    (s) => streamFilter === 'All' || s.stream === streamFilter
  );

  return (
    <div>
      <PageHeader
        eyebrow="Curriculum & Institutional Training"
        title="Training Syllabus & Parade Structure"
        description="Complete 3-year SD/SW (Army) Block Syllabus (210 Common Periods + 90 Specialised Army Periods = 300 Periods) preparing cadets for ‘B’ and ‘C’ Certificate examinations."
        breadcrumb="Training & Syllabus"
        meta="Common: 66 / 72 / 72 Periods · Specialised: 24 / 33 / 33 Periods · Total: 300 Periods"
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
              Syllabus Stream:
            </span>
            <div className="chip-row">
              {(['All', 'Common', 'Specialised'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStreamFilter(st)}
                  className={`chip ${streamFilter === st ? 'chip--active' : ''}`}
                >
                  {st === 'All' ? 'All 17 Subjects (300 Periods)' : `${st} Subjects`}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
            {subjects.map((sub) => {
              const isOpen = expandedId === sub.id;
              const total = sub.firstYearPeriods + sub.secondYearPeriods + sub.thirdYearPeriods;
              return (
                <div
                  key={sub.id}
                  className="tactical-panel"
                  style={{ overflow: 'hidden' }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : sub.id)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: 'var(--space-4) var(--space-5)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 'var(--space-4)',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <span className="badge badge--olive" style={{ marginRight: '0.6rem' }}>
                        {sub.stream} · {sub.abbreviation}
                      </span>
                      <strong style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-lg)' }}>
                        {sub.number}. {sub.name}
                      </strong>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)' }}>
                      <span>1st: {sub.firstYearPeriods}</span>
                      <span>2nd: {sub.secondYearPeriods}</span>
                      <span>3rd: {sub.thirdYearPeriods}</span>
                      <span style={{ color: 'var(--color-ink-primary)' }}>Total: {total}</span>
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 var(--space-5) var(--space-5)', borderTop: '1px solid var(--color-border-subtle)' }}>
                      <div className="table-wrap" tabIndex={0} aria-label={`${sub.name} syllabus table`} style={{ marginTop: 'var(--space-3)' }}>
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>Code</th>
                              <th>Topic / Training Area</th>
                              <th>1st Yr</th>
                              <th>2nd Yr</th>
                              <th>3rd Yr</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sub.topics.map((t) => (
                              <tr key={t.code}>
                                <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-brass)', whiteSpace: 'nowrap' }}>
                                  {t.code}
                                </td>
                                <td style={{ color: 'var(--color-ink-primary)' }}>{t.title}</td>
                                <td>{t.firstYearHours}</td>
                                <td>{t.secondYearHours}</td>
                                <td>{t.thirdYearHours}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <span className="eyebrow">Practical & Battalion-Level Training</span>
          <h2 className="heading-section" style={{ marginBottom: 'var(--space-8)' }}>
            Institutional Training Highlights
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 'var(--space-6)' }}>
            {INSTITUTIONAL_TRAINING_LOGS.map((log) => (
              <article
                key={log.year}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(38,51,30,0.2)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <img
                  src={log.image}
                  alt={log.title}
                  style={{ width: '100%', height: '190px', objectFit: 'cover' }}
                  loading="lazy"
                />
                <div style={{ padding: 'var(--space-5)', flex: 1 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-olive-deep)', fontWeight: 700 }}>
                    {log.year}
                  </span>
                  <h3 style={{ margin: '0.35rem 0 0.5rem', fontFamily: 'var(--font-heading)', fontSize: 'var(--text-lg)', color: 'var(--color-ink-dark)' }}>
                    {log.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-dark-muted)' }}>
                    {log.details}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
