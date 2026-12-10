import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  Crosshair,
  Flame,
  Mountain,
  Shield,
} from 'lucide-react';
import { HeroTopographyCanvas } from '../components/3d/HeroTopographyCanvas';
import { NccLogoBadge } from '../components/common/UnitLogos';
import { LightboxModal } from '../components/gallery/LightboxModal';
import { ACTIVITIES_ARCHIVE } from '../data/activities';
import { ROLL_OF_HONOUR } from '../data/cadetsAndHonours';
import { CAMPS_ARCHIVE } from '../data/camps';
import { GALLERY_PHOTOS } from '../data/gallery';
import { ANNUAL_REPORTS } from '../data/reports';
import { TIMELINE_MILESTONES } from '../data/timeline';
import { SITE_CONTENT, UNIT_IDENTITY } from '../data/unitInfo';
import { useReducedMotion } from '../hooks/useMediaCapabilities';
import type { GalleryPhoto } from '../types/archive';
import '../styles/home.css';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = [Shield, Crosshair, Mountain, Flame];
const PILLAR_CTAS = [
  { label: 'Explore Honours', to: '/achievements' },
  { label: 'View 300-Hr Syllabus', to: '/training' },
  { label: 'Explore Camps', to: '/camps' },
  { label: 'Search Cadet Records', to: '/cadets' },
];

