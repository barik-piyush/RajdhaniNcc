import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { CollegeLogoBadge, NccLogoBadge } from '../common/UnitLogos';
import { UNIT_IDENTITY } from '../../data/unitInfo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: 'var(--space-4)' }}>
              <NccLogoBadge size={44} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-base)', textTransform: 'uppercase', color: 'var(--color-ink-primary)' }}>
                  NCC (Army) 1/3 COY · Rajdhani College
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', marginTop: '0.15rem' }}>
                  6th Odisha Battalion NCC, Puri · Est. {UNIT_IDENTITY.establishedYear}
                </div>
              </div>
              <CollegeLogoBadge size={44} />
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', margin: 0, lineHeight: 1.65 }}>
              {UNIT_IDENTITY.disclaimer}
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Unit & History</h2>
            <ul className="footer-links">
              <li><Link to="/about">About the Unit</Link></li>
              <li><Link to="/history">History & Timeline (2026–1979)</Link></li>
              <li><Link to="/leadership">Leadership & Officers</Link></li>
              <li><Link to="/alumni">Career Achievements of Alumni</Link></li>
              <li><Link to="/training">Training & Syllabus</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Activities & Records</h2>
            <ul className="footer-links">
              <li><Link to="/cadets">Cadets & Search</Link></li>
              <li><Link to="/camps">Camps</Link></li>
              <li><Link to="/activities">Activities & Outreach</Link></li>
              <li><Link to="/achievements">Roll of Honour & Shields</Link></li>
              <li><Link to="/gallery">Photo Gallery</Link></li>
              <li><Link to="/reports">Year-Wise Chronicles</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">ANO & Unit Contact</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-primary)', fontWeight: 600, margin: '0 0 0.25rem' }}>
              {UNIT_IDENTITY.anoContact.rank} {UNIT_IDENTITY.anoContact.name}
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)', margin: '0 0 var(--space-3)' }}>
              {UNIT_IDENTITY.anoContact.designation}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: 'var(--space-3)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
              {UNIT_IDENTITY.anoContact.phones.map((ph) => (
                <a
                  key={ph}
                  href={`tel:+91${ph}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-brass)' }}
                >
                  <Phone size={14} aria-hidden="true" /> +91 {ph}
                </a>
              ))}
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)', margin: '0 0 var(--space-4)' }}>
              {UNIT_IDENTITY.verifiedContact.college}, {UNIT_IDENTITY.verifiedContact.cityStatePin}
            </p>
            <Link to="/contact" className="btn btn--secondary" style={{ padding: '0.5rem 1rem', fontSize: 'var(--text-xs)' }}>
              Contact Us
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            NCC (Army) 1/3 COY · Rajdhani College, Bhubaneswar
          </span>
          <span>
            Designed by{' '}
            <a
              href="https://bpiyushportfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--color-brass)', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Piyush Barik
            </a>
          </span>
          <span>
            6th Odisha Battalion NCC, Puri · Berhampur Group
          </span>
        </div>
      </div>
    </footer>
  );
}
