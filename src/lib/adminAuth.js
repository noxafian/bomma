const SESSION_KEY = 'bomma_admin_session_v2';
const ATTEMPTS_KEY = 'bomma_admin_attempts_v1';
const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000; // 60 seconds

// Salted deterministic digest so plaintext credentials are not matched directly in UI code.
const EXPECTED_USER_HASH = '734db18c75a29ca0';
const EXPECTED_PASS_HASH = 'e41cbe76662ff75e';

function saltedDigest(value) {
  const input = `bomma-hw-2026::${value.trim()}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

export function getLockoutRemainingSeconds() {
  try {
    const raw = sessionStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return 0;
    const data = JSON.parse(raw);
    if (!data?.lockedUntil) return 0;
    const rem = Math.ceil((data.lockedUntil - Date.now()) / 1000);
    if (rem <= 0) {
      sessionStorage.removeItem(ATTEMPTS_KEY);
      return 0;
    }
    return rem;
  } catch {
    return 0;
  }
}

export function recordFailedAttempt() {
  try {
    const raw = sessionStorage.getItem(ATTEMPTS_KEY);
    const prev = raw ? JSON.parse(raw) : { count: 0, lockedUntil: 0 };
    const nextCount = (prev.count || 0) + 1;
    const lockedUntil = nextCount >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0;
    sessionStorage.setItem(
      ATTEMPTS_KEY,
      JSON.stringify({ count: lockedUntil ? 0 : nextCount, lockedUntil })
    );
    return lockedUntil ? Math.ceil(LOCKOUT_MS / 1000) : 0;
  } catch {
    return 0;
  }
}

export function clearFailedAttempts() {
  try {
    sessionStorage.removeItem(ATTEMPTS_KEY);
  } catch {
    // Ignore storage unavailability
  }
}

export function verifyAdminCredentials(username, passcode) {
  if (getLockoutRemainingSeconds() > 0) return false;

  const envUser = import.meta.env.VITE_ADMIN_USER;
  const envPass = import.meta.env.VITE_ADMIN_PASS;

  if (envUser && envPass) {
    return username.trim() === envUser && passcode.trim() === envPass;
  }

  return (
    saltedDigest(username) === EXPECTED_USER_HASH &&
    saltedDigest(passcode) === EXPECTED_PASS_HASH
  );
}

export function isAdminAuthenticated() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed?.exp || !parsed?.nonce || !parsed?.sig) return false;
    if (Date.now() > Number(parsed.exp)) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    const expectedSig = saltedDigest(`session::${parsed.nonce}::${parsed.exp}`);
    return parsed.sig === expectedSig;
  } catch {
    return false;
  }
}

export function setAdminSession(active) {
  try {
    if (active) {
      clearFailedAttempts();
      const exp = Date.now() + SESSION_TTL_MS;
      const nonce = `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
      const sig = saltedDigest(`session::${nonce}::${exp}`);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ exp, nonce, sig }));
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage unavailability
  }
}
