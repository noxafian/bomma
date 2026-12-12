import {
  doc,
  getDoc,
  increment,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { INVITATION_DATA, mergeInvitationData } from '../data/invitationData.js';
import { isAdminAuthenticated } from './adminAuth.js';
import { db, firebaseConfig } from './firebase.js';

const INVITATION_DOC_REF = doc(db, 'invitation', 'main');
const ANALYTICS_DOC_REF = doc(db, 'analytics', 'summary');

const DEVICE_COUNTED_KEY = 'bomma_device_counted_v1';
const BLESSING_SENT_KEY = 'bomma_blessing_sent_v1';
const WRITE_TIMEOUT_MS = 8000;

function createServiceError(code, message) {
  const err = new Error(message);
  err.code = code;
  return err;
}

export function sanitizeSafeUrl(raw, fallback = '') {
  if (!raw || typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

function sanitizeConfigForFirestore(config) {
  const clean = JSON.parse(JSON.stringify(config));
  if (clean.homeShowcase) {
    clean.homeShowcase.src = sanitizeSafeUrl(clean.homeShowcase.src, INVITATION_DATA.homeShowcase.src);
  }
  if (clean.familyBlessing) {
    clean.familyBlessing.videoSrc = sanitizeSafeUrl(
      clean.familyBlessing.videoSrc,
      INVITATION_DATA.familyBlessing.videoSrc
    );
    clean.familyBlessing.posterSrc = sanitizeSafeUrl(clean.familyBlessing.posterSrc, '');
  }
  if (clean.theDay?.momentsCard) {
    clean.theDay.momentsCard.googlePhotosUrl = sanitizeSafeUrl(clean.theDay.momentsCard.googlePhotosUrl, '');
  }
  if (clean.theDay?.watchLive) {
    clean.theDay.watchLive.youtubeUrl = sanitizeSafeUrl(clean.theDay.watchLive.youtubeUrl, '');
  }
  if (clean.location) {
    clean.location.directionsUrl = sanitizeSafeUrl(
      clean.location.directionsUrl,
      INVITATION_DATA.location.directionsUrl
    );
    clean.location.mapEmbedUrl = sanitizeSafeUrl(
      clean.location.mapEmbedUrl,
      INVITATION_DATA.location.mapEmbedUrl
    );
  }
  return clean;
}

function assertAdminSession() {
  if (!isAdminAuthenticated()) {
    throw createServiceError('unauthenticated', 'Admin session expired or unauthorized. Please log in again.');
  }
}

function withFirestoreTimeout(promise, ms = WRITE_TIMEOUT_MS) {
  let timer = 0;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = window.setTimeout(() => {
        reject(
          createServiceError(
            'timeout',
            'Save timed out waiting for Firebase Firestore. Check that Firestore Database & Rules are enabled in Firebase Console.'
          )
        );
      }, ms);
    }),
  ]).finally(() => {
    if (timer) window.clearTimeout(timer);
  });
}

/**
 * Fast REST preflight check (<1s) because Firestore SDK drops into offline retry mode
 * and hangs writes when Cloud Firestore API or Security Rules reject connections.
 */
