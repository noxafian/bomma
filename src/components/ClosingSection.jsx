import SacredOmSwastik from './SacredOmSwastik.jsx';
import ScrollReveal from './ScrollReveal.jsx';

function LeafSprigAccent({ flip = false }) {
  return (
    <svg
      className={`closing-leaf-sprig ${flip ? 'closing-leaf-sprig-flip' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 19 C9 14 14 9 19 5" stroke="#6f9079" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10 14 C7.5 11.5 7.5 8.5 10.5 7.5 C12 10 12 12 10 14 Z" fill="#89aa91" opacity="0.85" />
      <path d="M13 11 C15.5 13 18.5 12.5 19 9.5 C16.5 8.5 14.5 9.2 13 11 Z" fill="#6f9079" opacity="0.85" />
      <path d="M14.5 9.5 C14 6.8 15.8 4.8 18.5 5.2 C18 7.6 16.6 9 14.5 9.5 Z" fill="#a2bea6" opacity="0.9" />
    </svg>
  );
}

/**
 * Closing blessings & gratitude footer with gentle scroll reveal & ambient halo pulse.
 */
export default function ClosingSection({ data }) {
  const { eyebrow, heading, message, dateLabel } = data;

  return (
    <footer className="invitation-section closing-section" aria-label="Closing blessings">
      <div className="closing-halo" aria-hidden="true" />

      <ScrollReveal variant="up" delay={0}>
        <SacredOmSwastik />
        <span className="closing-eyebrow">{eyebrow}</span>
        <h2 className="closing-heading">{heading}</h2>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={140}>
        <SacredOmSwastik compact />
        <p className="closing-message">{message}</p>
        <p className="closing-date-label">{dateLabel}</p>
      </ScrollReveal>

      <ScrollReveal variant="soft" delay={240} className="closing-bottom-reveal">
        <div className="closing-bottom-ornament" aria-hidden="true">
          <LeafSprigAccent />
          <span className="closing-bottom-line closing-bottom-line-left" />
          <SacredOmSwastik compact />
          <span className="closing-bottom-line closing-bottom-line-right" />
          <LeafSprigAccent flip />
        </div>
      </ScrollReveal>
    </footer>
  );
}
