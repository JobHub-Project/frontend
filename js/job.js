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
  document.getElementById('job-type').textContent = localizedLabel(String(loadedJob.job_type || '').replace(/-/g, ' '));
  const category = document.getElementById('job-category');
  if (category) category.textContent = localizedCategory(loadedJob.category);
  const arrangement = document.getElementById('job-arrangement');
  if (arrangement) arrangement.textContent = localizedLabel(loadedJob.work_arrangement);
  const experience = document.getElementById('job-experience');
  if (experience) experience.textContent = localizedLabel(loadedJob.experience_level);
  document.getElementById('job-salary').innerHTML = `<strong>${esc(salary(loadedJob))}</strong>${loadedJob.deadline ? ` · ${esc(localizedLabel('Apply by'))} ${esc(String(loadedJob.deadline).slice(0, 10))}` : ''}`;
  const salaryNote = document.getElementById('job-salary-note');
  if (salaryNote) salaryNote.textContent = localizedSalaryNote(loadedJob);
  document.getElementById('job-description').textContent = localizedJobDescription(loadedJob);
}

function applyBox(buttonLabel = 'Send application') {
  const u = session.user;
  if (!u) return `<p>Log in as a job seeker to apply.</p><a class="btn btn-brand" href="login.html">Log in</a>`;
  if (u.role !== 'student') return '<p class="meta">Only job seeker accounts can apply.</p>';
  return `<h2 class="h5">Apply for this job</h2><div id="msg"></div>
    <form id="apply">
      <label class="form-label" for="cv">Link to your CV</label>
      <input id="cv" name="cv_url" type="url" class="form-control mb-3" placeholder="https://drive.google.com/…" required>
      <label class="form-label" for="cl">Cover letter (optional)</label>
      <textarea id="cl" name="cover_letter" rows="4" class="form-control mb-3"></textarea>
      <div class="d-grid gap-2"><button class="btn btn-brand">${esc(buttonLabel)}</button>
      <button type="button" id="save" class="btn btn-outline-brand">Save job</button></div>
    </form>`;
}

function previewApplyBox() {
  return applyBox('Apply Job');
}

