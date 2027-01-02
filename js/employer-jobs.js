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
          <h2 class="font-extrabold">${userText(localizedJobTitle(job.title))}</h2>
          <p class="mt-1 text-sm text-slate-500">${userText(displayJobType(job.job_type))} · ${job.location ? userText(job.location) : localizedLabel('Location not listed')} · ${Number(job.applicants)} applicants</p>
          <span class="mt-2 inline-flex rounded-full border border-slate-300 px-2.5 py-1 text-xs font-semibold">${esc(job.status)}</span>
          ${job.is_featured ? `<span class="mt-2 inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">Featured · until ${esc(new Date(job.featured_until).toLocaleDateString())}</span>` : ''}
          ${job.promotion_status === 'pending' ? '<span class="mt-2 inline-flex rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-900">Promotion payment pending</span>' : ''}
        </div>
        <div class="flex flex-wrap gap-2">
          <a class="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 no-underline" href="employer-applicants.html?job=${encodeURIComponent(job.id)}">Applicants</a>
          <a class="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 no-underline" href="employer-post.html?id=${encodeURIComponent(job.id)}">Edit</a>
          ${job.status === 'open' && !job.is_featured && job.promotion_status !== 'pending' ? `<label class="sr-only" for="promotion-duration-${esc(job.id)}">Promotion duration for ${esc(job.title)}</label><select id="promotion-duration-${esc(job.id)}" class="rounded border border-slate-300 bg-white px-2 py-2 text-sm" data-promotion-duration="${esc(job.id)}"><option value="7">7 days · $5</option><option value="30">30 days · $15</option></select><button class="promote-job rounded border border-amber-300 px-3 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-50" data-promote="${esc(job.id)}" type="button">Promote</button>` : ''}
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
      list.innerHTML = `<div class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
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
    const promote = event.target.closest('.promote-job');
    try {
      if (promote) {
        promote.disabled = true;
        const duration = document.getElementById(`promotion-duration-${promote.dataset.promote}`);
        const result = await api(`/jobs/${encodeURIComponent(promote.dataset.promote)}/promote`, {
          method: 'POST',
          body: { duration_days: Number(duration.value) },
        });
        location.href = result.checkoutUrl;
      } else if (toggle) {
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
      if (promote) promote.disabled = false;
    }
  });

  loadJobs();
}
