if (requireRolePage('student')) {
  document.getElementById('dashboard-logout').addEventListener('click', async () => {
    await logoutSession();
    location.href = '../index.html';
  });

  const user = session.user || {};
  const firstName = String(user.name || 'Student').trim().split(/\s+/)[0] || 'Student';
  document.getElementById('welcome').textContent = `Welcome back, ${firstName}!`;
  document.getElementById('sidebar-name').textContent = user.name || 'Student';

  function jobCard(job) {
    const salaryText = job.salary_min || job.salary_max
      ? `$${Number(job.salary_min || 0).toLocaleString()} – $${Number(job.salary_max || 0).toLocaleString()}`
      : 'Salary not listed';
    return `
      <article class="dashboard-job-card">
        <div class="dashboard-job-heading">
          ${companyLogo(job.company || 'Company', 'h-10 w-10 rounded-xl')}
          <div class="dashboard-job-title">
            <a href="job.html?id=${encodeURIComponent(job.id)}">${esc(job.title)}</a>
            <p>${esc(job.company || 'Company')} · ${esc(job.location || 'Location not listed')}</p>
          </div>
          <strong>${esc(salaryText)}</strong>
        </div>
        <div class="dashboard-job-meta">
          <span>${esc(job.work_arrangement || 'On-site')}</span>
        </div>
        <a class="dashboard-job-action" href="job.html?id=${encodeURIComponent(job.id)}">View Details</a>
      </article>`;
  }

  async function loadRecommendations() {
    const feedback = document.getElementById('feedback');
    let jobs;
    try {
      const result = await api('/jobs?limit=50');
      jobs = result.jobs.slice(0, 50);
    } catch (error) {
      feedback.innerHTML = `<p role="alert">${esc(error.message)}. Job recommendations are unavailable until the service reconnects.</p>`;
      document.getElementById('recommendations').replaceChildren();
      return;
    }
    let skills;
    try {
      const profile = await api('/profile');
      skills = String(profile.skills || '').split(/[,;\n]/).map((skill) => skill.trim().toLowerCase()).filter(Boolean);
      document.getElementById('readiness-ring').textContent = `${careerReadinessScore(profile)}%`;
    } catch (error) {
      feedback.innerHTML = `<p role="alert">${esc(error.message)}. Recommendations are shown without skill matching.</p>`;
      skills = [];
      document.getElementById('readiness-ring').textContent = '—';
    }
    const ranked = [...jobs].sort((a, b) => {
      const score = (job) => skills.filter((skill) =>
        `${job.title || ''} ${job.required_skills || ''} ${job.category || ''}`.toLowerCase().includes(skill)
      ).length;
      return score(b) - score(a);
    });
    document.getElementById('recommendations').innerHTML = ranked.length
      ? ranked.slice(0, 2).map(jobCard).join('')
      : '<p class="text-sm text-slate-500">No live jobs are available right now.</p>';
  }

  loadRecommendations();
}
