import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { startRosePetals, stopRosePetals } from '../lib/petals.js';

/**
 * Renders the 3D Rose Petal shower overlay via React portal so fixed viewport
 * positioning stays crisp without being clipped by card transform animations.
 */
export default function RosePetalsShower() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    startRosePetals(el);
    return () => {
      stopRosePetals(true);
    };
  }, []);

  return createPortal(<div ref={containerRef} id="petal-container" aria-hidden="true" />, document.body);
}
