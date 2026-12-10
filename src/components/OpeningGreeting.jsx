import { useEffect, useState } from 'react';
import GaneshaEmblem from './GaneshaEmblem.jsx';

/**
 * Full-screen opening greeting that reveals each auspicious element sequentially
 * at 0.5s intervals and then transitions automatically to the main invitation card.
 */
export default function OpeningGreeting({ data, onEnter }) {
  const { mantra, eyebrow, title, hostName, dateText, timeSubtext } = data;
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeStartMs = reducedMotion ? 1800 : 3850;
    const enterMs = reducedMotion ? 2100 : 4300;

    const fadeTimer = window.setTimeout(() => {
      setIsLeaving(true);
    }, fadeStartMs);

    const enterTimer = window.setTimeout(() => {
      onEnter();
    }, enterMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(enterTimer);
    };
  }, [onEnter]);

  return (
    <section
      className={`opening-greeting-screen ${isLeaving ? 'opening-greeting-exit' : ''}`}
      aria-label="Opening Housewarming Greeting"
    >
      <div className="opening-greeting-content">
        <div className="greet-step greet-step-1">
          <GaneshaEmblem mantra={mantra} />
        </div>

        <p className="greet-step greet-step-2 opening-eyebrow">{eyebrow}</p>
        <h1 className="greet-step greet-step-3 opening-title">{title}</h1>
        <p className="greet-step greet-step-4 opening-host">{hostName}</p>
        <div className="greet-step greet-step-5 opening-short-divider" aria-hidden="true" />

        <div className="greet-step greet-step-6 opening-date-block">
          <p className="opening-date">{dateText}</p>
          <p className="opening-time-sub">{timeSubtext}</p>
        </div>
      </div>
    </section>
  );
}
