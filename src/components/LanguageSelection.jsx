import { useState } from 'react';

/**
 * Step 2 Language Selection card shown right after the Opening Greeting.
 * Defaults visually to English while allowing 1-tap switching to full Telugu.
 */
export default function LanguageSelection({ defaultLang = 'en', onSelectLanguage }) {
  const [selected, setSelected] = useState(null);

  const handleChoose = (lang) => {
    if (selected) return;
    setSelected(lang);
    window.setTimeout(() => {
      onSelectLanguage(lang);
    }, 320);
  };

  return (
    <section
      className={`language-screen ${selected ? 'language-screen-exit' : ''}`}
      aria-label="Choose Invitation Language"
    >
      <div className="language-card">
        <div className="language-crest" aria-hidden="true">
          ✦
        </div>

        <span className="language-eyebrow">Select Language · భాషను ఎంచుకోండి</span>
        <h1 className="language-title">Choose Your Language</h1>
        <p className="language-subtitle">
          Read the Bomma Family Housewarming invitation in your preferred language
        </p>

        <div className="language-options-grid">
          <button
            type="button"
            className={`language-option-btn ${
              defaultLang === 'en' ? 'language-option-default' : ''
            } ${selected === 'en' ? 'language-option-picked' : ''}`}
            onClick={() => handleChoose('en')}
          >
            {defaultLang === 'en' && <span className="language-default-badge">Default</span>}
            <span className="language-option-name">English</span>
            <span className="language-option-desc">English Invitation</span>
            <span className="language-option-cta">Continue →</span>
          </button>

          <button
            type="button"
            className={`language-option-btn ${
              defaultLang === 'te' ? 'language-option-default' : ''
            } ${selected === 'te' ? 'language-option-picked' : ''}`}
            onClick={() => handleChoose('te')}
          >
            {defaultLang === 'te' && <span className="language-default-badge">Default</span>}
            <span className="language-option-name language-option-telugu">తెలుగు</span>
            <span className="language-option-desc">తెలుగు ఆహ్వానం</span>
            <span className="language-option-cta">ప్రవేశించండి →</span>
          </button>
        </div>
      </div>
    </section>
  );
}
