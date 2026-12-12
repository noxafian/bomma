import { useRef, useState } from 'react';
import { hasSentBlessingLocally, trackBlessingClick } from '../lib/invitationService.js';
import SacredOmSwastik from './SacredOmSwastik.jsx';
import ScrollReveal from './ScrollReveal.jsx';

function PlayTriangleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8.5 6.5 L18 12 L8.5 17.5 Z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 16.5 C10 16.5 3.5 12.4 3.5 7.7 C3.5 5.6 5.1 4 7.1 4 C8.4 4 9.5 4.7 10 5.7 C10.5 4.7 11.6 4 12.9 4 C14.9 4 16.5 5.6 16.5 7.7 C16.5 12.4 10 16.5 10 16.5 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function isImageUrl(url) {
  return /\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(url || '');
}

/**
 * Blessing message & portrait Family Video showcase section.
 * Tracks per-device "Send Blessings" clicks in Firestore.
 */
export default function FamilyBlessingVideoSection({ data }) {
  const {
    quote,
    subMessage,
    videoBadge,
    videoLabel,
    videoOverlayTitle,
    videoOverlaySub,
    placeholderTitle,
    placeholderHint,
    videoSrc,
    posterSrc,
    readySoonLabel,
    sendBlessingsLabel,
    blessingsSentLabel,
    playLabel,
    pauseLabel,
    soundOnLabel,
    unmuteLabel,
  } = data;

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [blessed, setBlessed] = useState(() => hasSentBlessingLocally());

  const youtubeEmbed = getYouTubeEmbedUrl(videoSrc);
  const isImageFallback = isImageUrl(videoSrc);
  const isDirectVideo = Boolean(videoSrc && !youtubeEmbed && !isImageFallback);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      videoRef.current.pause();
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleSendBlessings = async () => {
    if (blessed) return;
    setBlessed(true);
    await trackBlessingClick();
  };

  return (
    <section className="invitation-section family-blessing-section" aria-label="Family blessings and video">
      <ScrollReveal variant="up" delay={0}>
        <SacredOmSwastik />
        <h2 className="family-blessing-quote">{quote}</h2>
        <p className="family-blessing-sub">{subMessage}</p>
      </ScrollReveal>

      <ScrollReveal variant="scale" delay={140} className="family-video-reveal-wrap">
        <div className={`family-video-frame ${isDirectVideo && isPlaying ? 'is-playing' : ''}`}>
          <div className="family-video-topbar">
            <span className="video-top-pill video-top-pill-light">{videoBadge}</span>
            {!isImageFallback && (
              <span className="video-top-pill video-top-pill-gold">{videoLabel}</span>
            )}
          </div>

          {youtubeEmbed ? (
            <iframe
              className="family-video-player"
              src={youtubeEmbed}
              title={videoLabel}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : isImageFallback ? (
            <img src={videoSrc} alt={videoLabel} className="family-video-player" loading="lazy" />
          ) : isDirectVideo ? (
            <>
              <video
                ref={videoRef}
                className="family-video-player"
                src={videoSrc}
                poster={posterSrc || undefined}
                preload="metadata"
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              />
              <button
                type="button"
                className="family-video-tap-overlay"
                onClick={togglePlay}
                aria-label={isPlaying ? pauseLabel || 'Pause video' : playLabel || 'Play video'}
              >
                {!isPlaying && (
                  <span className="portrait-play-ring family-video-center-play" aria-hidden="true">
                    <PlayTriangleIcon />
                  </span>
                )}
              </button>
            </>
          ) : (
            <div className="empty-media-slot empty-media-slot-portrait">
              <span className="portrait-play-ring" aria-hidden="true">
                <PlayTriangleIcon />
              </span>
              <p className="empty-media-title">{placeholderTitle}</p>
              <p className="empty-media-hint">{placeholderHint}</p>
            </div>
          )}

          {!youtubeEmbed && !isImageFallback && (
            <div className="family-video-overlay-footer">
              <p className="family-video-overlay-title">{videoOverlayTitle}</p>
              <p className="family-video-overlay-sub">{videoOverlaySub}</p>
            </div>
          )}
        </div>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={220}>
        <div className="family-video-controls">
          {isDirectVideo ? (
            <>
              <button type="button" className="mini-action-pill" onClick={togglePlay}>
                {isPlaying ? pauseLabel || 'Pause' : playLabel || 'Play'}
              </button>
              <button type="button" className="mini-action-pill" onClick={toggleMute}>
                {isMuted ? unmuteLabel || 'Sound: Off' : soundOnLabel || 'Sound: On'}
              </button>
            </>
          ) : !videoSrc ? (
            <span className="mini-status-pill">{readySoonLabel || 'Media Ready Soon'}</span>
          ) : null}

          <button
            type="button"
            className={`mini-action-pill ${blessed ? 'mini-action-pill-active' : ''}`}
            onClick={handleSendBlessings}
          >
            <HeartIcon />
            <span>
              {blessed
                ? blessingsSentLabel || 'Blessings Sent'
                : sendBlessingsLabel || 'Send Blessings'}
            </span>
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}
