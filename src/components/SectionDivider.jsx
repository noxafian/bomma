import { useEffect, useRef, useState } from 'react';

/**
 * Animated horizontal champagne-gold hairline divider with centered diamond ornament
 * that draws outward smoothly when scrolled into view.
 */
export default function SectionDivider({ spacing = 'md' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (visible) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`gold-divider gold-divider-${spacing} ${visible ? 'gold-divider-visible' : ''}`}
      aria-hidden="true"
    >
      <span className="gold-divider-line gold-divider-line-left" />
      <span className="gold-divider-diamond" />
      <span className="gold-divider-line gold-divider-line-right" />
    </div>
  );
}
