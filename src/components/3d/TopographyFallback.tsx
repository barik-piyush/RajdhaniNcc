export function TopographyFallback() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 80% 60% at 72% 35%, rgba(73, 92, 60, 0.28), transparent 65%), radial-gradient(circle at 25% 75%, rgba(209, 173, 86, 0.14), transparent 55%), linear-gradient(160deg, #070908 0%, #111612 55%, #070908 100%)',
      }}
    >
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', opacity: 0.42 }}
      >
        <g fill="none" stroke="#6f8a5c" strokeWidth="1.1">
          <path d="M-40 520 Q 260 410, 560 470 T 1240 390" />
          <path d="M-40 560 Q 280 450, 590 510 T 1240 430" />
          <path d="M-40 600 Q 300 490, 620 550 T 1240 470" />
          <path d="M-40 480 Q 240 370, 530 430 T 1240 350" strokeOpacity="0.65" />
          <path d="M-40 440 Q 220 330, 500 390 T 1240 310" strokeOpacity="0.45" />
        </g>
        <g fill="none" stroke="#d1ad56" strokeWidth="1.1" strokeOpacity="0.48">
          <circle cx="880" cy="275" r="145" strokeDasharray="6 8" />
          <circle cx="880" cy="275" r="205" strokeOpacity="0.25" />
          <circle cx="880" cy="275" r="265" strokeDasharray="2 10" strokeOpacity="0.2" />
          <line x1="880" y1="80" x2="880" y2="470" strokeOpacity="0.2" />
          <line x1="685" y1="275" x2="1075" y2="275" strokeOpacity="0.2" />
        </g>
      </svg>
    </div>
  );
}
