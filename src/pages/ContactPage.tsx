import { useState } from 'react';
import { Building2, Check, Copy, ExternalLink, MapPin, Phone, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { CollegeLogoBadge, NccLogoBadge } from '../components/common/UnitLogos';
import { UNIT_IDENTITY } from '../data/unitInfo';

const UNIT_CAMPUS_MAP_URL = UNIT_IDENTITY.verifiedContact.unitCampusMapUrl;
const BATTALION_HQ_MAP_URL = UNIT_IDENTITY.verifiedContact.battalionHqMapUrl;

export function ContactPage() {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2500);
    } catch {
      window.prompt('Copy Google Maps link:', url);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Unit & Officer Contact"
        title="Contact Us — NCC (Army) 1/3 COY"
        description="Official unit office details, Associate NCC Officer (ANO) contact numbers, and battalion affiliation for Rajdhani College, Bhubaneswar."
        breadcrumb="Contact Us"
      />

      <section className="section section--paper">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
            {/* ANO Contact Card */}
            <div
              style={{
                padding: 'var(--space-6)',
                background: 'linear-gradient(155deg, #10170f 0%, #1d2a1b 100%)',
                color: '#f7f4ec',
                border: '1.5px solid var(--color-brass)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(103, 131, 82, 0.35)',
                    borderColor: 'rgba(147, 196, 125, 0.65)',
                    color: '#e3f7df',
                    fontWeight: 700,
                  }}
                >
                  Associate NCC Officer (ANO)
                </span>
                <NccLogoBadge size={40} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-brass)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase' }}>
                <User size={14} /> ANO · NCC Army Wing
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', margin: '0.35rem 0 0.25rem', textTransform: 'uppercase' }}>
                {UNIT_IDENTITY.anoContact.rank} {UNIT_IDENTITY.anoContact.name}
              </h2>
              <p style={{ margin: '0 0 var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)' }}>
                {UNIT_IDENTITY.anoContact.designation}
              </p>

              <div style={{ borderTop: '1px solid rgba(226, 190, 74, 0.3)', paddingTop: 'var(--space-4)', display: 'grid', gap: '0.5rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
                  Phone Numbers
                </div>
                {UNIT_IDENTITY.anoContact.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:+91${ph}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-base)',
                      fontWeight: 700,
                      color: '#f7f4ec',
                    }}
                  >
                    <Phone size={15} style={{ color: 'var(--color-brass)' }} /> +91 {ph}
                  </a>
                ))}
              </div>
            </div>

            {/* Unit Office Address with Rajdhani College Campus Background + Clickable Unit Campus Map Button */}
            <div
              style={{
                position: 'relative',
                padding: 'var(--space-6)',
                borderRadius: 'var(--radius-sm)',
                border: '1.5px solid var(--color-brass)',
                overflow: 'hidden',
                backgroundImage:
                  'linear-gradient(180deg, rgba(9, 14, 9, 0.58) 0%, rgba(9, 14, 9, 0.92) 68%), url("/images/rajdhani-campus.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#f7f4ec',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <a
                    href={UNIT_CAMPUS_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: 'var(--text-xs)' }}
                    aria-label="Open Unit Campus location on Google Maps"
                  >
                    <MapPin size={14} aria-hidden="true" />
                    Unit Campus
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(UNIT_CAMPUS_MAP_URL)}
                    className="btn btn--secondary"
                    style={{ padding: '0.45rem 0.65rem', fontSize: 'var(--text-xs)', color: '#f7f4ec', borderColor: 'rgba(226, 190, 74, 0.45)' }}
                    aria-label="Copy Unit Campus Google Maps link"
                    title="Copy Google Maps link"
                  >
                    {copiedUrl === UNIT_CAMPUS_MAP_URL ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
                <CollegeLogoBadge size={42} />
              </div>

              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', margin: '0.5rem 0 0.5rem', color: '#f7f4ec', textTransform: 'uppercase' }}>
                  Unit Office Address
                </h2>
                <p style={{ margin: 0, color: '#ebe6d8', lineHeight: 1.7, fontSize: 'var(--text-sm)' }}>
                  <strong style={{ color: 'var(--color-brass)' }}>{UNIT_IDENTITY.verifiedContact.officeTitle}</strong>
                  <br />
                  {UNIT_IDENTITY.verifiedContact.college}
                  <br />
                  {UNIT_IDENTITY.verifiedContact.cityStatePin}
                </p>
              </div>
            </div>

            {/* Battalion & Group Affiliation with 6 Odisha Bn Puri Banner Background + Clickable Building Button */}
            <div
              style={{
                position: 'relative',
                padding: 'var(--space-6)',
                borderRadius: 'var(--radius-sm)',
                border: '1.5px solid var(--color-brass)',
                overflow: 'hidden',
                backgroundImage:
                  'linear-gradient(180deg, rgba(9, 14, 9, 0.55) 0%, rgba(9, 14, 9, 0.92) 68%), url("/images/6-odisha-bn-puri.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#f7f4ec',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <a
                    href={BATTALION_HQ_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: 'var(--text-xs)' }}
                    aria-label="Open 6th Odisha Battalion NCC Puri location on Google Maps"
                  >
                    <Building2 size={15} aria-hidden="true" />
                    Battalion HQ
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(BATTALION_HQ_MAP_URL)}
                    className="btn btn--secondary"
                    style={{ padding: '0.45rem 0.65rem', fontSize: 'var(--text-xs)', color: '#f7f4ec', borderColor: 'rgba(226, 190, 74, 0.45)' }}
                    aria-label="Copy Battalion HQ Google Maps link"
                    title="Copy Google Maps link"
                  >
                    {copiedUrl === BATTALION_HQ_MAP_URL ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
                <NccLogoBadge size={40} />
              </div>

              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', margin: '0.5rem 0 0.5rem', color: '#f7f4ec', textTransform: 'uppercase' }}>
                  Battalion &amp; Group Affiliation
                </h2>
                <p style={{ margin: 0, color: '#ebe6d8', lineHeight: 1.7, fontSize: 'var(--text-sm)' }}>
                  {UNIT_IDENTITY.verifiedContact.battalion}
                  <br />
                  Unit Established: <strong style={{ color: 'var(--color-brass)' }}>{UNIT_IDENTITY.establishedYear}</strong>
                </p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 'var(--space-8)', display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <Link to="/leadership" className="btn btn--primary">
              View Officers Lineage
            </Link>
            <Link to="/cadets" className="btn btn--secondary">
              Search Cadet Directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
