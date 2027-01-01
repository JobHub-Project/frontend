const form = document.getElementById('employer-register-form');
const feedback = document.getElementById('feedback');
const submit = document.getElementById('submit');
const requiredIds = ['companyName', 'contactName', 'email', 'phone', 'password', 'confirmPassword', 'industry', 'address', 'description', 'terms', 'privacy'];
renderNav('../');

form.addEventListener('click', (event) => {
  const toggle = event.target.closest('.registration-password-toggle');
  if (!toggle) return;

  const input = document.getElementById(toggle.getAttribute('aria-controls'));
  const isVisible = input.type === 'text';
  input.type = isVisible ? 'password' : 'text';
  toggle.setAttribute('aria-label', `${isVisible ? 'Show' : 'Hide'} ${input.id === 'confirmPassword' ? 'confirm password' : 'password'}`);
  toggle.setAttribute('aria-pressed', String(!isVisible));
  toggle.classList.toggle('is-visible', !isVisible);
});

function showError(id, message) {
  const field = document.getElementById(id);
  const error = document.getElementById(`${id}-error`);
  error.textContent = message;
  error.hidden = !message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
}

function clearErrors() {
  requiredIds.concat('website', 'logo', 'profilePicture').forEach((id) => showError(id, ''));
  feedback.innerHTML = '';
}

function validate() {
  clearErrors();
  let valid = true;
  const values = Object.fromEntries(new FormData(form).entries());
  const password = values.password || '';
  const email = values.email || '';

  requiredIds.forEach((id) => {
    const value = id === 'terms' || id === 'privacy' ? document.getElementById(id).checked : String(values[id] || '').trim();
    if (!value) {
      showError(id, id === 'terms' ? 'Please agree to the Terms of Service.' : id === 'privacy' ? 'Please agree to the Privacy Policy.' : 'This field is required.');
      valid = false;
    }
  });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('email', 'Enter a valid email address.');
    valid = false;
  }
  if (password && !/(?=.*\d).{8,}/.test(password)) {
    showError('password', 'Use at least 8 characters and include a number.');
    valid = false;
  }
  if (values.confirmPassword && values.confirmPassword !== password) {
    showError('confirmPassword', 'Passwords do not match.');
    valid = false;
  }
  if (values.website) {
    try {
      const url = new URL(values.website);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
    } catch {
      showError('website', 'Enter a valid http or https URL.');
      valid = false;
    }
  }
  const logo = form.elements.logo.files[0];
  if (logo && (logo.size > 5 * 1024 * 1024 || !/\.(jpg|jpeg|png|webp)$/i.test(logo.name))) {
    showError('logo', 'Upload a JPG, PNG, or WEBP file no larger than 5 MB.');
    valid = false;
  }
  const profilePicture = form.elements.profilePicture.files[0];
  if (profilePicture && (profilePicture.size > 5 * 1024 * 1024 || !/\.(jpg|jpeg|png|webp)$/i.test(profilePicture.name))) {
    showError('profilePicture', 'Upload a JPG, PNG, or WEBP image no larger than 5 MB.');
    valid = false;
  }
  return valid;
}

form.addEventListener('input', (event) => {
  if (requiredIds.includes(event.target.id) || event.target.id === 'website' || event.target.id === 'logo' || event.target.id === 'profilePicture') showError(event.target.id, '');
});

form.elements.profilePicture.addEventListener('change', async () => {
  const file = form.elements.profilePicture.files[0];
  const preview = document.getElementById('profile-photo-preview');
  showError('profilePicture', '');
  if (!file) {
    preview.hidden = true;
    preview.removeAttribute('src');
    return;
  }
  if (file.size > 5 * 1024 * 1024 || !/\.(jpg|jpeg|png|webp)$/i.test(file.name)) {
    showError('profilePicture', 'Upload a JPG, PNG, or WEBP image no larger than 5 MB.');
    preview.hidden = true;
    return;
  }
  try {
    preview.src = await fileToDataUrl(file);
    preview.hidden = false;
  } catch (error) {
    showError('profilePicture', error.message);
  }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!validate()) return;

  const data = new FormData(form);
  data.set('role', 'employer');
  data.set('termsAccepted', document.getElementById('terms').checked ? 'true' : 'false');
  data.set('privacyAccepted', document.getElementById('privacy').checked ? 'true' : 'false');
  const profilePicture = form.elements.profilePicture.files[0];
  data.delete('profilePicture');
  const body = {
    name: data.get('contactName'),
    email: data.get('email'),
    phone: data.get('phone'),
    password: data.get('password'),
    confirmPassword: data.get('confirmPassword'),
    companyName: data.get('companyName'),
    website: data.get('website'),
    industry: data.get('industry'),
    companyLocation: data.get('address'),
    description: data.get('description'),
    role: 'employer',
    termsAccepted: true,
    privacyAccepted: true,
  };
  submit.disabled = true;
  try {
    let result;
    try {
      result = await api('/auth/register', { method: 'POST', body: data });
    } catch (error) {
      if (!/failed to fetch|load failed|network/i.test(error.message)) throw error;
      result = frontendDemoRegister({
        ...body,
        profile_photo_url: profilePicture ? await fileToDataUrl(profilePicture) : '',
      });
      feedback.innerHTML = '<p class="registration-feedback registration-feedback-warning">Frontend demo account created. This account is stored only in this browser.</p>';
    }
    session.set(result.token, result.user);
    if (profilePicture && !result.token?.startsWith('frontend-demo-')) {
      try {
        const profilePhotoUrl = await uploadProfilePhoto(profilePicture);
        session.set(result.token, { ...result.user, profile_photo_url: profilePhotoUrl });
      } catch (photoError) {
        feedback.innerHTML = `<p class="registration-feedback registration-feedback-warning">Account created, but the profile photo could not be uploaded: ${esc(photoError.message)}</p>`;
      }
    }
    if (!feedback.innerHTML) feedback.innerHTML = '<p class="registration-feedback registration-feedback-success">Account created. Redirecting to your dashboard…</p>';
    window.setTimeout(() => location.replace('employer.html'), 650);
  } catch (error) {
    submit.disabled = false;
    if (/email already registered/i.test(error.message)) showError('email', 'This email is already registered. Sign in instead.');
    else feedback.innerHTML = `<p class="registration-feedback registration-feedback-error">${esc(error.message)}</p>`;
  }
});
