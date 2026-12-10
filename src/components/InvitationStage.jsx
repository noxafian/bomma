import { BottomRightLeaves, TopLeftLeaves } from './BotanicalLeaves.jsx';

function CornerBracket({ className }) {
  return (
    <svg className={`corner-ornament ${className}`} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M4 54 L4 15 Q4 4 15 4 L54 4" stroke="currentColor" strokeWidth="1.25" />
      <path d="M11 42 L11 19 Q11 11 19 11 L42 11" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
      <path d="M11 11 L18 11 L11 18 Z" fill="currentColor" fillOpacity="0.22" />
      <circle cx="19.5" cy="19.5" r="1.4" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Centered modern glassmorphic invitation canvas with metallic gold hairline border,
 * diagonal watercolor sage & gold corner leaves, specular pointer sheen,
 * and clean geometric crest accents ready for invitation details.
 */
export default function InvitationStage({ children }) {
  return (
    <main className="stage-wrapper">
      <section className="invitation-card-shell" aria-label="Housewarming invitation stage">
        <div className="invitation-card-glass">
          <div className="card-specular-sheen" aria-hidden="true" />

          <div className="invitation-inner-frame">
            {/* Top modern arch & starlight crest */}
            <div className="stage-top-crest" aria-hidden="true">
              <svg viewBox="0 0 240 44" fill="none">
                <defs>
                  <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#c99d44" stopOpacity="0" />
                    <stop offset="50%" stopColor="#d8b262" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#c99d44" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M10 34 C68 12, 172 12, 230 34" stroke="url(#crestGold)" strokeWidth="1.1" />
                <path
                  className="crest-star"
                  d="M120 8 L122.4 14.6 L129 17 L122.4 19.4 L120 26 L117.6 19.4 L111 17 L117.6 14.6 Z"
                  fill="#d5ae5c"
                  fillOpacity="0.78"
                />
                <circle cx="95" cy="20" r="1.4" fill="#c99d44" fillOpacity="0.55" />
                <circle cx="145" cy="20" r="1.4" fill="#c99d44" fillOpacity="0.55" />
              </svg>
            </div>

            {/* Clean opposite corner gold brackets matching diagonal leaf placement */}
            <CornerBracket className="corner-tr" />
            <CornerBracket className="corner-bl" />

            {/* Container where upcoming invitation content sections will render */}
            <div id="invitation-content" className="invitation-content">
              {children}
            </div>

            {/* Bottom minimal symmetry flourish */}
            <div className="stage-bottom-accent" aria-hidden="true">
              <svg viewBox="0 0 180 20" fill="none">
                <defs>
                  <linearGradient id="bottomGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#c99d44" stopOpacity="0" />
                    <stop offset="50%" stopColor="#c99d44" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#c99d44" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="8" y1="10" x2="172" y2="10" stroke="url(#bottomGoldLine)" strokeWidth="1.15" />
                <rect
                  x="86.5"
                  y="6.5"
                  width="7"
                  height="7"
                  transform="rotate(45 90 10)"
                  fill="#f6e0d0"
                  stroke="#c99d44"
                  strokeWidth="1.05"
                />
              </svg>
            </div>
          </div>

          {/* Diagonal watercolor sage, eucalyptus, and champagne-gold corner leaves */}
          <TopLeftLeaves />
          <BottomRightLeaves />
        </div>
      </section>
    </main>
  );
}
