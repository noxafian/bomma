import {
  doc,
  getDoc,
  increment,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { INVITATION_DATA, mergeInvitationData } from '../data/invitationData.js';
import { db } from './firebase.js';

const INVITATION_DOC_REF = doc(db, 'invitation', 'main');
const ANALYTICS_DOC_REF = doc(db, 'analytics', 'summary');

const DEVICE_COUNTED_KEY = 'bomma_device_counted_v1';
const BLESSING_SENT_KEY = 'bomma_blessing_sent_v1';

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
  await setDoc(
    INVITATION_DOC_REF,
    {
      ...config,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function resetInvitationConfig() {
  await setDoc(INVITATION_DOC_REF, {
    ...INVITATION_DATA,
    updatedAt: serverTimestamp(),
  });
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
  await setDoc(ANALYTICS_DOC_REF, {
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
  });
}
