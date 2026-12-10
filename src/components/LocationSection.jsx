import { useState } from 'react';
import { trackActionClick } from '../lib/invitationService.js';
import ScrollReveal from './ScrollReveal.jsx';

function PinIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.5 C6.9 2.5 4.5 4.9 4.5 8 C4.5 12.2 10 17.5 10 17.5 C10 17.5 15.5 12.2 15.5 8 C15.5 4.9 13.1 2.5 10 2.5 Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function CopyIcon({ copied }) {
  if (copied) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M4.5 10.5 L8.2 14.2 L15.5 6.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="7" y="7" width="9" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M5 13 H4.5 C3.7 13 3 12.3 3 11.5 V4.5 C3 3.7 3.7 3 4.5 3 H11.5 C12.3 3 13 3.7 13 4.5 V5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M17 3 L9.2 17 L7.6 11.4 L2 9.8 L17 3 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Location section with embedded Google Map frame, copyable address card,
 * and Get Directions button tracking navigation clicks.
 */
export default function LocationSection({ data }) {
  const {
    eyebrow,
    title,
    subtitle,
    addressLabel,
    addressLines,
    copyText,
    mapEmbedUrl,
    mapQuery,
    directionsUrl,
    directionsLabel,
    note,
  } = data;
  const [copied, setCopied] = useState(false);

  const fullAddress = copyText || addressLines.join(', ');
  const embedUrl =
    mapEmbedUrl ||
    `https://maps.google.com/maps?q=${encodeURIComponent(
      mapQuery
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="invitation-section location-section" aria-labelledby="location-heading">
      <ScrollReveal variant="up">
        <div className="location-header">
          <span className="location-eyebrow">{eyebrow}</span>
          <h2 id="location-heading" className="location-title">
            {title}
          </h2>
          <p className="location-subtitle">{subtitle}</p>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="scale" delay={100} className="location-map-reveal">
        <div className="location-map-shell">
          <div className="location-map-viewport">
            <iframe
              title="Housewarming Ceremony Location Map"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="location-map-lip" aria-hidden="true" />
        </div>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={180} className="location-address-reveal">
        <div className="location-address-card">
          <div className="location-address-body">
            <div className="location-address-label">
              <PinIcon />
              <span>{addressLabel || 'Address'}</span>
            </div>
            <address className="location-address-lines">
              {addressLines.map((line, index) => (
                <span key={index}>
                  {line}
                  {index < addressLines.length - 1 && <br />}
                </span>
              ))}
            </address>
          </div>

          <button
            type="button"
            className={`copy-address-btn ${copied ? 'copy-address-btn-copied' : ''}`}
            onClick={handleCopyAddress}
            aria-label={copied ? 'Address copied' : 'Copy address'}
            title={copied ? 'Copied!' : 'Copy address'}
          >
            <CopyIcon copied={copied} />
          </button>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={240}>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="directions-pill-btn btn-shimmer"
          onClick={() => trackActionClick('directionsClicks')}
        >
          <DirectionsIcon />
          <span>{directionsLabel || 'Get Directions'}</span>
        </a>

        {note && <p className="location-footnote">{note}</p>}
      </ScrollReveal>
    </section>
  );
}
