if (requireRolePage('employer')) {
  renderNav('../');

  const form = document.getElementById('company-form');
  const feedback = document.getElementById('feedback');
  const verification = document.getElementById('verification');
  const reason = document.getElementById('verification-reason');

  async function loadCompany() {
    try {
      const company = await api('/companies/me');
      for (const field of form.elements) {
        if (field.name && company[field.name] !== undefined && company[field.name] !== null) field.value = company[field.name];
      }
      verification.textContent = company.verification_status;
      reason.textContent = company.verification_reason || (company.verification_status === 'pending'
        ? 'An admin will review your company before you can publish jobs.'
        : '');
      const publicProfile = document.getElementById('public-profile');
      publicProfile.href = `company.html?name=${encodeURIComponent(company.name)}`;
      publicProfile.hidden = company.verification_status !== 'verified';
    } catch (error) {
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
}
