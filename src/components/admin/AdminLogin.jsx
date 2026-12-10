import { useState } from 'react';
import { setAdminSession, verifyAdminCredentials } from '../../lib/adminAuth.js';

export default function AdminLogin({ onSuccess, onBackToSite }) {
  const [username, setUsername] = useState('');
  const [passcode, setPasscode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (verifyAdminCredentials(username, passcode)) {
      setAdminSession(true);
      setError('');
      onSuccess();
    } else {
      setError('Invalid username or passcode. Please try again.');
    }
  };

  return (
    <main className="admin-login-shell">
      <section className="admin-login-card" aria-labelledby="admin-login-title">
        <div className="admin-login-crest" aria-hidden="true">
          ✦
        </div>
        <span className="admin-eyebrow">Bomma Family Invitation</span>
        <h1 id="admin-login-title" className="admin-login-title">
          Admin Studio
        </h1>
        <p className="admin-login-sub">
          Enter your credentials to customize invitation texts, media, and view live analytics.
        </p>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label className="admin-field">
            <span>Admin Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              required
            />
          </label>

          <label className="admin-field">
            <span>Passcode</span>
            <div className="admin-pass-wrap">
              <input
                type={showPass ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="admin-pass-toggle"
                onClick={() => setShowPass((prev) => !prev)}
                aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
              >
                {showPass ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          {error && (
            <p className="admin-error-banner" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="admin-primary-btn admin-login-submit">
            Unlock Admin Studio
          </button>
        </form>

        <button type="button" className="admin-text-link" onClick={onBackToSite}>
          ← Back to Invitation
        </button>
      </section>
    </main>
  );
}
