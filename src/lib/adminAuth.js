const SESSION_KEY = 'bomma_admin_session_v1';

// Salted deterministic digest so plaintext credentials are not matched directly in UI code.
// Default login: username `bomma`, passcode `bomma2026`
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

export function verifyAdminCredentials(username, passcode) {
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
    return sessionStorage.getItem(SESSION_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

export function setAdminSession(active) {
  try {
    if (active) {
      sessionStorage.setItem(SESSION_KEY, 'authenticated');
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage unavailability
  }
}