export async function checkFirestoreStatus() {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4500);
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/invitation/main?key=${firebaseConfig.apiKey}`;
    const res = await fetch(url, { method: 'GET', signal: controller.signal });

    if (res.status === 200 || res.status === 404) {
      return { ok: true, code: 'ok', message: 'Connected to Firebase Firestore' };
    }

    const body = await res.json().catch(() => ({}));
    const rawMsg = body?.error?.message || '';
    const reason = body?.error?.details?.[0]?.reason || '';

    if (res.status === 403 && (/Permission denied on the service/i.test(rawMsg) || reason === 'ACCESS_DENIED')) {
      return {
        ok: false,
        code: 'service-disabled',
        message:
          `Cloud Firestore API / Database is not active on project "${firebaseConfig.projectId}" (Google returned: Permission denied on the service). Enable Cloud Firestore API & create the Firestore database in Firebase Console.`,
      };
    }

    if (res.status === 403 || res.status === 401) {
      return {
        ok: false,
        code: 'rules-blocked',
        message:
          'Firestore Database is active, but Firestore Rules are blocking read/write access. Update Rules in Firebase Console → Firestore Database → Rules.',
      };
    }

    return {
      ok: false,
      code: 'unavailable',
      message: rawMsg || `Firestore returned HTTP ${res.status}.`,
    };
  } catch {
    return {
      ok: false,
      code: 'unreachable',
      message: 'Could not reach Cloud Firestore servers. Check your internet connection or Firebase setup.',
    };
  } finally {
    window.clearTimeout(timer);
  }
}

async function assertFirestoreWritable() {
  const status = await checkFirestoreStatus();
  if (!status.ok) {
    throw createServiceError(status.code, status.message);
  }
}

export function detectDeviceInfo() {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const width = typeof window !== 'undefined' ? window.innerWidth : 1024;

  let deviceType = 'desktop';
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (width >= 640 && width <= 1024 && /Android/i.test(ua))) {
    deviceType = 'tablet';
  } else if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) || width < 640) {
    deviceType = 'mobile';
  }

  let os = 'Other';
  if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Other';
  if (/WhatsApp|FBAN|FBAV|Instagram/i.test(ua)) browser = 'InApp';
  else if (/Edg/i.test(ua)) browser = 'Edge';
  else if (/Chrome|CriOS/i.test(ua)) browser = 'Chrome';
  else if (/Safari/i.test(ua)) browser = 'Safari';
  else if (/Firefox/i.test(ua)) browser = 'Firefox';

  return { deviceType, os, browser };
}

/**
 * Single one-time read for guest visits (avoids keeping open WebSocket listeners).
 */
export async function fetchInvitationConfig() {
  try {
    const snapshot = await getDoc(INVITATION_DOC_REF);
    return snapshot.exists() ? mergeInvitationData(snapshot.data()) : INVITATION_DATA;
  } catch {
    return INVITATION_DATA;
  }
}

/**
 * Live listener reserved for /admin Studio so edits stay synchronized.
 */
export function subscribeToInvitation(onData, onError) {
  return onSnapshot(
    INVITATION_DOC_REF,
    (snapshot) => {
      onData(snapshot.exists() ? mergeInvitationData(snapshot.data()) : INVITATION_DATA);
    },
    (error) => {
      if (onError) onError(error);
      onData(INVITATION_DATA);
    }
  );
}

export async function saveInvitationConfig(config) {
  assertAdminSession();
  await assertFirestoreWritable();
  const payload = sanitizeConfigForFirestore(config);
  await withFirestoreTimeout(
    setDoc(
      INVITATION_DOC_REF,
      {
        ...payload,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    )
  );
}

export async function resetInvitationConfig() {
  assertAdminSession();
  await assertFirestoreWritable();
  const payload = sanitizeConfigForFirestore(INVITATION_DATA);
  await withFirestoreTimeout(
    setDoc(INVITATION_DOC_REF, {
      ...payload,
      updatedAt: serverTimestamp(),
    })
  );
}

/**
 * O(1) visit tracking: 1 single atomic write to `analytics/summary`, zero subcollection docs.
 */
export async function trackWebsiteVisit() {
  try {
    const isNewDevice = !localStorage.getItem(DEVICE_COUNTED_KEY);
    const summaryUpdate = {
      totalOpens: increment(1),
      lastVisitAt: serverTimestamp(),
    };

    if (isNewDevice) {
      const { deviceType, os, browser } = detectDeviceInfo();
      summaryUpdate.uniqueDevices = increment(1);
      summaryUpdate[`deviceTypes.${deviceType}`] = increment(1);
      summaryUpdate[`osCounts.${os}`] = increment(1);
      summaryUpdate[`browserCounts.${browser}`] = increment(1);
      localStorage.setItem(DEVICE_COUNTED_KEY, '1');
    }

    await setDoc(ANALYTICS_DOC_REF, summaryUpdate, { merge: true });
  } catch {
    // Non-blocking analytics
  }
}

export function hasSentBlessingLocally() {
  try {
    return localStorage.getItem(BLESSING_SENT_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * O(1) blessing tracking: 1 single atomic write guarded once per device.
 */
export async function trackBlessingClick() {
  try {
    if (hasSentBlessingLocally()) return false;
    localStorage.setItem(BLESSING_SENT_KEY, '1');

    await setDoc(
      ANALYTICS_DOC_REF,
      {
        blessingsCount: increment(1),
        lastBlessingAt: serverTimestamp(),
      },
      { merge: true }
    );
    return true;
  } catch {
    return false;
  }
}

export async function trackActionClick(metricField) {
  try {
    await setDoc(
      ANALYTICS_DOC_REF,
      {
        [metricField]: increment(1),
      },
      { merge: true }
    );
  } catch {
    // Non-blocking analytics
  }
}

/**
 * O(1) analytics listener: reads only the single `analytics/summary` document.
 */
export function subscribeToAnalytics(onSummary, onError) {
  return onSnapshot(
    ANALYTICS_DOC_REF,
    (snapshot) => {
      onSummary(snapshot.exists() ? snapshot.data() : {});
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function resetAnalyticsCounters() {
  assertAdminSession();
  await assertFirestoreWritable();
  await withFirestoreTimeout(
    setDoc(ANALYTICS_DOC_REF, {
      totalOpens: 0,
      uniqueDevices: 0,
      blessingsCount: 0,
      calendarClicks: 0,
      directionsClicks: 0,
      momentsClicks: 0,
      deviceTypes: { mobile: 0, tablet: 0, desktop: 0 },
      osCounts: {},
      browserCounts: {},
      resetAt: serverTimestamp(),
    })
  );
}
