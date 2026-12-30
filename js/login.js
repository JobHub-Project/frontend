renderNav('../');

const form = document.getElementById('form');
const msg = document.getElementById('msg');
const submit = document.getElementById('submit');
const googleButtonContainer = document.getElementById('google-button-container');
const googleSignInButton = document.getElementById('google-sign-in');
const googleStatus = document.getElementById('google-status');
const googleProfilePanel = document.getElementById('google-profile-panel');
const googleProfileForm = document.getElementById('google-profile-form');
const googleProfileSubmit = document.getElementById('google-profile-submit');
const googleIdentity = document.getElementById('google-identity');
let googleSignInEnabled = false;
let pendingGoogleCredential = '';

function completeSignIn(result) {
  const { token, user } = result;
  if (!token || !user) throw new Error('Sign-in response was incomplete.');

  session.set(token, user);
  const next = new URLSearchParams(location.search).get('next');
  const destination = next && next.startsWith('/') && !next.startsWith('//')
    ? next
    : user.role === 'employer' ? 'employer.html'
      : user.role === 'admin' ? 'admin.html' : 'student.html';
  location.replace(destination);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  try {
    const body = Object.fromEntries(new FormData(form));
    const result = await api('/auth/login', { method: 'POST', body });
    completeSignIn(result);
  } catch (error) {
    notice(msg, error.message);
    submit.disabled = false;
  }
});

async function signInWithGoogle(credential, profile = {}) {
  try {
    const result = await api('/auth/google', {
      method: 'POST',
      body: { credential, ...profile },
    });
    if (result.registrationRequired) {
      pendingGoogleCredential = credential;
      googleIdentity.textContent = `${result.profile.name} · ${result.profile.email}`;
      googleProfilePanel.hidden = false;
      googleButtonContainer.hidden = true;
      googleStatus.textContent = '';
      googleProfileForm.querySelector('input').focus();
      return;
    }
    completeSignIn(result);
  } catch (error) {
    notice(msg, error.message);
  }
}

googleSignInButton.addEventListener('click', () => {
  if (!googleSignInEnabled) {
    googleStatus.textContent = 'Google sign-in is not set up yet. Add a Google OAuth Web Client ID to the backend configuration.';
  }
});

googleProfileForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!pendingGoogleCredential) {
    notice(msg, 'Please start Google sign-in again.');
    googleProfilePanel.hidden = true;
    googleButtonContainer.hidden = false;
    return;
  }

  googleProfileSubmit.disabled = true;
  const profile = Object.fromEntries(new FormData(googleProfileForm));
  try {
    const result = await api('/auth/google', {
      method: 'POST',
      body: { credential: pendingGoogleCredential, ...profile },
    });
    completeSignIn(result);
  } catch (error) {
    notice(msg, error.message);
    googleProfileSubmit.disabled = false;
  }
});

document.getElementById('google-profile-cancel').addEventListener('click', () => {
  pendingGoogleCredential = '';
  googleProfileForm.reset();
  googleProfilePanel.hidden = true;
  googleButtonContainer.hidden = false;
  googleStatus.textContent = '';
});

function loadGoogleIdentityServices() {
  if (window.google?.accounts?.id) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Google sign-in could not be loaded. Check your connection and try again.'));
    document.head.append(script);
  });
}

async function initializeGoogleSignIn() {
  try {
    const config = await api('/auth/google/config');
    if (!config.enabled || !config.clientId) {
      googleStatus.textContent = 'Google sign-in is not set up yet. Add a Google OAuth Web Client ID to the backend configuration.';
      return;
    }

    await loadGoogleIdentityServices();
    if (!window.google?.accounts?.id) {
      throw new Error('Google sign-in could not be initialized. Please try again later.');
    }

    google.accounts.id.initialize({
      client_id: config.clientId,
      callback: ({ credential }) => {
        if (!credential) {
          notice(msg, 'Google did not return a sign-in credential. Please try again.');
          return;
        }
        signInWithGoogle(credential);
      },
    });
    googleButtonContainer.replaceChildren();
    google.accounts.id.renderButton(googleButtonContainer, {
      theme: 'outline',
      size: 'large',
      text: 'continue_with',
      shape: 'rectangular',
      width: Math.min(400, Math.floor(googleButtonContainer.getBoundingClientRect().width)),
    });
    googleSignInEnabled = true;
    googleStatus.textContent = '';
  } catch (error) {
    googleStatus.textContent = `Google sign-in is unavailable: ${error.message}`;
  }
}

initializeGoogleSignIn();
