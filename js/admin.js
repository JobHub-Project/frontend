if (requireRolePage('admin')) {
  renderAdminShell('dashboard');
  const feedback = document.getElementById('feedback');

  api('/admin/dashboard').then((data) => {
    const renderDashboard = () => {
    const cards = [
      ['Students', data.counts.students],
      ['Companies', data.counts.companies],
      ['Jobs', data.counts.jobs],
      ['Applications', data.counts.applications],
      ['Companies awaiting review', data.counts.pending_companies],
      ['Expired open jobs', data.counts.expired_jobs],
      ['Job reports', JSON.parse(localStorage.getItem('jh_job_reports') || '[]').length],
    ];
    document.getElementById('stats').innerHTML = cards.map(([label, value]) => `
      <article class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <p class="text-sm font-semibold text-slate-500">${esc(label)}</p><p class="mt-2 text-3xl font-extrabold text-[#123B66]">${Number(value) || 0}</p>
      </article>`).join('');
    document.getElementById('registrations').innerHTML = data.registrations.length ? data.registrations.map((user) => `
      <div class="flex items-center justify-between gap-3 py-3"><div class="min-w-0"><p class="truncate text-sm font-bold">${esc(user.name)}</p><p class="text-xs text-slate-500">${esc(user.role)} · ${esc(new Date(user.created_at).toLocaleDateString())}</p></div><span class="rounded-full border border-slate-300 px-2 py-1 text-xs">${esc(user.status)}</span></div>`).join('')
      : '<p class="py-3 text-sm text-slate-500">No registrations yet.</p>';
    document.getElementById('recent-jobs').innerHTML = data.jobs.length ? data.jobs.map((job) => `
      <div class="flex items-center justify-between gap-3 py-3"><div class="min-w-0"><p class="truncate text-sm font-bold">${esc(localizedJobTitle(job.title))}</p><p class="text-xs text-slate-500">${esc(job.company)} · ${esc(new Date(job.created_at).toLocaleDateString())}</p></div><span class="rounded-full border border-slate-300 px-2 py-1 text-xs">${esc(job.status)}</span></div>`).join('')
      : '<p class="py-3 text-sm text-slate-500">No jobs yet.</p>';
    const reports = JSON.parse(localStorage.getItem('jh_job_reports') || '[]');
    document.getElementById('job-reports').innerHTML = reports.length ? reports.slice().reverse().map((report) => `
      <div class="flex flex-wrap items-start justify-between gap-3 py-3">
        <div class="min-w-0"><p class="text-sm font-bold">${esc(report.jobTitle || 'Job #' + report.jobId)}</p><p class="mt-1 text-xs text-slate-500">${esc(report.reason)} · ${esc(new Date(report.createdAt).toLocaleString())}</p>${report.note ? `<p class="mt-2 text-sm text-slate-600">${esc(report.note)}</p>` : ''}</div>
        <button class="resolve-report rounded border border-slate-300 px-3 py-1 text-xs font-semibold" type="button" data-created="${esc(report.createdAt)}">Resolve</button>
      </div>`).join('')
      : '<p class="py-3 text-sm text-slate-500">No suspicious job reports.</p>';
    };
    renderDashboard();
    document.addEventListener('jobhub:languagechange', renderDashboard);
    document.getElementById('job-reports').addEventListener('click', (event) => {
      const button = event.target.closest('.resolve-report');
      if (!button) return;
      const reports = JSON.parse(localStorage.getItem('jh_job_reports') || '[]').filter((report) => report.createdAt !== button.dataset.created);
      localStorage.setItem('jh_job_reports', JSON.stringify(reports));
      renderDashboard();
    });
  }).catch((error) => {
    feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
  });
}
