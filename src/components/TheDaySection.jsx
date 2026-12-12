import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { trackActionClick } from '../lib/invitationService.js';
import ScrollReveal from './ScrollReveal.jsx';

function CardIcon({ type }) {
  if (type === 'calendar') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7.5 3.2 V6.2 M16.5 3.2 V6.2 M3.5 9.2 H20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8.5" cy="13.5" r="1.1" fill="currentColor" />
        <circle cx="12" cy="13.5" r="1.1" fill="currentColor" />
        <circle cx="15.5" cy="13.5" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  if (type === 'clock') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 7.5 V12 L15 13.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="9.5" r="1.4" fill="currentColor" />
      <path
        d="M5.5 16.5 L10 12 L13.2 15 L15.8 12.6 L19 16.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FourPointStar() {
  return (
    <span className="day-star-separator" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="currentColor">
        <path d="M6 0.5 L7.3 4.7 L11.5 6 L7.3 7.3 L6 11.5 L4.7 7.3 L0.5 6 L4.7 4.7 Z" />
      </svg>
    </span>
  );
}

function WatchLiveIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8.5 7.6 L13 10 L8.5 12.4 Z" fill="currentColor" />
    </svg>
  );
}

function CalendarButtonIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6.5 2.8 V5.3 M13.5 2.8 V5.3 M3 8 H17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="10" cy="12.2" r="1.2" fill="currentColor" />
    </svg>
  );
}

function ProviderIcon({ provider }) {
  if (provider === 'google') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6.5 2.5 V5 M13.5 2.5 V5 M3 7.8 H17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="6.5" y="10.5" width="2.2" height="2.2" rx="0.4" fill="currentColor" />
        <rect x="11.3" y="10.5" width="2.2" height="2.2" rx="0.4" fill="currentColor" />
      </svg>
    );
  }

  if (provider === 'apple') {
    return (
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M13.6 10.4 C13.6 8.5 15.1 7.5 15.2 7.4 C14.3 6.1 12.9 5.9 12.4 5.9 C11.2 5.8 10.1 6.6 9.5 6.6 C8.9 6.6 8 5.9 7 5.9 C5.7 5.9 4.5 6.7 3.8 7.9 C2.4 10.3 3.4 13.8 4.8 15.7 C5.5 16.6 6.3 17.6 7.3 17.6 C8.3 17.6 8.7 16.9 9.9 16.9 C11.1 16.9 11.4 17.6 12.5 17.6 C13.6 17.6 14.3 16.7 14.9 15.8 C15.7 14.7 16 13.6 16 13.5 C16 13.4 13.6 12.5 13.6 10.4 Z M11.6 4.4 C12.1 3.8 12.5 2.9 12.4 2 C11.6 2 10.6 2.5 10.1 3.1 C9.6 3.7 9.2 4.6 9.3 5.5 C10.2 5.6 11.1 5.1 11.6 4.4 Z" />
      </svg>
    );
  }

  if (provider === 'outlook') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="2.8" y="4.5" width="14.4" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M3.5 5.5 L10 10.5 L16.5 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" fill="currentColor" />
      <circle cx="7.4" cy="8.5" r="1" fill="#fffdf9" />
      <circle cx="12.6" cy="8.5" r="1" fill="#fffdf9" />
      <path d="M7 12 C8 13.6 12 13.6 13 12" stroke="#fffdf9" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Clean 3-card (or 2-card when Event Moments is hidden) "The Day" section
 * with dynamic Google Photos album link support and 4-provider Calendar dropdown.
 */
