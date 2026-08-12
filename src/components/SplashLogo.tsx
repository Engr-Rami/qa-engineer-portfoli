export function SplashLogo() {
  return (
    <div className="splash-logo relative h-[120px] w-[120px] md:h-[136px] md:w-[136px]">
      <div className="splash-logo-halo pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" />

      <svg
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="splash-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="splash-ra-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0f9ff" />
            <stop offset="45%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <radialGradient id="splash-core-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#020617" stopOpacity="1" />
          </radialGradient>
          <filter id="splash-glow-filter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <path id="splash-top-arc" d="M 28 100 A 72 72 0 0 1 172 100" />
          <path id="splash-bottom-arc" d="M 36 142 A 64 64 0 0 0 164 142" />
        </defs>

        <circle
          cx="100"
          cy="100"
          r="94"
          fill="none"
          stroke="url(#splash-ring-gradient)"
          strokeWidth="1"
          opacity="0.25"
          className="splash-ring-outer"
        />
        <g className="splash-ring-spin" style={{ transformOrigin: "100px 100px" }}>
          <circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke="url(#splash-ring-gradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="12 8"
            filter="url(#splash-glow-filter)"
          />
        </g>
        <g className="splash-ring-spin-reverse" style={{ transformOrigin: "100px 100px" }}>
          <circle
            cx="100"
            cy="100"
            r="74"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1"
            strokeDasharray="2 10"
            opacity="0.5"
          />
        </g>
        <circle cx="100" cy="100" r="68" fill="url(#splash-core-gradient)" />
        <circle
          cx="100"
          cy="100"
          r="68"
          fill="none"
          stroke="url(#splash-ring-gradient)"
          strokeWidth="1.5"
          opacity="0.6"
        />

        <text
          fontFamily="var(--font-poppins), system-ui, sans-serif"
          fontWeight="600"
          fontSize="9.5"
          fill="#67e8f9"
          letterSpacing="2.5"
          opacity="0.9"
        >
          <textPath href="#splash-top-arc" startOffset="50%" textAnchor="middle">
            QUALITY ASSURANCE
          </textPath>
        </text>
        <text
          fontFamily="var(--font-poppins), system-ui, sans-serif"
          fontWeight="600"
          fontSize="8.5"
          fill="#c4b5fd"
          letterSpacing="2.5"
          opacity="0.85"
        >
          <textPath href="#splash-bottom-arc" startOffset="50%" textAnchor="middle">
            EST. CAIRO
          </textPath>
        </text>

        <text
          x="100"
          y="114"
          fontFamily="var(--font-poppins), Georgia, serif"
          fontWeight="800"
          fontSize="44"
          fill="url(#splash-ra-gradient)"
          textAnchor="middle"
          filter="url(#splash-glow-filter)"
        >
          RA
        </text>

        <circle cx="100" cy="28" r="2.5" fill="#22d3ee" className="splash-logo-dot" />
        <circle cx="172" cy="100" r="2" fill="#a78bfa" opacity="0.8" />
        <circle cx="28" cy="100" r="2" fill="#38bdf8" opacity="0.8" />
      </svg>
    </div>
  );
}