function renderJob(j) {
  loadedJob = j;
  const deadlinePassed = j.deadline && new Date(j.deadline).getTime() < Date.now();
  root.innerHTML = `
    <div class="col-lg-8"><div class="panel">
      ${j.image ? `<img class="mb-4 h-56 w-full rounded object-cover" src="${esc(j.image)}" alt="${esc(localizedLabel('A web developer working at a computer'))}" loading="lazy">` : ''}
      <h1 id="job-title" class="h2">${esc(localizedJobTitle(j.title))}</h1>
      ${deadlinePassed ? '<p class="alert alert-warning py-2">This job deadline has passed.</p>' : ''}
      <div class="meta mb-3"><span id="job-company">${esc(localizedCompanyName(j.company, j.company_khmer_name))}</span> · <span id="job-location">${esc(j.location || localizedLabel('Location not listed'))}</span> · <span id="job-type">${esc(localizedLabel(String(j.job_type || '').replace(/-/g, ' ')))}</span></div>
      ${j.is_sample ? `<p class="alert alert-info py-2">${esc(localizedLabel('Preview listing only; not a current vacancy.'))}</p>` : ''}
      <div class="d-flex flex-wrap gap-2 mb-3">
        ${j.category ? `<span id="job-category" class="badge text-bg-light">${esc(localizedCategory(j.category))}</span>` : ''}
        ${j.work_arrangement ? `<span id="job-arrangement" class="badge text-bg-light">${esc(localizedLabel(j.work_arrangement))}</span>` : ''}
        ${j.experience_level ? `<span id="job-experience" class="badge text-bg-light">${esc(localizedLabel(j.experience_level))}</span>` : ''}
      </div>
      <p id="job-salary"><strong>${esc(salary(j))}</strong>${j.deadline ? ` · ${esc(localizedLabel('Apply by'))} ${esc(String(j.deadline).slice(0, 10))}` : ''}</p>
      ${localizedSalaryNote(j) ? `<p id="job-salary-note" class="text-sm text-slate-500">${esc(localizedSalaryNote(j))}</p>` : ''}
      <h2 class="h5 mt-4">About the job</h2><p id="job-description" style="white-space:pre-line">${esc(localizedJobDescription(j))}</p>
      ${j.responsibilities ? `<h2 class="h5 mt-4">Responsibilities</h2><p style="white-space:pre-line">${esc(j.responsibilities)}</p>` : ''}
      ${j.requirements ? `<h2 class="h5 mt-4">Requirements</h2><p style="white-space:pre-line">${esc(j.requirements)}</p>` : ''}
      ${j.required_skills ? `<h2 class="h5 mt-4">Required skills</h2><p style="white-space:pre-line">${esc(j.required_skills)}</p>` : ''}
      ${j.is_sample ? '' : `<div class="mt-4 border-top pt-3"><button id="show-job-report" class="btn btn-sm btn-outline-danger" type="button">Report suspicious job</button><form id="job-report-form" class="mt-3" hidden><label class="form-label" for="job-report-reason">Reason</label><select id="job-report-reason" class="form-select mb-2"><option>Suspicious or misleading</option><option>Expired or duplicate</option><option>Missing or false salary</option><option>Scam or payment request</option></select><label class="form-label" for="job-report-note">Additional details</label><textarea id="job-report-note" class="form-control mb-2" rows="3"></textarea><button class="btn btn-sm btn-danger" type="submit">Submit report</button></form></div>`}
    </div></div>
    <div class="col-lg-4"><div class="panel">${j.is_sample ? previewApplyBox() : j.status === 'open' ? applyBox() : '<p>This job is closed.</p>'}</div></div>`;
  updateLoadedJobLanguage();

  const msg = document.getElementById('msg');
  const form = document.getElementById('apply');
  if (!form) return;
  api('/profile').then((profile) => {
    const cv = form.elements.cv_url;
    if (!cv.value && profile.cv_url) cv.value = profile.cv_url;
  }).catch((error) => notice(msg, `Could not load your saved CV: ${error.message}`));
  form.onsubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = Object.fromEntries(new FormData(form));
      if (loadedJob.is_sample) {
        savePreviewApplication({
          id: `preview-${String(id)}-${Date.now()}`,
          job_id: String(id),
          title: loadedJob.title,
          company: loadedJob.company,
          company_khmer_name: loadedJob.company_khmer_name,
          status: 'pending',
          created_at: new Date().toISOString(),
          cv_url: formData.cv_url,
          cover_letter: formData.cover_letter,
          is_preview: true,
        });
      } else {
        await api('/applications/job/' + encodeURIComponent(id), { method: 'POST', body: formData });
      }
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
    root.innerHTML = `<div class="col-12"><div class="alert alert-danger">${esc(error.message)}</div></div>`;
  }
})();

document.addEventListener('jobhub:languagechange', updateLoadedJobLanguage);

root.addEventListener('click', (event) => {
  if (event.target.id === 'show-job-report') {
    document.getElementById('job-report-form').hidden = false;
  }
});

root.addEventListener('submit', (event) => {
  if (event.target.id !== 'job-report-form') return;
  event.preventDefault();
  const reports = JSON.parse(localStorage.getItem('jh_job_reports') || '[]');
  reports.push({
    jobId: String(id),
    jobTitle: loadedJob?.title || '',
    reason: document.getElementById('job-report-reason').value,
    note: document.getElementById('job-report-note').value,
    createdAt: new Date().toISOString(),
  });
  localStorage.setItem('jh_job_reports', JSON.stringify(reports));
  event.target.innerHTML = '<p class="alert alert-success py-2 mb-0">Report submitted. Thank you for keeping JobHub safer.</p>';
});
