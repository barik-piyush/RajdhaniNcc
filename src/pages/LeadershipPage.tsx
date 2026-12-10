import { Phone, Shield } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { NccLogoBadge } from '../components/common/UnitLogos';
import { DOCUMENTED_INSTITUTIONAL_LEADERS, OFFICER_SUCCESSION } from '../data/officers';
import { UNIT_IDENTITY } from '../data/unitInfo';

export function LeadershipPage() {
  const currentAno = OFFICER_SUCCESSION[OFFICER_SUCCESSION.length - 1];

  return (
    <div>
      <PageHeader
        eyebrow="Command & ANO Lineage"
        title="Leadership & NCC Officers (Present–1979)"
        description="Digital succession of Associate NCC Officers (ANOs) and Care Taker Officers (CTOs) commanding 1/3 COY NCC (Army Wing) at Rajdhani College since 1979."
        breadcrumb="Leadership & Officers"
        meta={`Present ANO: ${UNIT_IDENTITY.anoContact.rank} ${UNIT_IDENTITY.anoContact.name}`}
      />

      <section className="section section--paper">
        <div className="container">
          <div className="honours-ledger" style={{ marginTop: 0 }}>
            {/* Digital Command Spotlight Card (replaces old red-wall board image) */}
            <div
              style={{
                padding: 'var(--space-6)',
                background: 'linear-gradient(155deg, #10170f 0%, #1d2a1b 100%)',
                color: '#f6f3ea',
                borderRadius: 'var(--radius-sm)',
                border: '1.5px solid var(--color-brass)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(103, 131, 82, 0.35)',
                    borderColor: 'rgba(147, 196, 125, 0.65)',
                    color: '#e3f7df',
                    fontWeight: 700,
                  }}
                >
                  Serving ANO
                </span>
                <NccLogoBadge size={42} />
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
                1/3 COY · NCC (ARMY WING) · 02.04.2016 – PRESENT
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '0.4rem 0 0.5rem', textTransform: 'uppercase' }}>
                {UNIT_IDENTITY.anoContact.rank} {UNIT_IDENTITY.anoContact.name}
              </h2>
              <p style={{ margin: '0 0 var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                {UNIT_IDENTITY.anoContact.designation}
              </p>

              <div style={{ borderTop: '1px solid rgba(212, 175, 55, 0.3)', paddingTop: 'var(--space-4)', display: 'grid', gap: '0.45rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
                  Contact Us
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>
                  {UNIT_IDENTITY.anoContact.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:+91${ph}`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#f6f3ea' }}
                    >
                      <Phone size={14} style={{ color: 'var(--color-brass)' }} /> +91 {ph}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="eyebrow">Digital Succession Ledger (Present–1979)</span>
              <h2 className="heading-section" style={{ marginBottom: 'var(--space-5)' }}>
                Unit NCC Officers & CTOs
              </h2>

              <div className="table-wrap" tabIndex={0} aria-label="Unit NCC Officers and CTOs table" style={{ background: '#fff', borderColor: 'rgba(38,51,30,0.28)' }}>
                <table className="data-table">
                  <thead>
                    <tr style={{ background: '#1e2918' }}>
                      <th>Sl.</th>
                      <th>Rank</th>
                      <th>Officer Name</th>
                      <th>From</th>
                      <th>To</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...OFFICER_SUCCESSION].sort((a, b) => b.slNo - a.slNo).map((o) => (
                      <tr key={o.slNo}>
                        <td style={{ color: 'var(--color-ink-dark)', fontWeight: 600 }}>{o.slNo}</td>
                        <td style={{ color: 'var(--color-olive-deep)', fontWeight: 700 }}>{o.rank}</td>
                        <td style={{ color: 'var(--color-ink-dark)', fontWeight: 700 }}>{o.name}</td>
                        <td style={{ color: 'var(--color-ink-dark-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                          {o.fromDate}
                        </td>
                        <td style={{ color: 'var(--color-ink-dark-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                          {o.toDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Officer Training & Stewardship</span>
          <h2 className="heading-section">PRCN Training at OTA Kamptee & Unit Leadership</h2>
          <p className="lead" style={{ marginTop: 'var(--space-4)' }}>
            {currentAno.sourceNote}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--space-8)',
              marginTop: 'var(--space-8)',
              alignItems: 'start',
            }}
          >
            <div className="tactical-panel" style={{ padding: 'var(--space-6)' }}>
              <h3 style={{ marginTop: 0, fontFamily: 'var(--font-display)', color: 'var(--color-brass)', display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase' }}>
                <Shield size={18} /> {currentAno.rank} {currentAno.name}
              </h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--color-ink-secondary)', display: 'grid', gap: '0.6rem', fontSize: 'var(--text-sm)' }}>
                {currentAno.additionalRecords?.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="framed-photo">
                <img src="/images/2018/2018_p220_3.jpg" alt="Firing Champion during PRCN Training at OTA Kamptee" loading="lazy" />
                <div className="framed-photo__caption">Firing Champion, OTA Kamptee (PRCN)</div>
              </div>
              <div className="framed-photo">
                <img src="/images/2018/2018_p222_2.jpg" alt="Passing Out Parade at OTA Kamptee" loading="lazy" />
                <div className="framed-photo__caption">Passing Out Parade, OTA Kamptee</div>
              </div>
            </div>
          </div>

          <div className="rule-top" style={{ marginTop: 'var(--space-12)' }}>
            <span className="eyebrow">Supporting Leadership</span>
            <h2 className="heading-section" style={{ marginBottom: 'var(--space-6)' }}>
              College, Battalion & Academy Mentors
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
              {[...DOCUMENTED_INSTITUTIONAL_LEADERS].sort((a, b) => b.year.localeCompare(a.year)).map((ldr) => (
                <article key={ldr.name} className="tactical-panel" style={{ padding: 'var(--space-5)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-brass)' }}>
                    {ldr.year}
                  </div>
                  <h3 style={{ margin: '0.35rem 0 0.25rem', fontFamily: 'var(--font-heading)', fontSize: 'var(--text-lg)' }}>
                    {ldr.name}
                  </h3>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)', marginBottom: 'var(--space-3)' }}>
                    {ldr.role}
                  </div>
                  <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                    {ldr.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
