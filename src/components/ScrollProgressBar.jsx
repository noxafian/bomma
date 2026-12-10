import { createPortal } from 'react-dom';

/**
 * Top viewport golden scroll-progress thread driven smoothly by --scroll-progress.
 */
export default function ScrollProgressBar() {
  return createPortal(
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-fill" />
    </div>,
    document.body
  );
}