const SOLDIER_PILLARS = SITE_CONTENT.soldierSection.pillars.map((p, idx) => ({
  ...p,
  icon: PILLAR_ICONS[idx % PILLAR_ICONS.length],
  cta: PILLAR_CTAS[idx % PILLAR_CTAS.length],
}));

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const featuredActivity = ACTIVITIES_ARCHIVE.find((a) => a.id === 'act-2025-4') ?? ACTIVITIES_ARCHIVE[0];
  const secondaryActivities = ACTIVITIES_ARCHIVE.filter((a) =>
    ['act-2026-2', 'act-2022-1', 'act-2017-3', 'act-2016-5'].includes(a.id)
  ).sort((a, b) => b.year - a.year);

  const featuredHonours = ROLL_OF_HONOUR.filter((h) =>
    [20, 26, 27, 33, 34, 35, 36, 38, 39].includes(h.slNo)
  ).sort((a, b) => (b.yearTag ?? 0) - (a.yearTag ?? 0) || b.slNo - a.slNo);

  const previewPhotos = SITE_CONTENT.featuredGalleryIds
    .map((id) => GALLERY_PHOTOS.find((p) => p.id === id))
    .filter((p): p is GalleryPhoto => Boolean(p))
    .sort((a, b) => b.year - a.year);

  const legacyHighlights = TIMELINE_MILESTONES.filter((m) =>
    ['ms-1979', 'ms-2016', 'ms-2020', 'ms-2025'].includes(m.id)
  ).sort((a, b) => b.sortYear - a.sortYear);

  const featuredCamps = CAMPS_ARCHIVE.filter((c) =>
    ['camp-2016-8', 'camp-2017-6', 'camp-2020-4', 'camp-2025-6', 'camp-2026-1'].includes(c.id)
  ).sort((a, b) => b.year - a.year);

  const sortedReports = [...ANNUAL_REPORTS].sort((a, b) => b.year - a.year);

  return (
    <div ref={rootRef}>
      {/* SECTION 1 — HERO */}
      <section className="hero" aria-label="Rajdhani College NCC Unit Hero">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="hero__bg-photo"
          aria-hidden="true"
        />
        <HeroTopographyCanvas />
        <div className="hero__scrim" aria-hidden="true" />

        <div className="container hero__content">
          <div className="hero__hud-bar hero-stagger">
            <span>
              <strong>{UNIT_IDENTITY.unitTitle}</strong> · {UNIT_IDENTITY.institutionName}
            </span>
            <span>
              <strong>{UNIT_IDENTITY.affiliation}</strong> · {UNIT_IDENTITY.groupAffiliation}
            </span>
            <span>
              EST. <strong>{UNIT_IDENTITY.establishedYear}</strong> · {UNIT_IDENTITY.motto}
            </span>
          </div>

          <div className="hero__crest-lockup hero-stagger">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-4)' }}>
              <NccLogoBadge size={60} />
              <div>
                <span className="eyebrow">{UNIT_IDENTITY.heroEyebrow}</span>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-ink-primary)', marginTop: '0.35rem' }}>
                  {UNIT_IDENTITY.locationShort}
                </div>
              </div>
            </div>
          </div>

          <h1 className="hero__title hero-stagger">
            {UNIT_IDENTITY.heroHeadline}
          </h1>

          <p className="hero__sub hero-stagger">
            {UNIT_IDENTITY.heroSubheadline}
          </p>

          <div className="hero__actions hero-stagger">
            <Link to="/training" className="btn btn--primary">
              Step Into The Training
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/cadets" className="btn btn--secondary">
              Search Cadet Records
            </Link>
            <Link to="/history" className="btn btn--ghost">
              Unit Legacy (1979–2026)
            </Link>
          </div>

          <div className="hero__facts hero-stagger">
            <div className="hero__fact-card">
              <span className="hero__fact-label">Unit Commissioned</span>
              <span className="hero__fact-value">1979 · NCC (Army) 1/3 COY</span>
            </div>
            <div className="hero__fact-card">
              <span className="hero__fact-label">Parent Battalion</span>
              <span className="hero__fact-value">6th Odisha Bn NCC, Puri</span>
            </div>
            <div className="hero__fact-card">
              <span className="hero__fact-label">National Selections</span>
              <span className="hero__fact-value">RDC · TSC · YEP · DG</span>
            </div>
            <div className="hero__fact-card">
              <span className="hero__fact-label">ANO</span>
              <span className="hero__fact-value">{UNIT_IDENTITY.anoContact.rank} {UNIT_IDENTITY.anoContact.name}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1B — THE SOLDIER'S PATH */}
      <section className="section section--graphite reveal-section" aria-labelledby="soldier-path-heading">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="eyebrow">{SITE_CONTENT.soldierSection.eyebrow}</span>
              <h2 id="soldier-path-heading" className="heading-section">
                {SITE_CONTENT.soldierSection.heading}
              </h2>
            </div>
            <Link to="/about" className="btn btn--secondary">
              Inspect Unit Profile
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="soldier-pillars">
            {SOLDIER_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.code} className="tactical-panel pillar-card">
                  <div>
                    <div className="pillar-card__index">
                      <span>{pillar.code}</span>
                      <Icon size={18} style={{ color: 'var(--color-brass)' }} aria-hidden="true" />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', margin: 'var(--space-4) 0 var(--space-2)', textTransform: 'uppercase' }}>
                      {pillar.title}
                    </h3>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-olive-bright)', marginBottom: 'var(--space-3)' }}>
                      {pillar.metric}
                    </div>
                    <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', lineHeight: 1.65 }}>
                      {pillar.description}
                    </p>
                  </div>

                  <Link to={pillar.cta.to} className="btn btn--ghost" style={{ justifyContent: 'flex-start', paddingLeft: 0 }}>
                    {pillar.cta.label}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="creed-banner">
            <div>
              <span className="eyebrow">{SITE_CONTENT.soldierSection.creedEyebrow}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '0.5rem 0', textTransform: 'uppercase' }}>
                {SITE_CONTENT.soldierSection.creedHeading}
              </h3>
              <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', maxWidth: '64ch' }}>
                {SITE_CONTENT.soldierSection.creedBody}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              <Link to="/cadets" className="btn btn--primary">
                Search Cadet Profiles
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                Contact ANO
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — INSTITUTIONAL INTRODUCTION */}
      <section className="section section--paper reveal-section" aria-labelledby="intro-heading">
        <div className="container">
          <div className="split-editorial">
            <div>
              <span className="eyebrow">Institutional Identity</span>
              <h2 id="intro-heading" className="heading-section">
                {UNIT_IDENTITY.aboutHeading}
              </h2>
              <p className="lead" style={{ marginTop: 'var(--space-5)' }}>
                {UNIT_IDENTITY.aboutIntroLead}
              </p>
              <p style={{ color: 'var(--color-ink-dark-muted)', lineHeight: 1.75 }}>
                {UNIT_IDENTITY.aboutBody}
              </p>

              <div style={{ marginTop: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn--primary">
                  About the Unit
                </Link>
                <Link to="/leadership" className="btn btn--secondary">
                  Officer Succession (1979–Present)
                </Link>
              </div>
            </div>

            <div className="framed-photo">
              <img
                src="/images/institutional-identity.jpg"
                alt="Capt. Dr. Bibhuti Bhusan Mohapatra and cadets with Air chief marshal amar preet singh"
                loading="lazy"
              />
              <div className="framed-photo__caption">
                Capt. Dr. Bibhuti Bhusan Mohapatra  and cadets with Air Chief Marshal Amar Preet Singh
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR LEGACY (1979–2026) */}
      <section className="section reveal-section" aria-labelledby="legacy-heading">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="eyebrow">Our Legacy · 1979–2026</span>
              <h2 id="legacy-heading" className="heading-section">
                Institutional Milestones
              </h2>
            </div>
            <Link to="/history" className="btn btn--secondary">
              Full Interactive Timeline
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="legacy-rail">
            {legacyHighlights.map((item) => (
              <article key={item.id} className="legacy-stop">
                <div className="legacy-stop__year">{item.year}</div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-lg)', margin: 'var(--space-3) 0 var(--space-2)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', margin: 0 }}>
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR ACTIVITIES */}
      <section className="section section--graphite reveal-section" aria-labelledby="activities-heading">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="eyebrow">Community Outreach &amp; Service</span>
              <h2 id="activities-heading" className="heading-section">
                Major Activities &amp; Community Service
              </h2>
            </div>
            <Link to="/activities" className="btn btn--secondary">
              Explore All Activities
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="activity-mosaic">
            <article className="activity-feature">
              {featuredActivity.image && (
                <img src={featuredActivity.image} alt={featuredActivity.title} loading="lazy" />
              )}
              <div className="activity-feature__overlay">
                <span className="badge badge--verified">{featuredActivity.year} · {featuredActivity.category}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: 'var(--space-3) 0 var(--space-2)' }}>
                  {featuredActivity.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--color-ink-secondary)', fontSize: 'var(--text-sm)' }}>
                  {featuredActivity.description}
                </p>
                <div style={{ marginTop: 'var(--space-4)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)' }}>
                  {featuredActivity.date} · {featuredActivity.location}
                </div>
              </div>
            </article>

            <div className="activity-list-stack">
              {secondaryActivities.map((act) => (
                <article key={act.id} className="activity-row">
                  {act.image ? (
                    <img src={act.image} alt={act.title} loading="lazy" />
                  ) : (
                    <div style={{ width: 112, height: 84, background: 'var(--color-bg-elevated)', borderRadius: 4 }} />
                  )}
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
                      {act.year} · {act.category}
                    </div>
                    <h3 style={{ margin: '0.25rem 0 0.35rem', fontSize: 'var(--text-base)', fontFamily: 'var(--font-heading)' }}>
                      {act.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                      {act.date} · {act.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — TRAINING & CAMPS */}
      <section className="section reveal-section" aria-labelledby="training-heading">
        <div className="container">
          <div className="split-editorial">
            <div>
              <span className="eyebrow">Training &amp; Camp Participation</span>
              <h2 id="training-heading" className="heading-section">
                300-Period Combat &amp; Leadership Curriculum
              </h2>
              <p className="lead" style={{ marginTop: 'var(--space-4)' }}>
                Training follows the SD/SW (Army) Block Syllabus across three years: 210 periods of Common
                Subjects and 90 periods of Specialised Army Subjects—weapon training, map reading, field &amp;
                battle craft—reinforced through CATC, ATC, TSC, RDC, EBSB, Mountaineering, and Army
                Attachment camps.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-6)' }}>
                <div className="tactical-panel" style={{ padding: 'var(--space-4)' }}>
                  <BookOpen size={18} style={{ color: 'var(--color-brass)' }} />
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 700, marginTop: '0.4rem' }}>
                    17 Subjects
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                    11 Common + 6 Specialised Army subjects
                  </div>
                </div>
                <div className="tactical-panel" style={{ padding: 'var(--space-4)' }}>
                  <Compass size={18} style={{ color: 'var(--color-brass)' }} />
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 700, marginTop: '0.4rem' }}>
                    Pan-India Camps
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                    Delhi, Uttarkashi, Dirang, Singapore (YEP), Manali, Ramgarh, Puri
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                <Link to="/training" className="btn btn--primary">
                  Explore Training Syllabus
                </Link>
                <Link to="/camps" className="btn btn--secondary">
                  Browse All Camps
                </Link>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
              {featuredCamps.map((camp) => (
                <div
                  key={camp.id}
                  className="tactical-panel"
                  style={{
                    padding: 'var(--space-4)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 'var(--space-4)',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)' }}>
                      {camp.year} · {camp.level} · {camp.dateRange}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', marginTop: '0.15rem' }}>
                      {camp.name}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                      {camp.location} · {camp.participantCountLabel}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — ACHIEVEMENTS */}
      <section className="section section--paper reveal-section" aria-labelledby="achievements-heading">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="eyebrow">Roll of Honour · 2023–2003</span>
              <h2 id="achievements-heading" className="heading-section">
                Roll of Honour &amp; National Selections
              </h2>
            </div>
            <Link to="/achievements" className="btn btn--primary">
              <Award size={16} aria-hidden="true" />
              All 39 Roll of Honour Citations
            </Link>
          </div>

          <div className="honours-ledger">
            <div className="framed-photo">
              <img
                src="/images/2016/2016_p25_2.jpg"
                alt="Rajdhani College NCC Contingent with the State Republic Day Parade Champion Shield"
                loading="lazy"
              />
              <div className="framed-photo__caption">
                State Level Republic Day Parade Champion Contingent — PMG Square, Bhubaneswar.
              </div>
            </div>

            <div>
              <div
                style={{
                  padding: 'var(--space-5)',
                  background: '#131811',
                  color: '#f7f4ec',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-brass)',
                  marginBottom: 'var(--space-5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-4)',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', textTransform: 'uppercase' }}>
                    Unit Honour Registry
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 700, marginTop: '0.2rem' }}>
                    39 Roll of Honour Citations · 4x State RDC Shields
                  </div>
                </div>
                <NccLogoBadge size={44} />
              </div>

              <div>
                {featuredHonours.map((h) => (
                  <div key={h.slNo} className="honour-item">
                    <div>
                      <strong style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-ink-dark)' }}>
                        {h.rank ? `${h.rank} ` : ''}
                        {h.name}
                      </strong>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-dark-muted)' }}>
                        {h.category}
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 700,
                        color: 'var(--color-olive-deep)',
                        textAlign: 'right',
                      }}
                    >
                      {h.remark}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — YEAR-WISE CHRONICLES (2026–2016) */}
      <section className="section reveal-section" aria-labelledby="archive-heading">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="eyebrow">Unit History</span>
              <h2 id="archive-heading" className="heading-section">
                Year-Wise Chronicles (2026–2016)
              </h2>
              <p className="lead" style={{ marginTop: 'var(--space-3)' }}>
                Explore every session from 2026 to 2016—cadet strengths, major camps, awards, and
                community initiatives.
              </p>
            </div>
            <Link to="/reports" className="btn btn--secondary">
              Explore All 11 Years
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="year-strip">
            {sortedReports.map((rep) => (
              <Link
                key={rep.year}
                to={`/reports?year=${rep.year}`}
                className="year-tile"
                aria-label={`View ${rep.year} chronicle`}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-brass)' }}>
                      {rep.year}
                    </span>
                    <Calendar size={16} style={{ color: 'var(--color-olive-bright)' }} aria-hidden="true" />
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)', margin: 'var(--space-3) 0 0', lineHeight: 1.55 }}>
                    {rep.documentedCadets.total} cadets · {rep.campCount} camps · {rep.activityCount} events
                  </p>
                </div>

                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-brass)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  View Session <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — PHOTO GALLERY */}
      <section className="section section--graphite reveal-section" aria-labelledby="gallery-heading">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="eyebrow">Field &amp; Parade Visuals</span>
              <h2 id="gallery-heading" className="heading-section">
                Photo Gallery
              </h2>
            </div>
            <Link to="/gallery" className="btn btn--primary">
              Explore Full Gallery
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="gallery-preview-grid">
            {previewPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxPhoto(photo)}
                aria-label={`Open ${photo.title}`}
              >
                <img src={photo.src} alt={photo.caption} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
