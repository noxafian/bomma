import { createPortal } from 'react-dom';

/**
 * Floating top-right EN | తెలుగు switcher pill shown on the main invitation card
 * so guests can switch languages anytime.
 */
export default function FloatingLanguageToggle({ language, onChange }) {
  return createPortal(
    <div className="floating-lang-bar" role="group" aria-label="Switch invitation language">
      <button
        type="button"
        className={`floating-lang-btn ${language === 'en' ? 'floating-lang-btn-active' : ''}`}
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        className={`floating-lang-btn ${language === 'te' ? 'floating-lang-btn-active' : ''}`}
        onClick={() => onChange('te')}
        aria-pressed={language === 'te'}
      >
        తెలుగు
      </button>
    </div>,
    document.body
  );
}
