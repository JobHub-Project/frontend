if (requireRolePage('student')) {
  renderNav('../');

  const list = document.getElementById('application-list');
  const search = document.getElementById('q');
  const count = document.getElementById('count');
  const feedback = document.getElementById('feedback');
  let applications = [];
  let selectedStatus = new URLSearchParams(location.search).get('status') || '';

  function statusLabel(status) {
    return ({ pending: 'Pending', reviewed: 'Under review', shortlisted: 'Shortlisted', interview: 'Interview', hired: 'Accepted', accepted: 'Accepted', rejected: 'Rejected', withdrawn: 'Withdrawn' })[status] || status;
  }

  function render() {
    const term = search.value.trim().toLowerCase();
    const rows = applications.filter((app) =>
      (!selectedStatus || (selectedStatus === 'accepted' ? ['accepted', 'hired'].includes(app.status) : app.status === selectedStatus)) &&
      (!term || `${app.title} ${app.company}`.toLowerCase().includes(term))
    );
    count.textContent = `${rows.length} ${rows.length === 1 ? 'application' : 'applications'}`;
    list.innerHTML = rows.length ? rows.map((app) => {
      let schedule = null;
      try { schedule = JSON.parse(localStorage.getItem(`jh_interview_${app.id}`)); } catch (_) {}
      return `
      <article class="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <h2 class="font-extrabold">${esc(localizedJobTitle(app.title))}</h2>
          <p class="mt-1 text-sm text-slate-500">${esc(localizedCompanyName(app.company, app.company_khmer_name))} · Applied ${esc(new Date(app.created_at).toLocaleDateString())}</p>
          <span class="mt-2 inline-flex rounded-full border border-slate-300 px-2.5 py-1 text-xs font-semibold">${esc(statusLabel(app.status))}</span>
          ${schedule ? `<p class="mt-2 rounded border border-blue-200 bg-blue-50 p-2 text-sm text-blue-800"><strong>Interview scheduled:</strong> ${esc(new Date(schedule.date).toLocaleString())} · ${esc(schedule.type)}</p>` : ''}
        </div>
        <div class="flex flex-wrap gap-2">
          <a class="rounded border border-slate-300 px-3 py-2 text-center text-sm font-semibold text-slate-700 no-underline hover:border-blue-400 hover:text-blue-700" href="job.html?id=${encodeURIComponent(app.job_id)}">View Job</a>
          ${!app.is_preview && app.status !== 'withdrawn' && app.status !== 'rejected' ? `<a class="rounded border border-slate-300 px-3 py-2 text-center text-sm font-semibold text-slate-700 no-underline hover:border-blue-400 hover:text-blue-700" href="messages.html?application_id=${encodeURIComponent(app.id)}">Message employer</a>` : ''}
          ${['pending','reviewed','shortlisted','interview'].includes(app.status) ? `<button class="withdraw-application rounded border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50" data-id="${esc(app.id)}" type="button">Withdraw</button>` : ''}
        </div>
      </article>`;
    }).join('')
      : `<div class="rounded-lg border border-slate-200 bg-white p-8 text-center"><h2 class="font-bold">${applications.length ? 'No applications match this filter' : 'No applications yet'}</h2><p class="mt-2 text-sm text-slate-500">${applications.length ? 'Try another filter or search.' : 'Applied jobs will appear here with their status.'}</p><a class="mt-4 inline-block text-sm font-bold text-blue-700" href="jobs.html">Find Jobs</a></div>`;
    document.querySelectorAll('.app-tab').forEach((button) => {
      const active = button.dataset.status === selectedStatus;
      button.classList.toggle('bg-[#123B66]', active);
      button.classList.toggle('text-white', active);
      button.classList.toggle('border', !active);
      button.classList.toggle('border-slate-300', !active);
      button.classList.toggle('bg-white', !active);
    });
  }

  async function loadApplications() {
    const previewApplications = getPreviewApplications();
    try {
      const backendApplications = await api('/applications/me');
      applications = [...previewApplications, ...backendApplications];
      render();
    } catch (error) {
      applications = previewApplications;
      render();
      if (!previewApplications.length) {
        feedback.innerHTML = `<div class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
      }
    }
  }

  document.getElementById('status-tabs').addEventListener('click', (event) => {
    const button = event.target.closest('.app-tab');
    if (!button) return;
    selectedStatus = button.dataset.status;
    render();
  });
  search.addEventListener('input', render);
  list.addEventListener('click', async (event) => {
    const button = event.target.closest('.withdraw-application');
    if (!button || !window.confirm('Withdraw this application? This cannot be undone.')) return;
    button.disabled = true;
    try {
      const application = applications.find((item) => String(item.id) === button.dataset.id);
      if (application?.is_preview) {
        if (!withdrawPreviewApplication(button.dataset.id)) throw new Error('Could not withdraw this preview application.');
      } else {
        await api(`/applications/${encodeURIComponent(button.dataset.id)}/withdraw`, { method: 'POST' });
      }
      if (application) application.status = 'withdrawn';
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Application withdrawn.</p>';
      render();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">${esc(error.message)}</p>`;
      button.disabled = false;
    }
  });
  document.addEventListener('jobhub:languagechange', render);
  loadApplications();
}
