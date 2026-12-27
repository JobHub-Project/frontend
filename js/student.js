if (requireRolePage('student')) {
  document.getElementById('dashboard-logout').addEventListener('click', () => {
    session.clear();
    location.href = '../index.html';
  });

  const user = session.user || {};
  const firstName = String(user.name || 'Student').trim().split(/\s+/)[0] || 'Student';
  document.getElementById('welcome').textContent = `Welcome back, ${firstName}!`;
  document.getElementById('sidebar-name').textContent = user.name || 'Student';

  const fallbackJobs = [
    { id: 'junior-web-developer', title: 'Junior Web Developer', company: 'Google', location: 'Phnom Penh', work_arrangement: 'Hybrid', job_type: 'full-time', salary_min: 800, salary_max: 1200 },
    { id: 'digital-marketing-assistant', title: 'Digital Marketing Assistant', company: 'Smart Axiata', location: 'Phnom Penh', work_arrangement: 'On-site', job_type: 'full-time', salary_min: 500, salary_max: 800 },
  ];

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
    let jobs = fallbackJobs;
    try {
      const result = await api('/jobs?limit=50');
      if (result?.jobs?.length) jobs = result.jobs.slice(0, 4);
    } catch (_) {}
    let skills = [];
    try {
      const profile = await api('/profile');
      skills = String(profile.skills || '').split(/[,;\n]/).map((skill) => skill.trim().toLowerCase()).filter(Boolean);
      if (skills.length) localStorage.setItem('jh_profile_skills', JSON.stringify(skills));
    } catch (_) {
      try { skills = JSON.parse(localStorage.getItem('jh_profile_skills') || '[]'); } catch (_) {}
    }
    const ranked = [...jobs].sort((a, b) => {
      const score = (job) => skills.filter((skill) =>
        `${job.title || ''} ${job.required_skills || ''} ${job.category || ''}`.toLowerCase().includes(skill)
      ).length;
      return score(b) - score(a);
    });
    document.getElementById('recommendations').innerHTML = ranked.slice(0, 2).map(jobCard).join('');
  }

  loadRecommendations();
}
