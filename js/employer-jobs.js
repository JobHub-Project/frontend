if (requireRolePage('employer')) {
  renderNav('../');

  const list = document.getElementById('job-list');
  const feedback = document.getElementById('feedback');
  const search = document.getElementById('q');
  let jobs = [];
  let selectedStatus = '';

  function render() {
    const term = search.value.trim().toLowerCase();
    const rows = jobs.filter((job) =>
      (!selectedStatus || job.status === selectedStatus) &&
      (!term || job.title.toLowerCase().includes(term))
    );
    list.innerHTML = rows.length ? rows.map((job) => `
      <article class="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div class="min-w-[220px] flex-1">
          <h2 class="font-extrabold">${esc(localizedJobTitle(job.title))}</h2>
          <p class="mt-1 text-sm text-slate-500">${esc(String(job.job_type).replace(/-/g, ' '))} · ${esc(job.location || 'Location not listed')} · ${Number(job.applicants)} applicants</p>
          <span class="mt-2 inline-flex rounded-full border border-slate-300 px-2.5 py-1 text-xs font-semibold">${esc(job.status)}</span>
        </div>
        <div class="flex flex-wrap gap-2">
          <a class="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 no-underline" href="employer-applicants.html?job=${encodeURIComponent(job.id)}">Applicants</a>
          <a class="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 no-underline" href="employer-post.html?id=${encodeURIComponent(job.id)}">Edit</a>
          ${job.status === 'draft' ? '' : `<button class="toggle-job rounded border border-slate-300 px-3 py-2 text-sm font-semibold" data-id="${esc(job.id)}" data-status="${job.status}" type="button">${job.status === 'open' ? 'Close' : 'Reopen'}</button>`}
          <button class="delete-job rounded border border-red-200 px-3 py-2 text-sm font-semibold text-red-700" data-id="${esc(job.id)}" data-title="${esc(job.title)}" type="button">Delete</button>
        </div>
      </article>`).join('')
      : '<div class="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">No jobs match this view. Post a job to start receiving applications.</div>';
    document.querySelectorAll('.job-tab').forEach((button) => {
      const active = button.dataset.status === selectedStatus;
      button.classList.toggle('bg-[#123B66]', active);
      button.classList.toggle('text-white', active);
      button.classList.toggle('border', !active);
      button.classList.toggle('border-slate-300', !active);
      button.classList.toggle('bg-white', !active);
    });
  }

  async function loadJobs() {
    try {
      jobs = await api('/jobs/mine');
      render();
    } catch (error) {
      if (!/failed to fetch|load failed|network/i.test(error.message)) {
        list.innerHTML = `<div class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
        return;
      }
      try { jobs = JSON.parse(localStorage.getItem('jh_frontend_demo_jobs')) || []; }
      catch { jobs = []; }
      render();
    }
  }

  document.getElementById('status-tabs').addEventListener('click', (event) => {
    const button = event.target.closest('.job-tab');
    if (!button) return;
    selectedStatus = button.dataset.status;
    render();
  });
  search.addEventListener('input', render);
  document.addEventListener('jobhub:languagechange', render);
  list.addEventListener('click', async (event) => {
    const toggle = event.target.closest('.toggle-job');
    const remove = event.target.closest('.delete-job');
    try {
      if (toggle) {
        await api(`/jobs/${encodeURIComponent(toggle.dataset.id)}`, {
          method: 'PUT',
          body: { status: toggle.dataset.status === 'open' ? 'closed' : 'open' },
        });
        await loadJobs();
      } else if (remove && window.confirm(`Delete “${remove.dataset.title}” and its applications? This cannot be undone.`)) {
        await api(`/jobs/${encodeURIComponent(remove.dataset.id)}`, { method: 'DELETE' });
        feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Job deleted.</p>';
        await loadJobs();
      }
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });

  loadJobs();
}
