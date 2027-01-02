if (requireRolePage('employer')) {
  renderNav('../');

  const form = document.getElementById('company-form');
  const feedback = document.getElementById('feedback');
  const verification = document.getElementById('verification');
  const reason = document.getElementById('verification-reason');
  const photoInput = document.getElementById('profile-picture');
  const photoButton = document.getElementById('upload-profile-photo');
  const photoFeedback = document.getElementById('profile-photo-feedback');
  const photoPreview = document.getElementById('profile-photo');
  const photoPlaceholder = document.getElementById('profile-photo-placeholder');
  const logoInput = document.getElementById('company-logo-input');
  const logoButton = document.getElementById('upload-company-logo');
  const logoFeedback = document.getElementById('company-logo-feedback');
  const logoPreview = document.getElementById('company-logo-preview');
  const logoPlaceholder = document.getElementById('company-logo-placeholder');

  function showCompanyLogo(logoUrl) {
    if (logoUrl) {
      logoPreview.src = logoUrl;
      logoPreview.hidden = false;
      logoPlaceholder.hidden = true;
    } else {
      logoPreview.removeAttribute('src');
      logoPreview.hidden = true;
      logoPlaceholder.hidden = false;
    }
  }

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

  logoInput.addEventListener('change', async () => {
    const file = logoInput.files[0];
    logoFeedback.textContent = '';
    if (!file) return;
    if (!isValidProfilePhoto(file)) {
      logoFeedback.textContent = 'Choose a JPG, PNG, or WEBP image no larger than 5 MB.';
      return;
    }
    try {
      showCompanyLogo(await fileToDataUrl(file));
    } catch (error) {
      logoFeedback.textContent = error.message;
    }
  });

  logoButton.addEventListener('click', async () => {
    const file = logoInput.files[0];
    if (!file || !isValidProfilePhoto(file)) {
      logoFeedback.textContent = 'Choose a JPG, PNG, or WEBP image no larger than 5 MB.';
      return;
    }
    logoButton.disabled = true;
    logoFeedback.textContent = 'Uploading logo…';
    try {
      const body = new FormData();
      body.append('logo', file);
      const result = await api('/companies/me/logo', { method: 'POST', body });
      showCompanyLogo(result.logo_url);
      logoFeedback.textContent = 'Company logo updated.';
      logoInput.value = '';
    } catch (error) {
      logoFeedback.textContent = error.message;
    } finally {
      logoButton.disabled = false;
    }
  });

  async function loadProfilePhoto() {
    showProfilePhoto(session.user?.profile_photo_url);
    if (session.token?.startsWith('frontend-demo-')) return;
    try {
      const profile = await api('/profile/photo');
      showProfilePhoto(profile.profile_photo_url);
      session.set(session.token, { ...session.user, profile_photo_url: profile.profile_photo_url });
    } catch (error) {
      photoFeedback.textContent = error.message;
    }
  }

  async function loadCompany() {
    try {
      const company = await api('/companies/me');
      for (const field of form.elements) {
        if (field.name && company[field.name] !== undefined && company[field.name] !== null) field.value = company[field.name];
      }
      verification.textContent = company.verification_status;
      showCompanyLogo(company.logo_url);
      reason.textContent = company.verification_reason || (company.verification_status === 'pending'
        ? 'An admin will review your company before you can publish jobs.'
        : '');
      const publicProfile = document.getElementById('public-profile');
      publicProfile.href = `company.html?name=${encodeURIComponent(company.name)}`;
      publicProfile.hidden = company.verification_status !== 'verified';
    } catch (error) {
      const publicProfile = document.getElementById('public-profile');
      if (publicProfile) {
        publicProfile.hidden = true;
        publicProfile.removeAttribute('href');
      }
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    delete values.email;
    try {
      const result = await api('/companies/me', { method: 'PUT', body: values });
      feedback.innerHTML = `<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">${esc(result.message)}</p>`;
      await loadCompany();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });

  loadCompany();
  loadProfilePhoto();
}
