(() => {
if (!requireRolePage('employer')) return;
renderNav('../');

const msg = document.getElementById('msg');
const STATUSES = ['pending', 'reviewed', 'shortlisted', 'interview', 'rejected', 'accepted'];

function safeCvUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

async function loadStats() {
  const d = await api('/dashboard');
  const by = Object.fromEntries(d.applicationsByStatus.map((s) => [s.status, s.count]));
  const total = Object.values(by).reduce((a, b) => a + b, 0);
  const box = (n, label) => `<div class="col-6 col-md-3"><div class="panel"><div class="stat">${n ?? 0}</div><div class="meta mt-1">${label}</div></div></div>`;
  document.getElementById('stats').innerHTML =
    box(d.jobs.open, 'Open jobs') + box(total, 'Applications') + box(by.shortlisted, 'Shortlisted') + box((Number(by.accepted) || 0) + (Number(by.hired) || 0), 'Accepted');
}

async function loadJobs() {
  const jobs = await api('/jobs/mine');
  document.getElementById('myjobs').innerHTML = jobs.length ? jobs.map((j) => `
    <div class="d-flex justify-content-between align-items-center border-bottom py-2">
      <div><strong>${esc(localizedJobTitle(j.title))}</strong><div class="meta">${j.applicants} applicants · ${esc(j.status)}</div></div>
      <div class="d-flex gap-2">
        <button class="btn btn-sm btn-outline-brand" data-view="${j.id}" data-title="${esc(j.title)}">Applicants</button>
        <a class="btn btn-sm btn-outline-secondary" href="employer-post.html?id=${encodeURIComponent(j.id)}">Edit</a>
        <a class="btn btn-sm btn-outline-secondary" href="employer-applicants.html?job=${encodeURIComponent(j.id)}">All applicants</a>
        ${j.status === 'draft' ? '<span class="btn btn-sm btn-outline-secondary disabled">Awaiting verification</span>' : `<button class="btn btn-sm btn-outline-secondary" data-toggle="${esc(j.id)}" data-status="${esc(j.status)}">${j.status === 'open' ? 'Close' : 'Reopen'}</button>`}
      </div>
    </div>`).join('') : '<p class="meta">You have not posted a job yet. Use “Post a job” to start.</p>';
}
document.addEventListener('jobhub:languagechange', loadJobs);

async function loadApps(jobId, title) {
  document.getElementById('apptitle').textContent = 'Applicants – ' + title;
  const apps = await api('/applications/job/' + jobId);
  document.getElementById('apps').innerHTML = apps.length ? apps.map((a) => `
    <div class="border-bottom py-2">
      <strong>${esc(a.name)}</strong> <span class="meta">${esc(a.email)}</span>
      <div class="my-1">${a.cv_file_available ? `<button type="button" class="btn btn-sm btn-outline-secondary" data-cv="${esc(a.id)}" data-cv-name="${esc(String(a.cv_file_name || 'resume').split(/[\\/]/).pop().replace(/[^a-zA-Z0-9._-]/g, '_'))}">Download CV</button>` : safeCvUrl(a.cv_url) ? `<a href="${esc(safeCvUrl(a.cv_url))}" target="_blank" rel="noopener noreferrer">View CV</a>` : ''}
        <span class="status-${a.status} ms-2">${esc(a.status)}</span></div>
      ${a.cover_letter ? `<div class="meta mb-1">${esc(a.cover_letter)}</div>` : ''}
      <a href="messages.html?application_id=${encodeURIComponent(a.id)}">Message candidate</a>
      <select class="form-select form-select-sm w-auto" data-app="${a.id}" aria-label="Application status">
        ${STATUSES.map((s) => `<option value="${s}" ${s === a.status || (s === 'accepted' && a.status === 'hired') ? 'selected' : ''}>${s}</option>`).join('')}
      </select>
    </div>`).join('') : '<p class="meta">No applications for this job yet.</p>';
  document.getElementById('apps').dataset.job = jobId;
  document.getElementById('apps').dataset.title = title;
}

document.addEventListener('click', async (e) => {
  try {
    if (e.target.dataset.cv) {
      const blob = await apiBlob(`/applications/${encodeURIComponent(e.target.dataset.cv)}/cv`);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = e.target.dataset.cvName || 'resume';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
    if (e.target.dataset.view) await loadApps(e.target.dataset.view, e.target.dataset.title);
    if (e.target.dataset.toggle) {
      const nextStatus = e.target.dataset.status === 'open' ? 'closed' : 'open';
      if (!window.confirm(`${nextStatus === 'closed' ? 'Close' : 'Reopen'} this job?`)) return;
      await api('/jobs/' + e.target.dataset.toggle, { method: 'PUT', body: { status: e.target.dataset.status === 'open' ? 'closed' : 'open' } });
      await Promise.all([loadJobs(), loadStats()]);
    }
  } catch (err) { notice(msg, err.message); }
});

document.addEventListener('change', async (e) => {
  if (!e.target.dataset.app) return;
  try {
    await api(`/applications/${e.target.dataset.app}/status`, { method: 'PATCH', body: { status: e.target.value } });
    notice(msg, 'Status updated.', 'success');
    loadStats();
  } catch (err) { notice(msg, err.message); }
});

document.getElementById('post').onsubmit = async (e) => {
  e.preventDefault();
  const body = Object.fromEntries([...new FormData(e.target)].filter(([, v]) => v !== ''));
  try {
    const result = await api('/jobs', { method: 'POST', body });
    e.target.reset();
    bootstrap.Collapse.getOrCreateInstance('#postBox').hide();
    notice(msg, result.status === 'draft'
      ? 'Job saved as a draft until your company is verified.'
      : 'Job published.', 'success');
    await Promise.all([loadJobs(), loadStats()]);
  } catch (err) { notice(msg, err.message); }
};

document.getElementById('load-starters').addEventListener('click', async (event) => {
  if (!window.confirm('Add the three sample starter jobs to your company?')) return;
  const button = event.currentTarget;
  button.disabled = true;
  try {
    const result = await api('/jobs/starter', { method: 'POST' });
    notice(msg, `${result.created} starter job(s) added as drafts. Review and publish them when ready.`, 'success');
    await Promise.all([loadJobs(), loadStats()]);
  } catch (err) {
    notice(msg, err.message);
  } finally {
    button.disabled = false;
  }
});

Promise.all([loadStats(), loadJobs()]).catch((err) => notice(msg, err.message));
})();
