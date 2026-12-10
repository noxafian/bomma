import GoldParticlesCanvas from './GoldParticlesCanvas.jsx';

/**
 * Full-bleed atmospheric backdrop combining warm skin tones, luminous ivory light,
 * metallic gold threads, architectural halo arches, and animated bokeh stardust.
 */
export default function BackgroundScene({ pointerRef }) {
  return (
    <div className="bg-scene" aria-hidden="true">
      {/* Flowing skin-tone, ivory, and champagne gold gradient orbs */}
      <div className="mesh-orb orb-ivory-glow" />
      <div className="mesh-orb orb-skin-silk" />
      <div className="mesh-orb orb-gold-aura" />
      <div className="mesh-orb orb-blush-base" />

      {/* Cursor-responsive soft golden spotlight */}
      <div className="interactive-spotlight" />

      {/* Contemporary silk drapes & fine metallic gold architectural curves */}
      <svg className="silk-architecture" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="skinDrapeTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f6e0d0" stopOpacity="0.58" />
            <stop offset="52%" stopColor="#ecc7b0" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#fffdf9" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id="skinDrapeBottom" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ecc7b0" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#f6e0d0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fffdf9" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="goldSilkThread" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#c99d44" stopOpacity="0" />
            <stop offset="30%" stopColor="#e6c67c" stopOpacity="0.46" />
            <stop offset="70%" stopColor="#c99d44" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#c99d44" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="goldHaloRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbf0d3" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#c99d44" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#e6c67c" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Soft flowing skin-tone silk waves */}
        <path
          d="M-80,195 C270,65 560,335 940,175 C1200,65 1355,145 1520,235 L1520,0 L-80,0 Z"
          fill="url(#skinDrapeTop)"
        />
        <path
          d="M-80,750 C310,625 640,860 1030,695 C1260,598 1400,675 1520,735 L1520,900 L-80,900 Z"
          fill="url(#skinDrapeBottom)"
        />

        {/* Delicate metallic gold ribbons */}
        <path
          d="M-60,220 C310,95 620,350 995,188 C1235,84 1385,160 1520,225"
          fill="none"
          stroke="url(#goldSilkThread)"
          strokeWidth="1.25"
        />
        <path
          d="M-60,722 C335,608 655,832 1048,672 C1268,582 1398,650 1520,708"
          fill="none"
          stroke="url(#goldSilkThread)"
          strokeWidth="1.15"
        />

        {/* Centered subtle concentric architectural rings with scroll rotation */}
        <g className="halo-parallax">
          <circle
            className="halo-ring"
            cx="720"
            cy="450"
            r="330"
            fill="none"
            stroke="url(#goldHaloRing)"
            strokeWidth="1"
          />
          <circle
            className="halo-ring halo-ring-delayed"
            cx="720"
            cy="450"
            r="410"
            fill="none"
            stroke="url(#goldHaloRing)"
            strokeWidth="0.75"
            strokeDasharray="4 10"
          />
        </g>
      </svg>

      {/* Canvas floating gold bokeh & stardust */}
      <GoldParticlesCanvas pointerRef={pointerRef} />

      {/* Tactile fine linen grain */}
      <div className="stationery-grain" />
    </div>
  );
}