export default function TheDaySection({ data }) {
  const { eyebrow, cards, momentsCard, lunchNote, watchLive, calendarEvent, uiLabels } = data;
  const [isOpen, setIsOpen] = useState(false);
  const [appleSaved, setAppleSaved] = useState(false);
  const dropdownRef = useRef(null);

  const visibleCards = useMemo(() => {
    const baseCards = cards.filter((c) => c.id !== 'moments');
    if (momentsCard?.mode === 'hidden') {
      return baseCards;
    }

    const hasValidLink =
      momentsCard?.mode === 'link' && /^https?:\/\/.+/i.test(momentsCard?.googlePhotosUrl || '');

    return [
      ...baseCards,
      {
        id: 'moments',
        icon: 'gallery',
        label: momentsCard?.label || 'Event Moments',
        value: momentsCard?.title || 'Event Moments & Photos',
        subtext: hasValidLink
          ? momentsCard?.linkSubtext || 'Tap to View Album ↗'
          : momentsCard?.comingSoonSubtext || 'Coming Soon',
        href: hasValidLink ? momentsCard.googlePhotosUrl.trim() : null,
      },
    ];
  }, [cards, momentsCard]);

  const calendarUrls = useMemo(() => {
    const { title, description, location, startCompact, endCompact, startIso, endIso } =
      calendarEvent;
    return {
      google: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        title
      )}&dates=${startCompact}/${endCompact}&details=${encodeURIComponent(
        description
      )}&location=${encodeURIComponent(location)}`,
      outlook: `https://outlook.live.com/calendar/0/action/compose?rru=addevent&subject=${encodeURIComponent(
        title
      )}&startdt=${encodeURIComponent(startIso)}&enddt=${encodeURIComponent(
        endIso
      )}&body=${encodeURIComponent(description)}&location=${encodeURIComponent(
        location
      )}&allday=false`,
      yahoo: `https://calendar.yahoo.com/?v=60&title=${encodeURIComponent(
        title
      )}&st=${startCompact}&et=${endCompact}&desc=${encodeURIComponent(
        description
      )}&in_loc=${encodeURIComponent(location)}`,
    };
  }, [calendarEvent]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleAppleCalendar = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Bomma Family Housewarming//EN',
      'BEGIN:VEVENT',
      `UID:bomma-housewarming-${Date.now()}@invitation`,
      `DTSTAMP:${calendarEvent.startCompact}`,
      `DTSTART:${calendarEvent.startCompact}`,
      `DTEND:${calendarEvent.endCompact}`,
      `SUMMARY:${calendarEvent.title}`,
      `DESCRIPTION:${calendarEvent.description}`,
      `LOCATION:${calendarEvent.location}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bomma-family-housewarming.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    trackActionClick('calendarClicks');
    setAppleSaved(true);
    setIsOpen(false);
    window.setTimeout(() => setAppleSaved(false), 2600);
  };

  return (
    <section className="invitation-section the-day-section" aria-labelledby="the-day-heading">
      <ScrollReveal variant="up">
        <h2 id="the-day-heading" className="the-day-eyebrow">
          {eyebrow}
        </h2>
      </ScrollReveal>

      <div className={`the-day-row ${visibleCards.length === 2 ? 'the-day-row-two' : ''}`}>
        {visibleCards.map((card, index) => {
          const cardBody = (
            <>
              <div className="the-day-icon">
                <CardIcon type={card.icon} />
              </div>
              <span className="the-day-label">{card.label}</span>
              <h3 className="the-day-value">{card.value}</h3>
              <p className={`the-day-subtext ${card.href ? 'the-day-subtext-link' : ''}`}>
                {card.subtext}
              </p>
            </>
          );

          return (
            <Fragment key={card.id}>
              {index > 0 && <FourPointStar />}
              <ScrollReveal variant="scale" delay={index * 120} className="the-day-card-reveal">
                {card.href ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="the-day-card the-day-card-link"
                    onClick={() => trackActionClick('momentsClicks')}
                  >
                    {cardBody}
                  </a>
                ) : (
                  <article className="the-day-card">{cardBody}</article>
                )}
              </ScrollReveal>
            </Fragment>
          );
        })}
      </div>

      <ScrollReveal variant="up" delay={240}>
        <p className="the-day-lunch">{lunchNote}</p>
      </ScrollReveal>

      {watchLive?.mode !== 'hidden' && (
        <div className="watch-live-wrap">
          {watchLive?.mode === 'enabled' && /^https?:\/\/.+/i.test(watchLive?.youtubeUrl || '') ? (
            <a
              href={watchLive.youtubeUrl.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="calendar-pill-btn watch-live-pill-btn btn-shimmer"
              onClick={() => trackActionClick('watchLiveClicks')}
            >
              <span className="watch-live-dot" aria-hidden="true" />
              <WatchLiveIcon />
              <span>{uiLabels?.watchLive || watchLive?.label || 'Watch Live'}</span>
            </a>
          ) : (
            <button
              type="button"
              className="calendar-pill-btn watch-live-pill-btn watch-live-pill-disabled"
              disabled
              aria-disabled="true"
              title="Live stream link will activate during the ceremony"
            >
              <WatchLiveIcon />
              <span>{uiLabels?.watchLive || watchLive?.label || 'Watch Live'}</span>
            </button>
          )}
        </div>
      )}

      <div ref={dropdownRef} className="calendar-dropdown-wrap">
        <button
          type="button"
          className={`calendar-pill-btn btn-shimmer ${isOpen ? 'calendar-pill-btn-active' : ''}`}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <CalendarButtonIcon />
          <span>
            {appleSaved
              ? uiLabels?.appleSaved || 'Apple Invite Downloaded'
              : uiLabels?.addToCalendar || 'Add to Calendar'}
          </span>
        </button>

        {isOpen && (
          <div className="calendar-dropdown-menu" role="menu" aria-label="Choose calendar provider">
            <a
              role="menuitem"
              href={calendarUrls.google}
              target="_blank"
              rel="noopener noreferrer"
              className="calendar-dropdown-item"
              onClick={() => {
                trackActionClick('calendarClicks');
                setIsOpen(false);
              }}
            >
              <span className="calendar-provider-icon">
                <ProviderIcon provider="google" />
              </span>
              <span>Google Calendar</span>
            </a>

            <button
              type="button"
              role="menuitem"
              className="calendar-dropdown-item"
              onClick={handleAppleCalendar}
            >
              <span className="calendar-provider-icon">
                <ProviderIcon provider="apple" />
              </span>
              <span>Apple Calendar</span>
            </button>

            <a
              role="menuitem"
              href={calendarUrls.outlook}
              target="_blank"
              rel="noopener noreferrer"
              className="calendar-dropdown-item"
              onClick={() => {
                trackActionClick('calendarClicks');
                setIsOpen(false);
              }}
            >
              <span className="calendar-provider-icon">
                <ProviderIcon provider="outlook" />
              </span>
              <span>Outlook Calendar</span>
            </a>

            <a
              role="menuitem"
              href={calendarUrls.yahoo}
              target="_blank"
              rel="noopener noreferrer"
              className="calendar-dropdown-item"
              onClick={() => {
                trackActionClick('calendarClicks');
                setIsOpen(false);
              }}
            >
              <span className="calendar-provider-icon">
                <ProviderIcon provider="yahoo" />
              </span>
              <span>Yahoo Calendar</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
