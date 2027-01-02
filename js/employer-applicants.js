if (requireRolePage('employer')) {
  renderNav('../');

  const jobSelect = document.getElementById('job-select');
  const query = document.getElementById('q');
  const statusSelect = document.getElementById('status');
  const matchSort = document.getElementById('match-sort');
  const skillFilter = document.getElementById('skill-filter');
  const skillFilterButton = document.getElementById('apply-skill-filter');
  const list = document.getElementById('applicant-list');
  const count = document.getElementById('count');
  const feedback = document.getElementById('feedback');
  const initialJob = new URLSearchParams(location.search).get('job') || '';
  let jobs = [];
  let applicants = [];
  let schedules = [];

  function normalizeSkill(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9+#.]/g, '').trim();
  }

  function splitSkills(value) {
    return String(value || '').split(/[,;\n]/).map(normalizeSkill).filter(Boolean);
  }

  function calculateMatch(app) {
    const required = splitSkills(app.required_skills || app.requirements);
    const candidateSkills = splitSkills(app.skills);
    const matchedSkills = required.filter((skill) => candidateSkills.includes(skill));
    const skillScore = required.length ? matchedSkills.length / required.length : (candidateSkills.length ? 0.5 : 0);
    const educationText = String(app.education || '').trim();
    const requirementsText = String(app.requirements || '').toLowerCase();
    const educationWords = educationText.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || [];
    const educationOverlap = educationWords.some((word) => requirementsText.includes(word));
    const educationScore = educationText ? (educationOverlap ? 1 : 0.5) : 0;
    const experienceScore = String(app.experience || '').trim() ? 1 : 0;
    const score = required.length
      ? Math.round(skillScore * 70 + educationScore * 15 + experienceScore * 15)
      : Math.round((candidateSkills.length ? 50 : 0) + educationScore * 15 + experienceScore * 15);
    return {
      score: Math.min(100, score),
      matchedSkills,
      missingSkills: required.filter((skill) => !candidateSkills.includes(skill)),
    };
  }

  function safeLink(value) {
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch { return ''; }
  }

  function downloadName(value) {
    return String(value || 'resume').split(/[\\/]/).pop().replace(/[^a-zA-Z0-9._-]/g, '_') || 'resume';
  }

  function render() {
    const term = query.value.trim().toLowerCase();
    let rows = applicants.filter((app) =>
      (!jobSelect.value || String(app.job_id) === jobSelect.value) &&
      (!statusSelect.value || (statusSelect.value === 'accepted' ? ['accepted', 'hired'].includes(app.status) : app.status === statusSelect.value)) &&
      (!term || `${app.name} ${app.email} ${app.job_title}`.toLowerCase().includes(term))
    );
    if (matchSort.value === 'high') {
      rows = [...rows].sort((a, b) => calculateMatch(b).score - calculateMatch(a).score);
    }
    count.textContent = `${rows.length} ${rows.length === 1 ? 'applicant' : 'applicants'}`;
    list.innerHTML = rows.length ? rows.map((app) => {
      const cv = safeLink(app.cv_url);
      const match = calculateMatch(app);
      const matchColor = match.score >= 70 ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : match.score >= 40 ? 'border-blue-300 bg-blue-50 text-blue-800' : 'border-slate-300 bg-slate-50 text-slate-700';
      return `
        <article class="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto] md:items-center">
          <div class="min-w-0">
            <h2 class="font-extrabold">${userText(app.name)}</h2>
            <p class="mt-1 break-all text-sm text-slate-500">${userText(app.email)}${app.phone ? ` · ${userText(app.phone)}` : ''}</p>
            <p class="mt-1 text-sm text-slate-500">${userText(localizedJobTitle(app.job_title))} · ${esc(new Date(app.created_at).toLocaleDateString())}</p>
            <div class="mt-2 flex flex-wrap gap-2">
              <span class="inline-flex rounded-full border border-slate-300 px-2.5 py-1 text-xs font-semibold">${esc(app.status)}</span>
              <span class="inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${matchColor}" title="Recommendation based on available profile and job data">${match.score}% match</span>
            </div>
            ${app.skills ? `<p class="mt-2 text-sm text-slate-600"><strong>Skills:</strong> ${userText(app.skills)}</p>` : ''}
            ${match.missingSkills.length ? `<p class="mt-1 text-xs text-slate-500">Possible skill gaps: ${userText(match.missingSkills.join(', '))}</p>` : ''}
            <p class="mt-1 text-xs text-slate-400">Match indicator supports review; employers remain responsible for hiring decisions.</p>
            ${app.cover_letter ? `<p class="mt-2 text-sm text-slate-600">${userText(app.cover_letter)}</p>` : ''}
            ${app.interview_notes ? `<p class="mt-2 text-sm text-slate-600"><strong>Interview notes:</strong> ${userText(app.interview_notes)}</p>` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${app.cv_file_available ? `<button class="download-cv rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700" type="button" data-id="${esc(app.id)}" data-name="${esc(downloadName(app.cv_file_name))}">Download CV</button>` : cv ? `<a class="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 no-underline" href="${esc(cv)}" target="_blank" rel="noopener noreferrer">View CV</a>` : ''}
            ${app.status !== 'withdrawn' ? `<a class="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 no-underline" href="messages.html?application_id=${encodeURIComponent(app.id)}">Message candidate</a>` : ''}
            <label class="sr-only" for="status-${esc(app.id)}">Update applicant status</label>
            <select id="status-${esc(app.id)}" class="app-status h-10 rounded border border-slate-300 bg-white px-2 text-sm" data-id="${esc(app.id)}">
              ${[['pending','Pending'],['reviewed','Under review'],['shortlisted','Shortlisted'],['interview','Interview'],['accepted','Accepted'],['rejected','Rejected']].map(([value,label]) => `<option value="${value}" ${app.status === value || (value === 'accepted' && app.status === 'hired') ? 'selected' : ''}>${label}</option>`).join('')}
              ${app.status === 'withdrawn' ? '<option value="withdrawn" selected disabled>Withdrawn</option>' : ''}
            </select>
            <label class="sr-only" for="notes-${esc(app.id)}">Interview notes</label>
            <textarea id="notes-${esc(app.id)}" translate="no" class="app-notes min-h-10 w-full rounded border border-slate-300 p-2 text-sm" data-id="${esc(app.id)}" maxlength="4000" placeholder="Interview notes (private to your team)">${esc(app.interview_notes || '')}</textarea>
            <button class="save-notes rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700" data-id="${esc(app.id)}" type="button">Save notes</button>
          </div>
        </article>`;
    }).join('') : '<div class="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">No applicants match these filters.</div>';
  }

  async function loadApplicants() {
    list.innerHTML = '<p class="text-sm text-slate-500">Loading applicants…</p>';
    try {
      const selectedJob = jobSelect.value || initialJob;
      jobs = await api('/jobs/mine');
      jobSelect.innerHTML = '<option value="">All jobs</option>' + jobs.map((job) => `<option value="${esc(job.id)}" translate="no">${esc(localizedJobTitle(job.title))}</option>`).join('');
      if (jobs.some((job) => String(job.id) === selectedJob)) jobSelect.value = selectedJob;
      const skill = skillFilter.value.trim();
      const skillQuery = skill ? `?skill=${encodeURIComponent(skill)}` : '';
      const groups = await Promise.all(jobs.map(async (job) => {
        const apps = await api(`/applications/job/${encodeURIComponent(job.id)}${skillQuery}`);
        return apps.map((app) => ({
          ...app,
          job_id: job.id,
          job_title: job.title,
          required_skills: job.required_skills,
          requirements: job.requirements,
        }));
      }));
      applicants = groups.flat();
      schedules = await api('/interviews');
      renderSchedules();
      renderScheduleOptions();
      render();
    } catch (error) {
      list.innerHTML = `<div class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
    }
  }

  function renderScheduleOptions() {
    document.getElementById('schedule-applicant').innerHTML = '<option value="">Select applicant</option>' +
      applicants.filter((app) => app.status !== 'withdrawn' && app.status !== 'rejected').map((app) =>
        `<option value="${esc(app.id)}" translate="no">${esc(app.name)} — ${esc(localizedJobTitle(app.job_title))}</option>`
      ).join('');
  }

  function renderSchedules() {
    document.getElementById('schedule-list').innerHTML = schedules.length ? `
      <div class="grid gap-2">${schedules.map((schedule) => {
        const applicant = applicants.find((app) => String(app.id) === String(schedule.application_id));
        return `<article class="flex flex-wrap items-center justify-between gap-3 rounded border border-slate-200 p-3">
          <div><strong>${userText(applicant?.name || schedule.applicant_name)}</strong><p class="text-sm text-slate-500">${esc(new Date(schedule.scheduled_at).toLocaleString())} · ${esc(schedule.interview_type)}</p></div>
          <button class="cancel-schedule rounded border border-red-200 px-3 py-2 text-sm font-semibold text-red-700" type="button" data-id="${esc(schedule.id)}">Cancel</button>
        </article>`;
      }).join('')}</div>` : '<p class="text-sm text-slate-500">No interviews scheduled yet.</p>';
  }

  document.getElementById('schedule-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const applicationId = document.getElementById('schedule-applicant').value;
    const date = document.getElementById('schedule-date').value;
    const type = document.getElementById('schedule-type').value;
    if (!applicationId || !date) return;
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      await api('/interviews', {
        method: 'POST',
        body: {
          application_id: applicationId,
          scheduled_at: new Date(date).toISOString(),
          interview_type: type,
        },
      });
      schedules = await api('/interviews');
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Interview scheduled.</p>';
      renderSchedules();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('schedule-list').addEventListener('click', async (event) => {
    const button = event.target.closest('.cancel-schedule');
    if (!button) return;
    button.disabled = true;
    try {
      await api(`/interviews/${encodeURIComponent(button.dataset.id)}/cancel`, { method: 'PATCH' });
      schedules = await api('/interviews');
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Interview cancelled.</p>';
      renderSchedules();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
      button.disabled = false;
    }
  });

  jobSelect.addEventListener('change', render);
  statusSelect.addEventListener('change', render);
  matchSort.addEventListener('change', render);
  query.addEventListener('input', render);
  skillFilterButton.addEventListener('click', loadApplicants);
  document.addEventListener('jobhub:languagechange', () => {
    jobSelect.innerHTML = '<option value="">All jobs</option>' + jobs.map((job) => `<option value="${esc(job.id)}" translate="no">${esc(localizedJobTitle(job.title))}</option>`).join('');
    render();
  });
  list.addEventListener('change', async (event) => {
    const select = event.target.closest('.app-status');
    if (!select) return;
    try {
      await api(`/applications/${encodeURIComponent(select.dataset.id)}/status`, {
        method: 'PATCH',
        body: { status: select.value },
      });
      const app = applicants.find((item) => String(item.id) === select.dataset.id);
      if (app) app.status = select.value;
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Application status updated.</p>';
      render();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
      render();
    }
  });
  list.addEventListener('click', async (event) => {
    const download = event.target.closest('.download-cv');
    if (download) {
      download.disabled = true;
      try {
        const blob = await apiBlob(`/applications/${encodeURIComponent(download.dataset.id)}/cv`);
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = download.dataset.name;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (error) {
        feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
      } finally {
        download.disabled = false;
      }
      return;
    }
    const button = event.target.closest('.save-notes');
    if (!button) return;
    const notesField = list.querySelector(`.app-notes[data-id="${CSS.escape(button.dataset.id)}"]`);
    const app = applicants.find((item) => String(item.id) === button.dataset.id);
    if (!notesField || !app) return;
    button.disabled = true;
    try {
      await api(`/applications/${encodeURIComponent(button.dataset.id)}/status`, {
        method: 'PATCH',
        body: { status: app.status === 'hired' ? 'accepted' : app.status, interview_notes: notesField.value },
      });
      app.interview_notes = notesField.value;
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Interview notes saved.</p>';
      render();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    } finally {
      button.disabled = false;
    }
  });

  loadApplicants();
}
