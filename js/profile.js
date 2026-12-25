if (requireRolePage('student')) {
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
