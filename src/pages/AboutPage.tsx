import { PageHeader } from '../components/common/PageHeader';
import { CollegeLogoBadge, NccLogoBadge } from '../components/common/UnitLogos';
import { UNIT_IDENTITY } from '../data/unitInfo';

const NCC_ARMY_RANKS = [
  { abbr: 'SUO', title: 'Senior Under Officer', role: 'Senior-most cadet appointment leading the 1/3 COY parade & discipline.' },
  { abbr: 'JUO', title: 'Junior Under Officer', role: 'Platoon-level cadet commander assisting company training and camps.' },
  { abbr: 'CQMS', title: 'Company Quarter Master Sergeant', role: 'Manages unit stores, uniform issue, and camp logistics.' },
  { abbr: 'Sgt', title: 'Sergeant', role: 'Leads section drill, weapon classes, and junior cadet mentoring.' },
  { abbr: 'CPL', title: 'Corporal', role: 'Section second-in-command responsible for drill standards.' },
  { abbr: 'LCpl', title: 'Lance Corporal', role: 'First NCO leadership appointment for senior cadets.' },
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Institutional Profile"
        title="About NCC (Army) 1/3 COY, Rajdhani College"
        description="Established in 1979 as a sub-unit of 6th Odisha Battalion, NCC, Puri under the Berhampur Group, serving students of Rajdhani College, Bhubaneswar."
        breadcrumb="About the Unit"
        meta="Established: 1979 · Institution Origin: 1972 · Bhubaneswar – 751003, Odisha"
      />

      <section className="section section--paper">
        <div className="container">
          <div className="split-editorial">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <NccLogoBadge size={50} />
                  <div>
                    <span className="eyebrow">Institutional Background</span>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-olive-deep)', fontWeight: 700 }}>
                      RAJDHANI COLLEGE · 1/3 COY ARMY WING
                    </div>
                  </div>
                </div>
                <CollegeLogoBadge size={50} />
              </div>

              <h2 className="heading-section" style={{ marginTop: 0 }}>
                {UNIT_IDENTITY.aboutHeading}
              </h2>
              <p style={{ marginTop: 'var(--space-5)', color: 'var(--color-ink-dark-muted)', lineHeight: 1.75 }}>
                {UNIT_IDENTITY.aboutIntroLead}
              </p>
              <p style={{ color: 'var(--color-ink-dark-muted)', lineHeight: 1.75 }}>
                {UNIT_IDENTITY.aboutBody}
              </p>
            </div>

            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              <div className="framed-photo">
                <img
                  src="/images/2016/2016_p23_1.jpg"
                  alt="Rajdhani College NCC cadets marching in State Independence Day Parade"
                  loading="lazy"
                />
                <div className="framed-photo__caption">
                  Rajdhani College NCC Contingent during State Independence Day Parade, Bhubaneswar.
                </div>
              </div>
              <div className="framed-photo">
                <img
                  src="/images/2025/2025_p440_1.jpg"
                  alt="Har Ghar Tiranga 140-meter National Flag Walkathon by Rajdhani College cadets"
                  loading="lazy"
                />
                <div className="framed-photo__caption">
                  Har Ghar Tiranga 140-Meter National Flag Walkathon at Rajdhani College.
                </div>
              </div>
            </div>
          </div>

          <div className="rule-top" style={{ marginTop: 'var(--space-16)' }}>
            <span className="eyebrow">Hierarchy & Appointments</span>
            <h2 className="heading-section">Rank & Command Structure</h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 'var(--space-4)',
                marginTop: 'var(--space-8)',
              }}
            >
              {NCC_ARMY_RANKS.map((r) => (
                <div
                  key={r.abbr}
                  style={{
                    padding: 'var(--space-5)',
                    background: '#131811',
                    color: '#f6f3ea',
                    border: '1px solid var(--color-brass)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--color-brass)' }}>
                      {r.abbr}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-olive-bright)' }}>
                      ARMY WING
                    </span>
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '0.25rem', fontSize: 'var(--text-sm)' }}>{r.title}</div>
                  <p style={{ margin: '0.45rem 0 0', fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)' }}>
                    {r.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
