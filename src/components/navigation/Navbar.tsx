import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { CollegeLogoBadge, NccLogoBadge } from '../common/UnitLogos';

interface NavbarProps {
  onOpenSearch: () => void;
}

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Unit' },
  { to: '/history', label: 'Legacy' },
  { to: '/leadership', label: 'Officers' },
  { to: '/alumni', label: 'Alumni' },
  { to: '/training', label: 'Training' },
];

const ACTIVITIES_RECORDS_LINKS = [
  { to: '/cadets', label: 'Cadets & Search' },
  { to: '/camps', label: 'Camps' },
  { to: '/activities', label: 'Activities & Outreach' },
  { to: '/achievements', label: 'Roll of Honour' },
  { to: '/gallery', label: 'Photo Gallery' },
  { to: '/reports', label: 'Year-Wise Chronicles' },
];

const ALL_LINKS = [
  ...PRIMARY_LINKS,
  ...ACTIVITIES_RECORDS_LINKS,
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (dropdownOpen) {
          setDropdownOpen(false);
          dropdownTriggerRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen, mobileOpen]);

  const isDropdownActive = ACTIVITIES_RECORDS_LINKS.some((l) => location.pathname === l.to);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          {/* Left Corner: NCC Logo */}
          <Link to="/" className="brand-mark" aria-label="NCC (Army) 1/3 COY Rajdhani College Home">
            <NccLogoBadge size={40} />
            <span className="brand-mark__text">
              <span className="brand-mark__title">NCC (Army) 1/3 COY · Rajdhani College</span>
              <span className="brand-mark__sub">6th Odisha Battalion NCC, Puri</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            {PRIMARY_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}

            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                ref={dropdownTriggerRef}
                type="button"
                className="nav-dropdown__trigger"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((v) => !v)}
                style={isDropdownActive ? { color: 'var(--color-brass)' } : undefined}
              >
                Activities & Records
                <ChevronDown size={14} aria-hidden="true" />
              </button>

              {dropdownOpen && (
                <div className="nav-dropdown__menu" role="menu" aria-label="Activities and Records submenu">
                  {ACTIVITIES_RECORDS_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `nav-dropdown__item ${isActive ? 'nav-dropdown__item--active' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              Contact
            </NavLink>
          </nav>

          {/* Right Corner: Search + Rajdhani College Logo */}
          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search cadet, camp, or activity"
            >
              <Search size={15} aria-hidden="true" />
              <span className="icon-btn__label">Search</span>
            </button>

            <button
              ref={mobileToggleRef}
              type="button"
              className="icon-btn mobile-menu-toggle"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <Link to="/about" aria-label="Rajdhani College Unit Profile" style={{ display: 'inline-flex', flexShrink: 0 }}>
              <CollegeLogoBadge size={40} />
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {ALL_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}
