if (requireRolePage('employer')) {
  renderNav('../');

  const form = document.getElementById('job-form');
  const feedback = document.getElementById('feedback');
  const id = new URLSearchParams(location.search).get('id');
  if (id) {
    document.getElementById('page-title').textContent = 'Edit Job';
    document.getElementById('submit-job').textContent = 'Update Job';
  }

  async function loadJob() {
    if (!id) return;
    try {
      const job = await api(`/jobs/mine/${encodeURIComponent(id)}`);
      for (const field of form.elements) {
        if (field.name && job[field.name] !== undefined && job[field.name] !== null) {
          field.value = field.name === 'deadline'
            ? String(job.deadline).slice(0, 10)
            : job[field.name];
        }
      }
    } catch (error) {
      if (/failed to fetch|load failed|network/i.test(error.message)) {
        let jobs = [];
        try { jobs = JSON.parse(localStorage.getItem('jh_frontend_demo_jobs')) || []; }
        catch { jobs = []; }
        const job = jobs.find((item) => String(item.id) === String(id));
        if (job) {
          for (const field of form.elements) {
            if (field.name && job[field.name] !== undefined && job[field.name] !== null)
              field.value = field.name === 'deadline' ? String(job.deadline).slice(0, 10) : job[field.name];
          }
          return;
        }
      }
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
      form.querySelector('button[type="submit"]').disabled = true;
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = event.submitter?.dataset.status || 'open';
    if (status === 'open' && !form.reportValidity()) return;
    const body = Object.fromEntries([...new FormData(form)].filter(([, value]) => value !== ''));
    body.status = status;
    if (!body.title?.trim() || !body.description?.trim()) {
      feedback.innerHTML = '<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">Add a job title and description before saving.</p>';
      return;
    }
    if (body.salary_min && body.salary_max && Number(body.salary_min) > Number(body.salary_max)) {
      feedback.innerHTML = '<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">Maximum salary must be higher than minimum salary.</p>';
      return;
    }
    if (!id && status === 'open') {
      let activeJobs = [];
      try {
        const mine = await api('/jobs/mine');
        activeJobs = mine.filter((job) => job.status === 'open');
      } catch (_) {
        try {
          activeJobs = (JSON.parse(localStorage.getItem('jh_frontend_demo_jobs')) || []).filter((job) => job.status === 'open');
        } catch (_) {
          activeJobs = [];
        }
      }
      const plan = localStorage.getItem('jh_employer_plan') || 'basic';
      const limit = plan === 'business' ? 10 : 2;
      if (activeJobs.length >= limit) {
        feedback.innerHTML = `<p class="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800" role="alert">Your ${plan === 'business' ? 'Business' : 'Basic'} plan allows ${limit} active jobs. Close a job or <a class="font-bold underline" href="plans.html">upgrade your plan</a>.</p>`;
        return;
      }
    }
    try {
      let result;
      try {
        result = await api(id ? `/jobs/${encodeURIComponent(id)}` : '/jobs', {
          method: id ? 'PUT' : 'POST',
          body,
        });
      } catch (error) {
        if (!/failed to fetch|load failed|network/i.test(error.message)) throw error;
        const key = 'jh_frontend_demo_jobs';
        let jobs = [];
        try { jobs = JSON.parse(localStorage.getItem(key)) || []; } catch { jobs = []; }
        result = { ...body, id: id || `frontend-job-${Date.now()}`, applicants: 0 };
        if (id) {
          jobs = jobs.map((job) => String(job.id) === String(id) ? { ...job, ...body } : job);
        } else {
          jobs.unshift(result);
        }
        localStorage.setItem(key, JSON.stringify(jobs));
      }
      const message = status === 'draft'
        ? 'Draft saved in this browser. Finish it later from My Jobs.'
        : result.status === 'draft'
          ? 'Job saved as a draft until your company is verified.'
          : id ? 'Job updated.' : 'Job published in frontend demo mode.';
      feedback.innerHTML = `<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">${esc(message)} <a class="font-bold underline" href="employer-jobs.html">View My Jobs</a></p>`;
      if (!id && status === 'draft') form.reset();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });

  loadJob();
}
