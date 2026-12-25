if (requireRolePage('seeker')) {
  setupLanguageToggle();
  document.getElementById('dashboard-logout').addEventListener('click', () => {
    session.clear();
    location.href = '../index.html';
  });

  const jobCard = (job) => `
    <article class="dashboard-job-card">
      <div class="dashboard-job-heading">
        ${companyLogo(job.company, 'h-10 w-10 rounded-xl')}
        <div class="dashboard-job-title">
          <a href="job.html?id=${encodeURIComponent(job.id || job.job_id)}">${esc(localizedJobTitle(job.title))}</a>
          <p>${esc(localizedCompanyName(job.company || 'Company', job.company_khmer_name))}</p>
        </div>
        <strong>${esc(salaryUsdRange(job))}</strong>
      </div>
      <div class="dashboard-job-meta">
        <span>${esc(localizedLabel(job.work_arrangement || 'On-site'))}</span>
        <span>${esc(localizedLabel(({ 'full-time': 'Full-time', 'part-time': 'Part-time', internship: 'Internship', contract: 'Contract' })[job.job_type] || job.job_type || 'Full-time'))}</span>
        <span>${esc(job.location || 'Location not listed')}</span>
      </div>
      <a class="dashboard-job-action" href="job.html?id=${encodeURIComponent(job.id || job.job_id)}">View Details</a>
    </article>`;

  async function loadDashboard() {
    const feedback = document.getElementById('feedback');
    try {
      const [applications, savedJobs, jobData, profile] = await Promise.all([
        api('/applications/me'),
        api('/saved'),
        api('/jobs?limit=50'),
        api('/profile'),
      ]);
      let recommendationJobs = jobData.jobs.slice(0, 3);
      let recentSavedJobs = savedJobs.slice(0, 3);
      const user = session.user;
      document.getElementById('welcome').textContent = `Hello, ${user.name}!`;
      document.getElementById('total-apps').textContent = applications.length;
      document.getElementById('reviewed-apps').textContent = applications.filter((app) => app.status === 'reviewed').length;
      document.getElementById('shortlisted-apps').textContent = applications.filter((app) => app.status === 'shortlisted').length;
      document.getElementById('accepted-apps').textContent = applications.filter((app) => ['accepted', 'hired'].includes(app.status)).length;
      document.getElementById('profile-status').textContent = profile.cv_url
        ? 'Your CV is on file. Keep your profile details up to date.'
        : 'Add your CV and skills to apply faster.';
      document.getElementById('recommendations').innerHTML = recommendationJobs.map(jobCard).join('')
        || '<p class="text-sm text-slate-500">No jobs are available right now.</p>';
      document.getElementById('recent-saved').innerHTML = recentSavedJobs.map(jobCard).join('')
        || '<div class="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-500">No saved jobs yet. Browse jobs and save roles for later.</div>';
      document.addEventListener('jobhub:languagechange', () => {
        document.getElementById('recommendations').innerHTML = recommendationJobs.map(jobCard).join('')
          || '<p class="text-sm text-slate-500">No jobs are available right now.</p>';
        document.getElementById('recent-saved').innerHTML = recentSavedJobs.map(jobCard).join('')
          || '<div class="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-500">No saved jobs yet. Browse jobs and save roles for later.</div>';
      });
    } catch (error) {
      feedback.innerHTML = `<div class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
    }
  }

  loadDashboard();
}
