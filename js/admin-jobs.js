if (requireRolePage('admin')) {
  renderAdminShell('jobs');
  const query = document.getElementById('q');
  const status = document.getElementById('status');
  const list = document.getElementById('job-list');
  const feedback = document.getElementById('feedback');
  let page = 1;

  async function load() {
    list.innerHTML = '<p class="text-sm text-slate-500">Loading jobs…</p>';
    try {
      const params = new URLSearchParams({ q: query.value.trim(), status: status.value, page, limit: 20 });
      const data = await api(`/admin/jobs?${params}`);
      document.getElementById('page').textContent = `Page ${data.page} · ${data.jobs.length} jobs`;
      document.getElementById('previous').disabled = page <= 1;
      document.getElementById('next').disabled = data.jobs.length < data.limit;
      list.innerHTML = data.jobs.length ? data.jobs.map((job) => `
        <article class="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div class="min-w-[220px] flex-1"><h2 class="font-extrabold">${userText(localizedJobTitle(job.title))}</h2><p class="mt-1 text-sm text-slate-500">${userText(job.company)} · ${Number(job.applicants)} applicants${job.deadline ? ' · deadline ' + esc(new Date(job.deadline).toLocaleDateString()) : ''}</p><span class="mt-2 inline-flex rounded-full border border-slate-300 px-2.5 py-1 text-xs font-semibold">${esc(job.status)}</span></div>
          <div class="flex flex-wrap gap-2">
            <a class="inline-flex items-center rounded border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50" href="job.html?id=${encodeURIComponent(job.id)}">View job details</a>
            ${job.status !== 'removed' ? `<button class="job-action rounded border border-slate-300 px-3 py-2 text-sm font-semibold" data-id="${esc(job.id)}" data-status="${job.status === 'open' ? 'closed' : 'open'}">${job.status === 'open' ? 'Close job' : 'Reopen job'}</button><button class="job-action rounded border border-red-200 px-3 py-2 text-sm font-semibold text-red-700" data-id="${esc(job.id)}" data-status="removed">Remove</button>` : ''}
          </div>
        </article>`).join('') : '<p class="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">No jobs found.</p>';
    } catch (error) {
      list.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}</p>`;
    }
  }

  document.getElementById('search').addEventListener('click', () => { page = 1; load(); });
  query.addEventListener('keydown', (event) => { if (event.key === 'Enter') { page = 1; load(); } });
  document.getElementById('previous').addEventListener('click', () => { if (page > 1) { page -= 1; load(); } });
  document.getElementById('next').addEventListener('click', () => { page += 1; load(); });
  document.addEventListener('jobhub:languagechange', load);
  list.addEventListener('click', async (event) => {
    const button = event.target.closest('.job-action');
    if (!button) return;
    const reason = button.dataset.status === 'removed' ? window.prompt('Reason for removing this job:') : '';
    if (button.dataset.status === 'removed' && !reason?.trim()) return;
    const action = button.dataset.status === 'removed'
      ? 'Remove this job? This cannot be undone.'
      : `${button.dataset.status === 'closed' ? 'Close' : 'Reopen'} this job?`;
    if (!window.confirm(action)) return;
    try {
      const result = await api(`/admin/jobs/${encodeURIComponent(button.dataset.id)}/status`, {
        method: 'PATCH',
        body: { status: button.dataset.status, reason: reason || '' },
      });
      feedback.innerHTML = `<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">${esc(result.message)}</p>`;
      await load();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });
  load();
}
