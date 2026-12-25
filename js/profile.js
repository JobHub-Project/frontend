if (requireRolePage('seeker')) {
  renderNav('../');

  const form = document.getElementById('profile-form');
  const feedback = document.getElementById('feedback');
  const cvState = document.getElementById('cv-state');
  const profileFields = [
    'name', 'phone', 'location', 'school', 'major', 'graduation_year', 'bio',
    'portfolio_url', 'cv_url', 'education', 'skills', 'experience',
  ];

  function updateCompletion() {
    const completed = profileFields.filter((name) => String(form.elements[name].value || '').trim()).length;
    const percent = Math.round(completed / profileFields.length * 100);
    const bar = document.getElementById('completion-bar');
    bar.style.width = `${percent}%`;
    bar.parentElement.setAttribute('aria-valuenow', String(percent));
    document.getElementById('completion-text').textContent = `${percent}% complete`;
  }

  async function loadProfile() {
    try {
      const profile = await api('/profile');
      for (const field of ['email', ...profileFields]) {
        form.elements[field].value = profile[field] ?? '';
      }
      cvState.textContent = profile.cv_url ? 'CV link saved to your profile.' : 'No CV link saved yet.';
      session.set(session.token, { ...session.user, name: profile.name, email: profile.email });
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
      cvState.textContent = values.cv_url ? 'CV link saved to your profile.' : 'No CV link saved yet.';
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Profile updated.</p>';
      renderNav('../');
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });

  form.addEventListener('input', updateCompletion);
  loadProfile();
}
