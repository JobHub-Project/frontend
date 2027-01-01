renderNav('../');
const id = new URLSearchParams(location.search).get('id');
const root = document.getElementById('job');
let loadedJob = null;

function updateLoadedJobLanguage() {
  if (!loadedJob) return;
  document.title = `${localizedJobTitle(loadedJob.title)} – JobHub`;
  document.getElementById('job-title').textContent = localizedJobTitle(loadedJob.title);
  const companyName = document.getElementById('job-company');
  if (companyName) companyName.textContent = localizedCompanyName(loadedJob.company, loadedJob.company_khmer_name);
  document.getElementById('job-location').textContent = loadedJob.location || localizedLabel('Location not listed');
  document.getElementById('job-type').textContent = displayJobType(loadedJob.job_type);
  const category = document.getElementById('job-category');
  if (category) category.textContent = localizedCategory(loadedJob.category);
  const arrangement = document.getElementById('job-arrangement');
  if (arrangement) arrangement.textContent = loadedJob.work_arrangement;
  const experience = document.getElementById('job-experience');
  if (experience) experience.textContent = loadedJob.experience_level;
  document.getElementById('job-salary').innerHTML = `<strong>${esc(salary(loadedJob))}</strong>${loadedJob.deadline ? ` · ${esc(localizedLabel('Apply by'))} ${esc(String(loadedJob.deadline).slice(0, 10))}` : ''}`;
  const salaryNote = document.getElementById('job-salary-note');
  if (salaryNote) salaryNote.textContent = localizedSalaryNote(loadedJob);
  document.getElementById('job-description').textContent = localizedJobDescription(loadedJob);
}

function applyBox(buttonLabel = 'Send application') {
  const u = session.user;
  if (!u) return `<p class="text-sm text-slate-600">Log in as a job seeker to apply.</p><a class="mt-3 inline-block rounded bg-[#2563EB] px-4 py-2 text-sm font-bold text-white no-underline hover:bg-blue-700" href="login.html">Log in</a>`;
  if (u.role !== 'student') return '<p class="text-sm text-slate-500">Only job seeker accounts can apply.</p>';
  return `<h2 class="mb-3 text-lg font-extrabold">Apply for this job</h2><div id="msg"></div>
    <form id="apply" class="grid gap-3">
      <div>
        <label class="mb-1 block text-sm font-semibold" for="cv">Link to your CV</label>
        <input id="cv" name="cv_url" type="url" class="h-10 w-full rounded border border-slate-300 px-3 text-sm" placeholder="https://drive.google.com/…">
        <p id="cv-file-note" class="mt-1 text-xs text-slate-500">A CV link is optional if you uploaded a CV to your profile.</p>
      </div>
      <div>
        <label class="mb-1 block text-sm font-semibold" for="cl">Cover letter (optional)</label>
        <textarea id="cl" name="cover_letter" rows="4" class="w-full rounded border border-slate-300 p-3 text-sm"></textarea>
      </div>
      <div class="grid gap-2">
        <button class="rounded bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700" type="submit">${esc(buttonLabel)}</button>
        <button type="button" id="save" class="rounded border border-blue-600 px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50">Save job</button>
      </div>
    </form>`;
}

