import { useEffect, useState } from 'react';
import { INVITATION_DATA, mergeInvitationData } from '../../data/invitationData.js';
import {
  checkFirestoreStatus,
  resetAnalyticsCounters,
  resetInvitationConfig,
  saveInvitationConfig,
  subscribeToAnalytics,
} from '../../lib/invitationService.js';

const SUGGESTED_FIRESTORE_RULES = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /invitation/main {
      allow read: if true;
      allow create, update: if request.resource.data.keys().hasAll(['hero', 'theDay', 'location'])
        && request.resource.data.hero is map
        && request.resource.data.theDay is map
        && request.resource.data.location is map;
      allow delete: if false;
    }
    match /analytics/summary {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly([
        'totalOpens', 'uniqueDevices', 'blessingsCount',
        'calendarClicks', 'directionsClicks', 'momentsClicks', 'watchLiveClicks',
        'deviceTypes', 'osCounts', 'browserCounts',
        'lastVisitAt', 'lastBlessingAt', 'resetAt'
      ]);
      allow update: if request.resource.data.diff(resource.data).affectedKeys().hasOnly([
        'totalOpens', 'uniqueDevices', 'blessingsCount',
        'calendarClicks', 'directionsClicks', 'momentsClicks', 'watchLiveClicks',
        'deviceTypes', 'osCounts', 'browserCounts',
        'lastVisitAt', 'lastBlessingAt', 'resetAt'
      ]);
      allow delete: if false;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}`;

const TABS = [
  { id: 'moments', label: 'Event & Photos' },
  { id: 'header', label: 'Greeting & Header' },
  { id: 'media', label: 'Home & Video' },
  { id: 'schedule', label: 'Date & Calendar' },
  { id: 'location', label: 'Location & Closing' },
];

function renderCountEntries(mapObj = {}) {
  return Object.entries(mapObj)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);
}

export default function AdminDashboard({ liveConfig, permissionIssue, onLogout, onOpenSite }) {
  const [draft, setDraft] = useState(() => mergeInvitationData(liveConfig));
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [activeTab, setActiveTab] = useState('moments');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  const [summary, setSummary] = useState({});
  const [analyticsError, setAnalyticsError] = useState('');
  const [firestoreStatus, setFirestoreStatus] = useState({
    ok: true,
    code: 'checking',
    message: 'Checking Firebase Firestore connection...',
  });
  const [copiedHelper, setCopiedHelper] = useState('');
  const [confirmResetStats, setConfirmResetStats] = useState(false);
  const [confirmRestoreDefaults, setConfirmRestoreDefaults] = useState(false);

  useEffect(() => {
    let active = true;
    checkFirestoreStatus().then((status) => {
      if (active) setFirestoreStatus(status);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hasUnsavedChanges) {
      setDraft(mergeInvitationData(liveConfig));
    }
  }, [liveConfig, hasUnsavedChanges]);

  useEffect(() => {
    const unsubscribe = subscribeToAnalytics(
      (data) => setSummary(data || {}),
      (err) => {
        if (err?.code === 'permission-denied') {
          setAnalyticsError('Firestore permissions are blocking analytics reads.');
        }
      }
    );
    return unsubscribe;
  }, []);

  const updateSection = (sectionKey, patch) => {
    setHasUnsavedChanges(true);
    setSaveMessage('');
    setSaveError('');
    setDraft((prev) => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        ...patch,
      },
    }));
  };

  const updateTheDayNested = (nestedKey, patch) => {
    setHasUnsavedChanges(true);
    setSaveMessage('');
    setSaveError('');
    setDraft((prev) => ({
      ...prev,
      theDay: {
        ...prev.theDay,
        [nestedKey]: {
          ...prev.theDay[nestedKey],
          ...patch,
        },
      },
    }));
  };

  const updateTheDayCard = (cardId, patch) => {
    setHasUnsavedChanges(true);
    setSaveMessage('');
    setSaveError('');
    setDraft((prev) => ({
      ...prev,
      theDay: {
        ...prev.theDay,
        cards: prev.theDay.cards.map((c) => (c.id === cardId ? { ...c, ...patch } : c)),
      },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError('');
    setSaveMessage('');
    try {
      await saveInvitationConfig(draft);
      setFirestoreStatus({ ok: true, code: 'ok', message: 'Connected to Firebase Firestore' });
      setHasUnsavedChanges(false);
      setSaveMessage('Published live to all guest devices!');
      window.setTimeout(() => setSaveMessage(''), 3500);
    } catch (err) {
      setSaveError(
        err?.code === 'permission-denied'
          ? 'Firestore Rules denied write access. Update Firestore Rules in Firebase Console.'
          : err?.message || 'Failed to save changes.'
      );
      if (err?.code === 'service-disabled' || err?.code === 'rules-blocked' || err?.code === 'timeout') {
        checkFirestoreStatus().then(setFirestoreStatus);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreDefaults = async () => {
    if (!confirmRestoreDefaults) {
      setConfirmRestoreDefaults(true);
      window.setTimeout(() => setConfirmRestoreDefaults(false), 4000);
      return;
    }

    setSaving(true);
    setConfirmRestoreDefaults(false);
    try {
      await resetInvitationConfig();
      setDraft(INVITATION_DATA);
      setHasUnsavedChanges(false);
      setSaveMessage('Restored default invitation settings.');
    } catch (err) {
      setSaveError(err?.message || 'Could not restore defaults.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetAnalytics = async () => {
    if (!confirmResetStats) {
      setConfirmResetStats(true);
      window.setTimeout(() => setConfirmResetStats(false), 4000);
      return;
    }

    setConfirmResetStats(false);
    try {
      await resetAnalyticsCounters();
    } catch (err) {
      setSaveError(err?.message || 'Could not reset analytics counters.');
    }
  };

  const copyHelperText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedHelper(key);
      window.setTimeout(() => setCopiedHelper(''), 2500);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const firestoreUnavailable = !firestoreStatus.ok && firestoreStatus.code !== 'checking';
  const showSetupBanner = permissionIssue || analyticsError || saveError || firestoreUnavailable;

  const dateCard = draft.theDay.cards.find((c) => c.id === 'date') || {};
  const timeCard = draft.theDay.cards.find((c) => c.id === 'time') || {};
  const moments = draft.theDay.momentsCard;
  const watchLive = draft.theDay.watchLive || { mode: 'disabled', label: 'Watch Live', youtubeUrl: '' };
  const deviceTypes = summary.deviceTypes || {};
  const osEntries = renderCountEntries(summary.osCounts);
  const browserEntries = renderCountEntries(summary.browserCounts);

  return (
    <div className="admin-dashboard">
      {/* Top Sticky Studio Header */}
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div className="admin-brand">
            <span
              className={`admin-brand-dot ${firestoreUnavailable ? 'admin-brand-dot-warn' : ''}`}
              aria-hidden="true"
            />
            <div>
              <h1 className="admin-brand-title">Bomma Family · Admin Studio</h1>
              <p className="admin-brand-sub">
                {firestoreUnavailable
                  ? 'Firestore not active yet — live cloud publishing needs Firebase setup'
                  : firestoreStatus.code === 'checking'
                    ? 'Checking Firebase Firestore connection...'
                    : hasUnsavedChanges
                      ? 'Unsaved changes ready to publish'
                      : 'Synced live with Firebase Firestore'}
              </p>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button type="button" className="admin-ghost-btn" onClick={onOpenSite}>
              View Site ↗
            </button>
            <button
              type="button"
              className="admin-primary-btn"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save & Publish'}
            </button>
            <button type="button" className="admin-logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="admin-container">
        {showSetupBanner && (
          <div className="admin-alert-box" role="alert">
            <div>
              <strong>Firebase Firestore Notice:</strong>{' '}
              {saveError ||
                analyticsError ||
                (!firestoreStatus.ok ? firestoreStatus.message : '') ||
                'Your Firestore Rules are currently blocking read/write access.'}
            </div>
            <p className="admin-alert-steps">
              To make <strong>Save &amp; Publish</strong> update the main site for all guests: open{' '}
              <strong>Firebase Console → bomma-c7661 → Build → Firestore Database</strong>, click{' '}
              <strong>Create database</strong> (or check{' '}
              <strong>Google Cloud → APIs &amp; Services → Enabled APIs → Cloud Firestore API</strong>),
              and publish the Rules below. Alternatively, copy your edited JSON below into{' '}
              <code>src/data/invitationData.js</code> and redeploy.
            </p>
            <div className="admin-alert-actions">
              <button
                type="button"
                className="admin-ghost-btn admin-mini-btn"
                onClick={() => copyHelperText('rules', SUGGESTED_FIRESTORE_RULES)}
              >
                {copiedHelper === 'rules' ? '✓ Copied Rules' : 'Copy Firestore Rules'}
              </button>
              <button
                type="button"
                className="admin-ghost-btn admin-mini-btn"
                onClick={() => copyHelperText('json', JSON.stringify(draft, null, 2))}
              >
                {copiedHelper === 'json' ? '✓ Copied Edited JSON' : 'Copy Edited Config JSON'}
              </button>
              <button
                type="button"
                className="admin-ghost-btn admin-mini-btn"
                onClick={() => checkFirestoreStatus().then(setFirestoreStatus)}
              >
                Re-check Connection
              </button>
            </div>
          </div>
        )}

        {saveMessage && (
          <div className="admin-success-box" role="status">
            ✓ {saveMessage}
          </div>
        )}

        {/* Live Analytics Section */}
        <section className="admin-panel" aria-labelledby="analytics-heading">
          <div className="admin-panel-head">
            <div>
              <span className="admin-eyebrow">Real-Time Tracking</span>
              <h2 id="analytics-heading" className="admin-panel-title">
                Visitors, Devices &amp; Blessings
              </h2>
            </div>

            <button
              type="button"
              className={`admin-danger-ghost ${confirmResetStats ? 'admin-danger-confirm' : ''}`}
              onClick={handleResetAnalytics}
            >
              {confirmResetStats ? 'Click Again to Confirm Reset' : 'Reset Counters'}
            </button>
          </div>

          <div className="admin-stats-grid">
            <article className="admin-stat-card">
              <span className="admin-stat-label">Website Opens</span>
              <strong className="admin-stat-value">{summary.totalOpens || 0}</strong>
              <span className="admin-stat-note">Total page loads across guests</span>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-label">Unique Devices</span>
              <strong className="admin-stat-value">{summary.uniqueDevices || 0}</strong>
              <div className="admin-device-pills">
                <span>Mobile: {deviceTypes.mobile || 0}</span>
                <span>Tablet: {deviceTypes.tablet || 0}</span>
                <span>Desktop: {deviceTypes.desktop || 0}</span>
              </div>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-label">Blessings Clicked</span>
              <strong className="admin-stat-value">{summary.blessingsCount || 0}</strong>
              <span className="admin-stat-note">1 blessing per guest device</span>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-label">Button Clicks</span>
              <strong className="admin-stat-value">
                {(summary.calendarClicks || 0) +
                  (summary.directionsClicks || 0) +
                  (summary.momentsClicks || 0)}
              </strong>
              <div className="admin-device-pills">
                <span>Cal: {summary.calendarClicks || 0}</span>
                <span>Map: {summary.directionsClicks || 0}</span>
                <span>Photos: {summary.momentsClicks || 0}</span>
                <span>Live: {summary.watchLiveClicks || 0}</span>
              </div>
            </article>
          </div>

          {(osEntries.length > 0 || browserEntries.length > 0) && (
            <div className="admin-devices-wrap">
              <div className="admin-breakdown-grid">
                {osEntries.length > 0 && (
                  <div className="admin-breakdown-box">
                    <h3 className="admin-subheading">Operating Systems</h3>
                    <div className="admin-device-pills">
                      {osEntries.map(([name, count]) => (
                        <span key={name}>
                          {name}: {count}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {browserEntries.length > 0 && (
                  <div className="admin-breakdown-box">
                    <h3 className="admin-subheading">Browsers / Apps</h3>
                    <div className="admin-device-pills">
                      {browserEntries.map(([name, count]) => (
                        <span key={name}>
                          {name === 'InApp' ? 'WhatsApp / In-App' : name}: {count}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Card Customizer Section */}
        <section className="admin-panel" aria-labelledby="customizer-heading">
          <div className="admin-panel-head">
            <div>
              <span className="admin-eyebrow">Live Card Customizer</span>
              <h2 id="customizer-heading" className="admin-panel-title">
                Edit Invitation Content &amp; Toggles
              </h2>
            </div>

            <button
              type="button"
              className={`admin-ghost-btn ${confirmRestoreDefaults ? 'admin-danger-confirm' : ''}`}
              onClick={handleRestoreDefaults}
            >
              {confirmRestoreDefaults ? 'Confirm Restore Defaults?' : 'Restore Defaults'}
            </button>
          </div>

          <nav className="admin-tabs" aria-label="Customizer sections">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`admin-tab-btn ${activeTab === tab.id ? 'admin-tab-btn-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* TAB 1: EVENT MOMENTS & GOOGLE PHOTOS */}
          {activeTab === 'moments' && (
            <div className="admin-form-grid">
              <div className="admin-full-span">
                <label className="admin-block-label">Event Moments &amp; Photos Visibility</label>
                <div className="admin-mode-selector">
                  {[
                    {
                      value: 'hidden',
                      title: 'Hidden from Main Site',
                      desc: 'Removes the 3rd card completely (shows Date & Time only).',
                    },
                    {
                      value: 'coming_soon',
                      title: 'Show "Coming Soon"',
                      desc: 'Displays the card cleanly before photos are uploaded.',
                    },
                    {
                      value: 'link',
                      title: 'Live Google Photos Album',
                      desc: 'Clicking the card on the main site opens your Google Photos link.',
                    },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`admin-mode-option ${
                        moments.mode === option.value ? 'admin-mode-option-active' : ''
                      }`}
                      onClick={() => updateTheDayNested('momentsCard', { mode: option.value })}
                    >
                      <strong>{option.title}</strong>
                      <span>{option.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-full-span">
                <label className="admin-field">
                  <span>Google Photos Shared Album Link</span>
                  <div className="admin-url-row">
                    <input
                      type="url"
                      value={moments.googlePhotosUrl}
                      onChange={(e) =>
                        updateTheDayNested('momentsCard', { googlePhotosUrl: e.target.value })
                      }
                      placeholder="https://photos.app.goo.gl/..."
                    />
                    {/^https?:\/\/.+/i.test(moments.googlePhotosUrl || '') && (
                      <a
                        href={moments.googlePhotosUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="admin-ghost-btn"
                      >
                        Test Link ↗
                      </a>
                    )}
                  </div>
                  <small className="admin-help-text">
                    In Google Photos: open album → Share → Create link → paste it here and select
                    &ldquo;Live Google Photos Album&rdquo; above.
                  </small>
                </label>
              </div>

              <label className="admin-field">
                <span>Card Small Label</span>
                <input
                  type="text"
                  value={moments.label}
                  onChange={(e) => updateTheDayNested('momentsCard', { label: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Card Title</span>
                <input
                  type="text"
                  value={moments.title}
                  onChange={(e) => updateTheDayNested('momentsCard', { title: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Coming Soon Subtext</span>
                <input
                  type="text"
                  value={moments.comingSoonSubtext}
                  onChange={(e) =>
                    updateTheDayNested('momentsCard', { comingSoonSubtext: e.target.value })
                  }
                />
              </label>

              <div className="admin-full-span admin-divider-line" />

              <div className="admin-full-span">
                <label className="admin-block-label">Watch Live (YouTube Stream) Button</label>
                <div className="admin-mode-selector">
                  {[
                    {
                      value: 'enabled',
                      title: 'Enabled (Live Link Active)',
                      desc: 'Shows Watch Live above Add to Calendar and opens your YouTube link.',
                    },
                    {
                      value: 'disabled',
                      title: 'Disabled (Visible / Coming Soon)',
                      desc: 'Shows Watch Live pill dimmed & non-clickable until stream goes live.',
                    },
                    {
                      value: 'hidden',
                      title: 'Hidden from Main Site',
                      desc: 'Removes the Watch Live button completely.',
                    },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`admin-mode-option ${
                        watchLive.mode === option.value ? 'admin-mode-option-active' : ''
                      }`}
                      onClick={() => updateTheDayNested('watchLive', { mode: option.value })}
                    >
                      <strong>{option.title}</strong>
                      <span>{option.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-full-span">
                <label className="admin-field">
                  <span>YouTube Live / Video URL</span>
                  <div className="admin-url-row">
                    <input
                      type="url"
                      value={watchLive.youtubeUrl || ''}
                      onChange={(e) =>
                        updateTheDayNested('watchLive', { youtubeUrl: e.target.value })
                      }
                      placeholder="https://youtube.com/live/... or https://youtu.be/..."
                    />
                    {/^https?:\/\/.+/i.test(watchLive.youtubeUrl || '') && (
                      <a
                        href={watchLive.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="admin-ghost-btn"
                      >
                        Test YouTube ↗
                      </a>
                    )}
                  </div>
                </label>
              </div>

              <label className="admin-field">
                <span>Watch Live Button Label</span>
                <input
                  type="text"
                  value={watchLive.label || 'Watch Live'}
                  onChange={(e) => updateTheDayNested('watchLive', { label: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Active Link Subtext</span>
                <input
                  type="text"
                  value={moments.linkSubtext}
                  onChange={(e) =>
                    updateTheDayNested('momentsCard', { linkSubtext: e.target.value })
                  }
                />
              </label>
            </div>
          )}

          {/* TAB 2: OPENING GREETING & HERO HEADER */}
          {activeTab === 'header' && (
            <div className="admin-form-grid">
              <div className="admin-full-span admin-toggle-row">
                <div>
                  <strong>Opening Greeting Animation</strong>
                  <p>Show the 0.5s step-by-step Ganesha greeting when opening the site.</p>
                </div>
                <input
                  type="checkbox"
                  className="admin-switch"
                  checked={Boolean(draft.openingGreeting.enabled)}
                  onChange={(e) =>
                    updateSection('openingGreeting', { enabled: e.target.checked })
                  }
                />
              </div>

              <div className="admin-full-span admin-toggle-row">
                <div>
                  <strong>Show Language Selection Screen</strong>
                  <p>Let guests choose English (default) or తెలుగు right after the greeting.</p>
                </div>
                <input
                  type="checkbox"
                  className="admin-switch"
                  checked={draft.effects?.languageSelectionEnabled !== false}
                  onChange={(e) =>
                    updateSection('effects', { languageSelectionEnabled: e.target.checked })
                  }
                />
              </div>

              <div className="admin-full-span admin-toggle-row">
                <div>
                  <strong>Show Falling Rose Petals</strong>
                  <p>3D velvet rose petal shower over the main invitation card.</p>
                </div>
                <input
                  type="checkbox"
                  className="admin-switch"
                  checked={draft.effects?.rosePetalsEnabled !== false}
                  onChange={(e) =>
                    updateSection('effects', { rosePetalsEnabled: e.target.checked })
                  }
                />
              </div>

              <label className="admin-field">
                <span>Opening Mantra</span>
                <input
                  type="text"
                  value={draft.openingGreeting.mantra}
                  onChange={(e) => updateSection('openingGreeting', { mantra: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Opening Eyebrow</span>
                <input
                  type="text"
                  value={draft.openingGreeting.eyebrow}
                  onChange={(e) => updateSection('openingGreeting', { eyebrow: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Opening Ceremony Title</span>
                <input
                  type="text"
                  value={draft.openingGreeting.title}
                  onChange={(e) => updateSection('openingGreeting', { title: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Opening Family Name</span>
                <input
                  type="text"
                  value={draft.openingGreeting.hostName}
                  onChange={(e) => updateSection('openingGreeting', { hostName: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Opening Date Text</span>
                <input
                  type="text"
                  value={draft.openingGreeting.dateText}
                  onChange={(e) => updateSection('openingGreeting', { dateText: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Opening Time Subtext</span>
                <input
                  type="text"
                  value={draft.openingGreeting.timeSubtext}
                  onChange={(e) =>
                    updateSection('openingGreeting', { timeSubtext: e.target.value })
                  }
                />
              </label>

              <div className="admin-full-span admin-divider-line" />

              <label className="admin-field">
                <span>Main Card Mantra</span>
                <input
                  type="text"
                  value={draft.hero.mantra || ''}
                  onChange={(e) => updateSection('hero', { mantra: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Main Card Eyebrow</span>
                <input
                  type="text"
                  value={draft.hero.eyebrow}
                  onChange={(e) => updateSection('hero', { eyebrow: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Main Host / Family Name</span>
                <input
                  type="text"
                  value={draft.hero.hostName}
                  onChange={(e) => updateSection('hero', { hostName: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Invite Phrase</span>
                <input
                  type="text"
                  value={draft.hero.inviteLine}
                  onChange={(e) => updateSection('hero', { inviteLine: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Main Cursive Title</span>
                <input
                  type="text"
                  value={draft.hero.eventTitle}
                  onChange={(e) => updateSection('hero', { eventTitle: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Ceremony Sub-tag</span>
                <input
                  type="text"
                  value={draft.hero.ceremonyTag}
                  onChange={(e) => updateSection('hero', { ceremonyTag: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Header Date/Time Pill</span>
                <input
                  type="text"
                  value={draft.hero.quickSummary}
                  onChange={(e) => updateSection('hero', { quickSummary: e.target.value })}
                />
              </label>
            </div>
          )}

          {/* TAB 3: HOME PHOTO & FAMILY VIDEO */}
          {activeTab === 'media' && (
            <div className="admin-form-grid">
              <div className="admin-full-span admin-toggle-row">
                <div>
                  <strong>Show &ldquo;Our New Home&rdquo; Photo Block</strong>
                  <p>Toggle off if you want to hide the house photo section.</p>
                </div>
                <input
                  type="checkbox"
                  className="admin-switch"
                  checked={Boolean(draft.homeShowcase.enabled)}
                  onChange={(e) => updateSection('homeShowcase', { enabled: e.target.checked })}
                />
              </div>

              <label className="admin-field admin-full-span">
                <span>House Photo Image URL</span>
                <input
                  type="text"
                  value={draft.homeShowcase.src}
                  onChange={(e) => updateSection('homeShowcase', { src: e.target.value })}
                  placeholder="https://... or /images/home.jpg (leave blank for reserved frame)"
                />
              </label>

              <label className="admin-field">
                <span>Home Section Eyebrow</span>
                <input
                  type="text"
                  value={draft.homeShowcase.eyebrow}
                  onChange={(e) => updateSection('homeShowcase', { eyebrow: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Home Badge Label</span>
                <input
                  type="text"
                  value={draft.homeShowcase.badge}
                  onChange={(e) => updateSection('homeShowcase', { badge: e.target.value })}
                />
              </label>

              <label className="admin-field admin-full-span">
                <span>Home Photo Caption</span>
                <input
                  type="text"
                  value={draft.homeShowcase.caption}
                  onChange={(e) => updateSection('homeShowcase', { caption: e.target.value })}
                />
              </label>

              <div className="admin-full-span admin-divider-line" />

              <div className="admin-full-span admin-toggle-row">
                <div>
                  <strong>Show Family Blessing &amp; Video Block</strong>
                  <p>Toggle the blessing text, portrait media frame, and Send Blessings button.</p>
                </div>
                <input
                  type="checkbox"
                  className="admin-switch"
                  checked={Boolean(draft.familyBlessing.enabled)}
                  onChange={(e) => updateSection('familyBlessing', { enabled: e.target.checked })}
                />
              </div>

              <label className="admin-field admin-full-span">
                <span>Blessing Quote</span>
                <input
                  type="text"
                  value={draft.familyBlessing.quote}
                  onChange={(e) => updateSection('familyBlessing', { quote: e.target.value })}
                />
              </label>

              <label className="admin-field admin-full-span">
                <span>Invitation Message</span>
                <textarea
                  rows={2}
                  value={draft.familyBlessing.subMessage}
                  onChange={(e) => updateSection('familyBlessing', { subMessage: e.target.value })}
                />
              </label>

              <label className="admin-field admin-full-span">
                <span>Family Video / YouTube / Portrait Photo URL</span>
                <input
                  type="text"
                  value={draft.familyBlessing.videoSrc}
                  onChange={(e) => updateSection('familyBlessing', { videoSrc: e.target.value })}
                  placeholder="/family-invite-video.mp4 or https://... (.mp4, YouTube link, or image URL)"
                />
              </label>

              <label className="admin-field">
                <span>Video Top Left Pill</span>
                <input
                  type="text"
                  value={draft.familyBlessing.videoBadge}
                  onChange={(e) => updateSection('familyBlessing', { videoBadge: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Video Top Right Pill</span>
                <input
                  type="text"
                  value={draft.familyBlessing.videoLabel}
                  onChange={(e) => updateSection('familyBlessing', { videoLabel: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Video Bottom Title</span>
                <input
                  type="text"
                  value={draft.familyBlessing.videoOverlayTitle}
                  onChange={(e) =>
                    updateSection('familyBlessing', { videoOverlayTitle: e.target.value })
                  }
                />
              </label>

              <label className="admin-field">
                <span>Video Bottom Subtitle</span>
                <input
                  type="text"
                  value={draft.familyBlessing.videoOverlaySub}
                  onChange={(e) =>
                    updateSection('familyBlessing', { videoOverlaySub: e.target.value })
                  }
                />
              </label>
            </div>
          )}

          {/* TAB 4: DATE, TIME & CALENDAR */}
          {activeTab === 'schedule' && (
            <div className="admin-form-grid">
              <label className="admin-field">
                <span>Section Eyebrow</span>
                <input
                  type="text"
                  value={draft.theDay.eyebrow}
                  onChange={(e) => updateSection('theDay', { eyebrow: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Lunch Note</span>
                <input
                  type="text"
                  value={draft.theDay.lunchNote}
                  onChange={(e) => updateSection('theDay', { lunchNote: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Date Card Main Text</span>
                <input
                  type="text"
                  value={dateCard.value || ''}
                  onChange={(e) => updateTheDayCard('date', { value: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Date Card Subtext</span>
                <input
                  type="text"
                  value={dateCard.subtext || ''}
                  onChange={(e) => updateTheDayCard('date', { subtext: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Time Card Main Text</span>
                <input
                  type="text"
                  value={timeCard.value || ''}
                  onChange={(e) => updateTheDayCard('time', { value: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Time Card Subtext</span>
                <input
                  type="text"
                  value={timeCard.subtext || ''}
                  onChange={(e) => updateTheDayCard('time', { subtext: e.target.value })}
                />
              </label>

              <div className="admin-full-span admin-divider-line" />

              <label className="admin-field">
                <span>Calendar Event Title</span>
                <input
                  type="text"
                  value={draft.theDay.calendarEvent.title}
                  onChange={(e) =>
                    updateTheDayNested('calendarEvent', { title: e.target.value })
                  }
                />
              </label>

              <label className="admin-field">
                <span>Calendar Location Text</span>
                <input
                  type="text"
                  value={draft.theDay.calendarEvent.location}
                  onChange={(e) =>
                    updateTheDayNested('calendarEvent', { location: e.target.value })
                  }
                />
              </label>

              <label className="admin-field admin-full-span">
                <span>Calendar Description</span>
                <textarea
                  rows={2}
                  value={draft.theDay.calendarEvent.description}
                  onChange={(e) =>
                    updateTheDayNested('calendarEvent', { description: e.target.value })
                  }
                />
              </label>

              <label className="admin-field">
                <span>Start Time (Compact: YYYYMMDDTHHMMSS)</span>
                <input
                  type="text"
                  value={draft.theDay.calendarEvent.startCompact}
                  onChange={(e) =>
                    updateTheDayNested('calendarEvent', { startCompact: e.target.value })
                  }
                />
              </label>

              <label className="admin-field">
                <span>End Time (Compact: YYYYMMDDTHHMMSS)</span>
                <input
                  type="text"
                  value={draft.theDay.calendarEvent.endCompact}
                  onChange={(e) =>
                    updateTheDayNested('calendarEvent', { endCompact: e.target.value })
                  }
                />
              </label>
            </div>
          )}

          {/* TAB 5: LOCATION & CLOSING */}
          {activeTab === 'location' && (
            <div className="admin-form-grid">
              <div className="admin-full-span admin-toggle-row">
                <div>
                  <strong>Show Location &amp; Map Section</strong>
                  <p>Display embedded Google Map, copyable address, and directions link.</p>
                </div>
                <input
                  type="checkbox"
                  className="admin-switch"
                  checked={Boolean(draft.location.enabled)}
                  onChange={(e) => updateSection('location', { enabled: e.target.checked })}
                />
              </div>

              <label className="admin-field">
                <span>Location Eyebrow</span>
                <input
                  type="text"
                  value={draft.location.eyebrow}
                  onChange={(e) => updateSection('location', { eyebrow: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Location Heading</span>
                <input
                  type="text"
                  value={draft.location.title}
                  onChange={(e) => updateSection('location', { title: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Displayed Address Lines (one per line)</span>
                <textarea
                  rows={3}
                  value={draft.location.addressLines.join('\n')}
                  onChange={(e) =>
                    updateSection('location', { addressLines: e.target.value.split('\n') })
                  }
                />
              </label>

              <label className="admin-field">
                <span>Copy-to-Clipboard Address Text</span>
                <input
                  type="text"
                  value={draft.location.copyText}
                  onChange={(e) => updateSection('location', { copyText: e.target.value })}
                />
              </label>

              <label className="admin-field admin-full-span">
                <span>Get Directions URL</span>
                <input
                  type="url"
                  value={draft.location.directionsUrl}
                  onChange={(e) => updateSection('location', { directionsUrl: e.target.value })}
                />
              </label>

              <label className="admin-field admin-full-span">
                <span>Google Maps Embed URL</span>
                <input
                  type="url"
                  value={draft.location.mapEmbedUrl}
                  onChange={(e) => updateSection('location', { mapEmbedUrl: e.target.value })}
                />
              </label>

              <label className="admin-field admin-full-span">
                <span>Location Footnote</span>
                <input
                  type="text"
                  value={draft.location.note ?? ''}
                  onChange={(e) => updateSection('location', { note: e.target.value })}
                  placeholder="Optional helper text shown below Get Directions"
                />
              </label>

              <div className="admin-full-span admin-divider-line" />

              <label className="admin-field">
                <span>Closing Eyebrow</span>
                <input
                  type="text"
                  value={draft.closing.eyebrow}
                  onChange={(e) => updateSection('closing', { eyebrow: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Closing Heading</span>
                <input
                  type="text"
                  value={draft.closing.heading}
                  onChange={(e) => updateSection('closing', { heading: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Closing Thank-You Line</span>
                <input
                  type="text"
                  value={draft.closing.message}
                  onChange={(e) => updateSection('closing', { message: e.target.value })}
                />
              </label>

              <label className="admin-field">
                <span>Footer Date Stamp</span>
                <input
                  type="text"
                  value={draft.closing.dateLabel}
                  onChange={(e) => updateSection('closing', { dateLabel: e.target.value })}
                />
              </label>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
