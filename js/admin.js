if (requireRolePage('admin')) {
  renderAdminShell('dashboard');
  const feedback = document.getElementById('feedback');
  const reportList = document.getElementById('job-reports');
  let dashboard;

  function renderDashboard() {
    if (!dashboard) return;
    const cards = [
      ['Students', dashboard.counts.students],
      ['Companies', dashboard.counts.companies],
      ['Jobs', dashboard.counts.jobs],
      ['Applications', dashboard.counts.applications],
      ['Companies awaiting review', dashboard.counts.pending_companies],
      ['Expired open jobs', dashboard.counts.expired_jobs],
      ['Job reports', dashboard.counts.pending_reports],
    ];
    document.getElementById('stats').innerHTML = cards.map(([label, value]) => `
      <article class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <p class="text-sm font-semibold text-slate-500">${esc(label)}</p><p class="mt-2 text-3xl font-extrabold text-[#123B66]">${Number(value) || 0}</p>
      </article>`).join('');
    document.getElementById('registrations').innerHTML = dashboard.registrations.length ? dashboard.registrations.map((user) => `
      <div class="flex items-center justify-between gap-3 py-3"><div class="min-w-0"><p class="truncate text-sm font-bold">${esc(user.name)}</p><p class="text-xs text-slate-500">${esc(user.role)} · ${esc(new Date(user.created_at).toLocaleDateString())}</p></div><span class="rounded-full border border-slate-300 px-2 py-1 text-xs">${esc(user.status)}</span></div>`).join('')
      : '<p class="py-3 text-sm text-slate-500">No registrations yet.</p>';
    document.getElementById('recent-jobs').innerHTML = dashboard.jobs.length ? dashboard.jobs.map((job) => `
      <div class="flex items-center justify-between gap-3 py-3"><div class="min-w-0"><p class="truncate text-sm font-bold">${esc(localizedJobTitle(job.title))}</p><p class="text-xs text-slate-500">${esc(job.company)} · ${esc(new Date(job.created_at).toLocaleDateString())}</p></div><span class="rounded-full border border-slate-300 px-2 py-1 text-xs">${esc(job.status)}</span></div>`).join('')
      : '<p class="py-3 text-sm text-slate-500">No jobs yet.</p>';
    reportList.innerHTML = dashboard.reports.length ? dashboard.reports.map((report) => `
      <div class="flex flex-wrap items-start justify-between gap-3 py-3">
        <div class="min-w-0"><p class="text-sm font-bold">${esc(report.job_title || 'Job #' + report.job_id)}</p><p class="mt-1 text-xs text-slate-500">${esc(report.reason)} · ${esc(new Date(report.created_at).toLocaleString())}</p>${report.note ? `<p class="mt-2 text-sm text-slate-600">${esc(report.note)}</p>` : ''}</div>
        <button class="resolve-report rounded border border-slate-300 px-3 py-1 text-xs font-semibold" type="button" data-id="${esc(report.id)}">Resolve</button>
      </div>`).join('')
      : '<p class="py-3 text-sm text-slate-500">No suspicious job reports.</p>';
  }

  async function loadDashboard() {
    try {
      dashboard = await api('/admin/dashboard');
      renderDashboard();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  }

  reportList.addEventListener('click', async (event) => {
    const button = event.target.closest('.resolve-report');
    if (!button) return;
    button.disabled = true;
    try {
      await api(`/admin/reports/${encodeURIComponent(button.dataset.id)}/status`, {
        method: 'PATCH',
        body: { status: 'resolved' },
      });
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Job report resolved.</p>';
      await loadDashboard();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
      button.disabled = false;
    }
  });
  document.addEventListener('jobhub:languagechange', renderDashboard);
  loadDashboard();
}
