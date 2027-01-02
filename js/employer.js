(() => {
if (!requireRolePage('employer')) return;
renderNav('../');

const msg = document.getElementById('msg');
const postBox = document.getElementById('postBox');
const togglePost = document.getElementById('toggle-post');
const STATUSES = ['pending', 'reviewed', 'shortlisted', 'interview', 'rejected', 'accepted'];

togglePost.addEventListener('click', () => {
  const isHidden = postBox.hidden;
  postBox.hidden = !isHidden;
  togglePost.setAttribute('aria-expanded', String(isHidden));
});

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
  const box = (n, label) => `<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div class="text-3xl font-extrabold text-slate-900">${n ?? 0}</div><div class="mt-1 text-sm text-slate-500">${label}</div></div>`;
  const basicStats = box(d.jobs.open, 'Open jobs') + box(total, 'Applications');
  const premiumStats = box(by.shortlisted, 'Shortlisted') + box((Number(by.accepted) || 0) + (Number(by.hired) || 0), 'Accepted');
  document.getElementById('stats').innerHTML = basicStats +
    (d.advancedAnalyticsAvailable
      ? premiumStats
      : '<a class="rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm font-semibold text-blue-800 no-underline" href="plans.html">Upgrade to Employer Premium for recruitment analytics.</a>');
}

async function loadMembership() {
  const summary = document.getElementById('membership-summary');
  try {
    const { subscription } = await api('/billing/subscriptions/me');
    const isPremium = subscription.status === 'active' && subscription.plan_code === 'business';
    const periodEnd = subscription.current_period_end ? new Date(subscription.current_period_end) : null;
    const expires = periodEnd && !Number.isNaN(periodEnd.getTime())
      ? periodEnd.toLocaleDateString()
      : null;
    const features = isPremium && Array.isArray(subscription.features) ? subscription.features : [];
    summary.innerHTML = `
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-lg font-extrabold">${esc(subscription.plan_name || (isPremium ? 'Employer Premium' : 'Free Employer'))}</h2>
            ${isPremium ? '<span class="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-bold text-violet-800">Employer Premium</span>' : ''}
            <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">${esc(subscription.status || 'active')}</span>
          </div>
          ${expires ? `<p class="mt-1 text-sm text-slate-600">Membership expires ${esc(expires)}</p>` : ''}
          ${subscription.activation_source === 'admin_demo_grant'
            ? '<p class="mt-1 text-xs font-semibold text-blue-700">School demo membership · not a payment</p>'
            : ''}
        </div>
        <a class="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 no-underline hover:bg-slate-50" href="plans.html">Manage membership</a>
      </div>
      ${features.length
        ? `<ul class="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">${features.map((feature) => `<li class="rounded bg-slate-50 px-3 py-2">${userText(feature)}</li>`).join('')}</ul>`
        : ''}`;
  } catch (error) {
    summary.innerHTML = `<p class="text-sm text-amber-800" role="status">Membership status could not be loaded: ${esc(error.message)}</p>`;
  }
}

async function loadJobs() {
  const jobs = await api('/jobs/mine');
  document.getElementById('myjobs').innerHTML = jobs.length ? jobs.map((j) => `
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 py-3 last:border-b-0">
      <div><strong class="text-slate-900">${userText(localizedJobTitle(j.title))}</strong><div class="text-xs text-slate-500">${j.applicants} applicants · ${esc(j.status)}</div></div>
      <div class="flex flex-wrap gap-2">
        <button class="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100" data-view="${j.id}" data-title="${esc(j.title)}" type="button">Applicants</button>
        <a class="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 no-underline hover:bg-slate-50" href="employer-post.html?id=${encodeURIComponent(j.id)}">Edit</a>
        <a class="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 no-underline hover:bg-slate-50" href="employer-applicants.html?job=${encodeURIComponent(j.id)}">All applicants</a>
        ${j.status === 'draft' ? '<span class="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-400">Awaiting verification</span>' : `<button class="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50" data-toggle="${esc(j.id)}" data-status="${esc(j.status)}" type="button">${j.status === 'open' ? 'Close' : 'Reopen'}</button>`}
      </div>
    </div>`).join('') : '<p class="text-sm text-slate-500">You have not posted a job yet. Use “Post a job” to start.</p>';
}
document.addEventListener('jobhub:languagechange', loadJobs);

async function loadApps(jobId, title) {
  document.getElementById('apptitle').textContent = 'Applicants – ' + title;
  const apps = await api('/applications/job/' + jobId);
  document.getElementById('apps').innerHTML = apps.length ? apps.map((a) => `
    <div class="border-b border-slate-100 py-3 last:border-b-0">
      <strong class="text-slate-900">${userText(a.name)}</strong> <span class="text-xs text-slate-500">${userText(a.email)}</span>
      <div class="my-1.5 flex flex-wrap items-center gap-2">
        ${a.cv_file_available ? `<button type="button" class="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50" data-cv="${esc(a.id)}" data-cv-name="${esc(String(a.cv_file_name || 'resume').split(/[\\/]/).pop().replace(/[^a-zA-Z0-9._-]/g, '_'))}">Download CV</button>` : safeCvUrl(a.cv_url) ? `<a class="text-xs font-semibold text-blue-700 hover:underline" href="${esc(safeCvUrl(a.cv_url))}" target="_blank" rel="noopener noreferrer">View CV</a>` : ''}
        <span class="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">${esc(a.status)}</span>
      </div>
      ${a.cover_letter ? `<div class="mb-2 text-xs text-slate-600">${userText(a.cover_letter)}</div>` : ''}
      <div class="flex flex-wrap items-center gap-3">
        <a class="text-xs font-semibold text-blue-700 hover:underline" href="messages.html?application_id=${encodeURIComponent(a.id)}">Message candidate</a>
        <select class="rounded border border-slate-300 bg-white px-2 py-1 text-xs" data-app="${a.id}" aria-label="Application status">
          ${STATUSES.map((s) => `<option value="${s}" ${s === a.status || (s === 'accepted' && a.status === 'hired') ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
    </div>`).join('') : '<p class="text-sm text-slate-500">No applications for this job yet.</p>';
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
      await api('/jobs/' + e.target.dataset.toggle, { method: 'PUT', body: { status: nextStatus } });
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
    postBox.hidden = true;
    togglePost.setAttribute('aria-expanded', 'false');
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

Promise.all([loadStats(), loadJobs(), loadMembership()]).catch((err) => notice(msg, err.message));
})();
