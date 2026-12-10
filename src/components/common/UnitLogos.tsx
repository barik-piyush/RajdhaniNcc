interface LogoProps {
  size?: number;
}

export function NccLogoBadge({ size = 42 }: LogoProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#ffffff',
        padding: '4px',
        border: '1.5px solid var(--color-brass)',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.45)',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <img
        src="/images/ncc-logo.jpg"
        alt="National Cadet Corps — Ekta Aur Anushasan"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </span>
  );
}

export function CollegeLogoBadge({ size = 42 }: LogoProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#ffffff',
        padding: '4px',
        border: '1.5px solid var(--color-brass)',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.45)',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <img
        src="/images/college-logo.jpg"
        alt="Rajdhani College, Bhubaneswar Emblem"
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </span>
  );
}
