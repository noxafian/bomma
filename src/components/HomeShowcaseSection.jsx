import { useEffect, useRef, useState } from 'react';

function MinimalHouseIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M6 17 L18 7.5 L30 17"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5 V27.5 H26.5 V14.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 27.5 V21 C15.2 19.4 20.8 19.4 20.8 21 V27.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

/**
 * "Our New Home" photo showcase section with a Scroll Archway Mask Reveal
 * that smoothly expands from a golden doorway arch into the full frame.
 */
export default function HomeShowcaseSection({ data }) {
  const { eyebrow, badge, caption, placeholderTitle, placeholderHint, src } = data;
  const frameRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return undefined;
    }

    let revealTimer = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          revealTimer = window.setTimeout(() => {
            setIsRevealed(true);
          }, 180);
          observer.disconnect();
        }
      },
      {
        threshold: 0.28,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (revealTimer) {
        window.clearTimeout(revealTimer);
      }
    };
  }, []);

  return (
    <section className="invitation-section home-showcase-section" aria-labelledby="new-home-heading">
      <h2 id="new-home-heading" className="section-eyebrow-heading">
        {eyebrow}
      </h2>

      <div
        ref={frameRef}
        className={`home-photo-frame ${isPortrait ? 'home-photo-frame-portrait' : ''} ${
          isRevealed ? 'home-photo-revealed' : ''
        }`}
      >
        <div className="home-photo-mask">
          {src ? (
            <img
              src={src}
              alt={badge}
              className="home-photo-img"
              loading="lazy"
              decoding="async"
              onLoad={(e) => {
                const { naturalWidth, naturalHeight } = e.currentTarget;
                setIsPortrait(naturalHeight > naturalWidth);
              }}
            />
          ) : (
            <div className="empty-media-slot empty-media-slot-landscape">
              <div className="empty-media-icon">
                <MinimalHouseIcon />
              </div>
              <p className="empty-media-title">{placeholderTitle}</p>
              <p className="empty-media-hint">{placeholderHint}</p>
            </div>
          )}
        </div>

        <div className="home-arch-sheen" aria-hidden="true" />
        <div className="home-photo-badge">{badge}</div>
      </div>

      <p className="home-photo-caption">{caption}</p>
    </section>
  );
}
