if (requireRolePage('student')) {
  renderNav('../');
  document.getElementById('dashboard-logout').addEventListener('click', () => {
    session.clear();
    location.href = '../index.html';
  });

  const user = session.user || {};
  const firstName = String(user.name || 'Student').trim().split(/\s+/)[0] || 'Student';
  document.getElementById('welcome').textContent = `Welcome back, ${firstName}!`;
  document.getElementById('sidebar-name').textContent = user.name || 'Student';
  if (user.profile_photo_url) {
    const avatar = document.getElementById('sidebar-avatar');
    avatar.src = profilePhotoSource(user.profile_photo_url);
    avatar.hidden = false;
    document.getElementById('sidebar-avatar-placeholder').hidden = true;
  }

  const notificationButton = document.getElementById('notification-toggle');
  const notificationPanel = document.getElementById('notification-panel');
  const notificationCount = document.getElementById('notification-count');
  const notificationStatus = document.getElementById('notification-status');
  const notificationList = document.getElementById('notification-list');

  function renderNotifications(result) {
    const unreadCount = Number(result.unreadCount) || 0;
    notificationCount.textContent = unreadCount > 99 ? '99+' : String(unreadCount);
    notificationCount.hidden = unreadCount === 0;
    notificationList.innerHTML = result.notifications.length
      ? result.notifications.map((notification) => {
        const date = new Date(notification.created_at);
        const createdAt = Number.isNaN(date.getTime()) ? '' : date.toLocaleString();
        return `
          <a class="notification-item ${notification.read_at ? '' : 'unread'}" href="job.html?id=${encodeURIComponent(notification.job_id)}">
            <strong>New job: ${esc(notification.title)}</strong>
            <span>New job posted by</span>
            <strong>${esc(notification.company)}</strong>
            <time>${esc(createdAt)}</time>
          </a>`;
      }).join('')
      : '<p class="notification-status">No new job alerts yet.</p>';
    notificationStatus.textContent = '';
  }

  async function loadNotifications(markRead = false) {
    try {
      let result = await getStudentNotifications();
      renderNotifications(result);
      if (markRead && result.unreadCount) {
        await markStudentNotificationsRead();
        result = await getStudentNotifications();
        renderNotifications(result);
      }
    } catch (error) {
      notificationStatus.textContent = error.message;
    }
  }

  notificationButton.addEventListener('click', () => {
    const isOpen = notificationPanel.hidden;
    notificationPanel.hidden = !isOpen;
    notificationButton.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) loadNotifications(true);
  });
  loadNotifications();
  window.setInterval(() => loadNotifications(notificationPanel.hidden === false), 60000);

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
          ${companyLogo(job.company || 'Company', 'h-10 w-10 rounded-full')}
          <div class="dashboard-job-title">
            <a href="job.html?id=${encodeURIComponent(job.id)}">${userText(job.title)}</a>
            <p>${userText(job.company || 'Company')} · ${job.location ? userText(job.location) : localizedLabel('Location not listed')}</p>
          </div>
          <strong>${esc(salaryText)}</strong>
        </div>
        <div class="dashboard-job-meta">
          <span>${userText(job.work_arrangement || 'On-site')}</span>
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
    document.getElementById('recommendations').innerHTML = jobs.slice(0, 2).map(jobCard).join('');
  }

  loadRecommendations();
}
