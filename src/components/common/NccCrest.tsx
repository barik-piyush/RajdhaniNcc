interface NccCrestProps {
  size?: number;
  className?: string;
}

export function NccCrest({ size = 44, className }: NccCrestProps) {
  const height = Math.round(size * 1.15);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 120 138"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="National Cadet Corps Tricolor Crest — Ekta Aur Anushasan"
      className={className}
    >
      {/* Shield Base Clip */}
      <defs>
        <clipPath id="nccShieldClip">
          <path d="M12 10 Q36 22 60 6 Q84 22 108 10 L108 66 C108 92 84 107 60 114 C36 107 12 92 12 66 Z" />
        </clipPath>
      </defs>

      {/* Outer Gold Trim */}
      <path
        d="M10 8 Q36 21 60 4 Q84 21 110 8 L110 66 C110 94 85 109 60 117 C35 109 10 94 10 66 Z"
        fill="#d1ad56"
      />

      {/* Tri-Service Vertical Stripes: Army Red, Navy Blue, Air Force Sky Blue */}
      <g clipPath="url(#nccShieldClip)">
        <rect x="10" y="4" width="33.34" height="114" fill="#d62828" />
        <rect x="43.34" y="4" width="33.34" height="114" fill="#1d3578" />
        <rect x="76.68" y="4" width="33.34" height="114" fill="#0096c7" />
      </g>

      {/* Golden Lotus Wreath Ring */}
      <g stroke="#f4c430" strokeWidth="2.4" fill="none" strokeLinecap="round">
        <path d="M35 83 C23 70 23 46 37 33" />
        <path d="M85 83 C97 70 97 46 83 33" />
        {/* Stylized Wreath Petals */}
        <path d="M33 78 L27 72 M30 68 L24 62 M29 58 L24 51 M31 48 L27 40 M36 39 L34 31" />
        <path d="M87 78 L93 72 M90 68 L96 62 M91 58 L96 51 M89 48 L93 40 M84 39 L86 31" />
        <path d="M44 90 L60 97 L76 90" />
      </g>

      {/* Top Dots */}
      <circle cx="53" cy="27" r="2.2" fill="#f4c430" />
      <circle cx="60" cy="25" r="2.5" fill="#f4c430" />
      <circle cx="67" cy="27" r="2.2" fill="#f4c430" />

      {/* NCC Letters */}
      <text
        x="60"
        y="67"
        textAnchor="middle"
        fill="#f4c430"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1.5"
      >
        NCC
      </text>

      {/* Motto Scroll Ribbon */}
      <path
        d="M14 112 Q60 124 106 112 L109 125 Q60 137 11 125 Z"
        fill="#f4f1e8"
        stroke="#111411"
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="126"
        textAnchor="middle"
        fill="#111411"
        fontFamily="sans-serif"
        fontWeight="700"
        fontSize="8.8"
      >
        एकता और अनुशासन
      </text>
    </svg>
  );
}
