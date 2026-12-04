// Firebase App Check (reCAPTCHA v3): lets the database and sign-in accept only requests from the real site.
// Optional: with an empty site key (firebase-config.js → appCheckSiteKey) this does nothing.
// It never throws, so a blocked reCAPTCHA script (ad blocker) cannot break the game.
const VERSION = '10.14.1';
const isLocal = () => ['localhost', '127.0.0.1'].includes(location.hostname);

export async function activateAppCheck(app, siteKey) {
  if (!siteKey) return false;
  try {
    // Local development only: prints a debug token in the console to register under App Check → Apps → Manage debug tokens.
    if (isLocal()) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    const { initializeAppCheck, ReCaptchaV3Provider } = await import(`https://www.gstatic.com/firebasejs/${VERSION}/firebase-app-check.js`);
    initializeAppCheck(app, { provider: new ReCaptchaV3Provider(siteKey), isTokenAutoRefreshEnabled: true });
    return true;
  } catch (e) {
    console.warn('App Check is off (reCAPTCHA blocked or misconfigured); continuing without it.', e);
    return false;
  }
}
