if (requireRolePage('student')) {
  renderNav('../');
  api('/billing/subscriptions/me').then(({ subscription }) => {
    const isPro = subscription.status === 'active' &&
      ['premium', 'premium-yearly'].includes(subscription.plan_code);
    document.getElementById('pro-badge').hidden = !isPro;
  }).catch((error) => {
    document.getElementById('feedback').innerHTML =
      `<p class="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800" role="status">Membership status could not be loaded: ${esc(error.message)}</p>`;
  });

  const form = document.getElementById('profile-form');
  const feedback = document.getElementById('feedback');
  const cvState = document.getElementById('cv-state');
  const photoInput = document.getElementById('profile-picture');
  const photoButton = document.getElementById('upload-profile-photo');
  const photoFeedback = document.getElementById('profile-photo-feedback');
  const photoPreview = document.getElementById('profile-photo');
  const photoPlaceholder = document.getElementById('profile-photo-placeholder');
  const cvFileInput = document.getElementById('cv-file');
  const cvUploadButton = document.getElementById('upload-cv-file');
  const cvUploadFeedback = document.getElementById('cv-upload-feedback');
  let hasUploadedCv = false;
  const profileFields = [
    'name', 'phone', 'location', 'school', 'major', 'graduation_year', 'bio',
    'portfolio_url', 'cv_url', 'education', 'skills', 'experience',
  ];

  function showProfilePhoto(photoUrl) {
    if (photoUrl) {
      photoPreview.src = profilePhotoSource(photoUrl);
      photoPreview.hidden = false;
      photoPlaceholder.hidden = true;
    } else {
      photoPreview.removeAttribute('src');
      photoPreview.hidden = true;
      photoPlaceholder.hidden = false;
    }
  }

  photoInput.addEventListener('change', async () => {
    const file = photoInput.files[0];
    photoFeedback.textContent = '';
    if (!file) return;
    if (!isValidProfilePhoto(file)) {
      photoFeedback.textContent = 'Choose a JPG, PNG, or WEBP image no larger than 5 MB.';
      return;
    }
    try {
      photoPreview.src = await fileToDataUrl(file);
      photoPreview.hidden = false;
      photoPlaceholder.hidden = true;
    } catch (error) {
      photoFeedback.textContent = error.message;
    }
  });

  photoButton.addEventListener('click', async () => {
    const file = photoInput.files[0];
    if (!file || !isValidProfilePhoto(file)) {
      photoFeedback.textContent = 'Choose a JPG, PNG, or WEBP image no larger than 5 MB.';
      return;
    }
    photoButton.disabled = true;
    photoFeedback.textContent = 'Uploading photo…';
    try {
      const profilePhotoUrl = await uploadProfilePhoto(file);
      showProfilePhoto(profilePhotoUrl);
      session.set(session.token, { ...session.user, profile_photo_url: profilePhotoUrl });
      photoFeedback.textContent = 'Profile photo updated.';
      photoInput.value = '';
    } catch (error) {
      photoFeedback.textContent = error.message;
    } finally {
      photoButton.disabled = false;
    }
  });

  cvUploadButton.addEventListener('click', async () => {
    const file = cvFileInput.files[0];
    if (!file || file.size > 5 * 1024 * 1024 || !/\.(pdf|doc|docx)$/i.test(file.name)) {
      cvUploadFeedback.className = 'mt-2 text-xs text-red-700';
      cvUploadFeedback.textContent = 'Choose a PDF, DOC, or DOCX file no larger than 5 MB.';
      return;
    }
    cvUploadButton.disabled = true;
    cvUploadFeedback.className = 'mt-2 text-xs text-slate-600';
    cvUploadFeedback.textContent = 'Uploading CV…';
    try {
      const body = new FormData();
      body.append('cv', file);
      const result = await api('/profile/cv', { method: 'POST', body });
      hasUploadedCv = true;
      cvUploadFeedback.className = 'mt-2 text-xs text-emerald-700';
      cvUploadFeedback.innerHTML = `Uploaded: ${userText(result.cv_file_name)}`;
      cvState.textContent = 'CV file uploaded and saved to your profile.';
      cvFileInput.value = '';
    } catch (error) {
      cvUploadFeedback.className = 'mt-2 text-xs text-red-700';
      cvUploadFeedback.textContent = error.message;
    } finally {
      cvUploadButton.disabled = false;
    }
  });

  function updateCompletion() {
    const completed = profileFields.filter((name) => String(form.elements[name].value || '').trim()).length;
    const percent = Math.round(completed / profileFields.length * 100);
    const bar = document.getElementById('completion-bar');
    bar.style.width = `${percent}%`;
    bar.parentElement.setAttribute('aria-valuenow', String(percent));
    document.getElementById('completion-text').textContent = `${percent}% complete`;
    updateReadiness();
  }

  function updateReadiness() {
    const value = (name) => String(form.elements[name]?.value || '').trim();
    const checks = [
      { key: 'education', weight: 15, label: 'Add your education details' },
      { key: 'skills', weight: 20, label: 'Add relevant skills' },
      { key: 'experience', weight: 15, label: 'Describe your experience' },
      { key: 'cv_url', weight: 20, label: 'Add a CV or resume link' },
      { key: 'school', weight: 10, label: 'Add your school or university' },
      { key: 'major', weight: 10, label: 'Add your major or field of study' },
      { key: 'bio', weight: 10, label: 'Write a short professional bio' },
    ];
    const score = checks.reduce((total, check) => total + (value(check.key) ? check.weight : 0), 0);
    const scoreElement = document.getElementById('readiness-score');
    scoreElement.textContent = String(score);
    scoreElement.style.borderColor = score >= 80 ? '#86EFAC' : score >= 50 ? '#93C5FD' : '#CBD5E1';
    document.getElementById('readiness-label').textContent = score >= 80 ? 'Well prepared' : score >= 50 ? 'Getting ready' : 'Needs improvement';
    const suggestions = checks.filter((check) => !value(check.key)).map((check) => `<p>• ${esc(check.label)}</p>`).slice(0, 4);
    document.getElementById('readiness-suggestions').innerHTML = suggestions.length
      ? suggestions.join('')
      : '<p>• Your core profile information is complete.</p>';
  }

  async function loadProfile() {
    try {
      const profile = await api('/profile');
      for (const field of ['email', ...profileFields]) {
        form.elements[field].value = profile[field] ?? '';
      }
      showProfilePhoto(profile.profile_photo_url);
      hasUploadedCv = Boolean(profile.cv_file_available);
      cvState.textContent = hasUploadedCv
        ? 'CV file uploaded and saved to your profile.'
        : profile.cv_url ? 'CV link saved to your profile.' : 'No CV uploaded or linked yet.';
      session.set(session.token, {
        ...session.user,
        name: profile.name,
        email: profile.email,
        profile_photo_url: profile.profile_photo_url,
      });
      updateCompletion();
    } catch (error) {
      feedback.innerHTML = `<div class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    delete values.email;
    values.graduation_year = values.graduation_year || null;
    try {
      await api('/profile', { method: 'PUT', body: values });
      session.set(session.token, { ...session.user, name: values.name });
      cvState.textContent = hasUploadedCv
        ? 'CV file uploaded and saved to your profile.'
        : values.cv_url ? 'CV link saved to your profile.' : 'No CV uploaded or linked yet.';
      updateReadiness();
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Profile updated.</p>';
      renderNav('../');
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });

  form.addEventListener('input', updateCompletion);
  loadProfile();
}