function renderJob(j) {
  loadedJob = j;
  const now = new Date();
  const todayLocal = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const deadlineDate = j.deadline ? String(j.deadline).slice(0, 10) : '';
  const deadlinePassed = Boolean(deadlineDate && deadlineDate < todayLocal);
  root.innerHTML = `
    <div class="lg:col-span-8"><div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      ${j.image ? `<img class="mb-4 h-56 w-full rounded-lg object-cover" src="${esc(j.image)}" alt="${esc(localizedLabel('A web developer working at a computer'))}" loading="lazy">` : ''}
      <h1 id="job-title" translate="no" class="text-2xl font-extrabold text-slate-900 sm:text-3xl">${esc(localizedJobTitle(j.title))}</h1>
      ${deadlinePassed ? '<p class="mt-3 rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">This job deadline has passed.</p>' : ''}
      <div class="mt-2 mb-3 text-sm text-slate-500"><span id="job-company" translate="no">${esc(localizedCompanyName(j.company, j.company_khmer_name))}</span> · <span id="job-location" translate="no">${esc(j.location || 'Location not listed')}</span> · <span id="job-type" translate="no">${esc(displayJobType(j.job_type))}</span></div>
      ${j.is_sample ? `<p class="mb-3 rounded border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">${esc(localizedLabel('Preview listing only; not a current vacancy.'))}</p>` : ''}
      <div class="mb-4 flex flex-wrap gap-2">
        ${j.category ? `<span id="job-category" translate="no" class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">${esc(localizedCategory(j.category))}</span>` : ''}
        ${j.work_arrangement ? `<span id="job-arrangement" translate="no" class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">${esc(j.work_arrangement)}</span>` : ''}
        ${j.experience_level ? `<span id="job-experience" translate="no" class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">${esc(j.experience_level)}</span>` : ''}
      </div>
      <p id="job-salary" class="text-slate-800"><strong>${esc(salary(j))}</strong>${j.deadline ? ` · ${esc(localizedLabel('Apply by'))} ${esc(String(j.deadline).slice(0, 10))}` : ''}</p>
      ${localizedSalaryNote(j) ? `<p id="job-salary-note" translate="no" class="mt-1 text-sm text-slate-500">${esc(localizedSalaryNote(j))}</p>` : ''}
      <h2 class="mt-6 mb-2 text-lg font-extrabold">About the job</h2><p id="job-description" translate="no" class="whitespace-pre-line text-sm leading-6 text-slate-700">${esc(localizedJobDescription(j))}</p>
      ${j.responsibilities ? `<h2 class="mt-6 mb-2 text-lg font-extrabold">Responsibilities</h2><p translate="no" class="whitespace-pre-line text-sm leading-6 text-slate-700">${esc(j.responsibilities)}</p>` : ''}
      ${j.requirements ? `<h2 class="mt-6 mb-2 text-lg font-extrabold">Requirements</h2><p translate="no" class="whitespace-pre-line text-sm leading-6 text-slate-700">${esc(j.requirements)}</p>` : ''}
      ${j.required_skills ? `<h2 class="mt-6 mb-2 text-lg font-extrabold">Required skills</h2><p translate="no" class="whitespace-pre-line text-sm leading-6 text-slate-700">${esc(j.required_skills)}</p>` : ''}
      ${j.is_sample ? '' : `<div class="mt-6 border-t border-slate-200 pt-4"><button id="show-job-report" class="rounded border border-red-300 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50" type="button">Report suspicious job</button><form id="job-report-form" class="mt-3 grid gap-2" hidden><div id="report-feedback"></div><label class="text-sm font-semibold" for="job-report-reason">Reason</label><select id="job-report-reason" class="h-10 rounded border border-slate-300 bg-white px-3 text-sm"><option>Suspicious or misleading</option><option>Expired or duplicate</option><option>Missing or false salary</option><option>Scam or payment request</option></select><label class="text-sm font-semibold" for="job-report-note">Additional details</label><textarea id="job-report-note" class="rounded border border-slate-300 p-3 text-sm" rows="3"></textarea><button class="w-fit rounded bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700" type="submit">Submit report</button></form></div>`}
    </div></div>
    <div class="lg:col-span-4"><div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">${j.is_sample ? '<p class="text-sm text-slate-500">Sample listing only. Applications cannot be submitted for preview jobs.</p>' : j.status === 'open' ? applyBox() : '<p class="text-sm text-slate-600">This job is closed.</p>'}</div></div>`;
  updateLoadedJobLanguage();

  const msg = document.getElementById('msg');
  const form = document.getElementById('apply');
  if (!form) return;
  api('/profile').then((profile) => {
    const cv = form.elements.cv_url;
    if (!cv.value && profile.cv_url) cv.value = profile.cv_url;
    if (profile.cv_file_available) {
      document.getElementById('cv-file-note').textContent = 'Your uploaded CV will be shared securely with this employer.';
    }
  }).catch((error) => notice(msg, `Could not load your saved CV: ${error.message}`));
  form.onsubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = Object.fromEntries(new FormData(form));
      await api('/applications/job/' + encodeURIComponent(id), { method: 'POST', body: formData });
      notice(msg, 'Application sent. You can track it from your account.', 'success');
      form.reset();
    } catch (err) { notice(msg, err.message); }
  };
  document.getElementById('save').onclick = async () => {
    try { await api('/saved/' + id, { method: 'POST' }); notice(msg, 'Job saved.', 'success'); }
    catch (err) { notice(msg, err.message); }
  };
}

(async () => {
  try {
    renderJob(await api('/jobs/' + encodeURIComponent(id)));
  } catch (error) {
    const sampleJobs = [
      ...(globalThis.JOBHUB_SAMPLE_JOBS || []),
      ...(globalThis.JOBHUB_COMPANY_PREVIEW_JOBS || []),
    ];
    const sample = sampleJobs.find((job) => String(job.id) === String(id));
    if (sample) {
      renderJob(sample);
      return;
    }
    root.innerHTML = `<div class="lg:col-span-12"><div class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-800">${esc(error.message)}</div></div>`;
  }
})();

document.addEventListener('jobhub:languagechange', updateLoadedJobLanguage);

root.addEventListener('click', (event) => {
  if (event.target.id === 'show-job-report') {
    document.getElementById('job-report-form').hidden = false;
  }
});

root.addEventListener('submit', async (event) => {
  if (event.target.id !== 'job-report-form') return;
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    await api(`/reports/jobs/${encodeURIComponent(id)}`, {
      method: 'POST',
      body: {
        reason: document.getElementById('job-report-reason').value,
        note: document.getElementById('job-report-note').value,
      },
    });
    form.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">Report submitted. Thank you for keeping JobHub safer.</p>';
  } catch (error) {
    document.getElementById('report-feedback').innerHTML =
      `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800">${esc(error.message)}</p>`;
    button.disabled = false;
  }
});
