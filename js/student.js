if (requireRolePage('student')) {
  renderNav('../');
  const dashboardLogout = document.getElementById('dashboard-logout');
  dashboardLogout.addEventListener('click', () => logoutAndRedirect('../home.html', dashboardLogout));

  const user = session.user || {};
  const firstName = String(user.name || 'Student').trim().split(/\s+/)[0] || 'Student';
  document.getElementById('welcome').textContent = `Welcome back, ${firstName}!`;
  document.getElementById('sidebar-name').textContent = user.name || 'Student';
  api('/profile').then((profile) => {
    const checks = [
      ['education', 15],
      ['skills', 20],
      ['experience', 15],
      ['cv_url', 20],
      ['school', 10],
      ['major', 10],
      ['bio', 10],
    ];
    const score = checks.reduce((total, [field, weight]) => (
      String(profile[field] || '').trim() ||
      (field === 'cv_url' && profile.cv_file_available)
        ? total + weight
        : total
    ), 0);
    document.getElementById('readiness-ring').textContent = `${score}%`;
  }).catch(() => {
    document.getElementById('readiness-ring').textContent = '—';
  });
  if (user.profile_photo_url) {
    const avatar = document.getElementById('sidebar-avatar');
    avatar.src = profilePhotoSource(user.profile_photo_url);
    avatar.hidden = false;
    document.getElementById('sidebar-avatar-placeholder').hidden = true;
  }
  const membershipRequest = api('/billing/subscriptions/me');
  membershipRequest.then(({ subscription }) => {
    const action = document.getElementById('membership-action');
    const isPro = subscription.status === 'active' &&
      ['premium', 'premium-yearly'].includes(subscription.plan_code);
    action.textContent = isPro ? 'Manage Pro membership' : 'Upgrade to Pro';
    if (isPro) action.classList.add('is-member');
    const periodEnd = subscription.current_period_end ? new Date(subscription.current_period_end) : null;
    const expires = periodEnd && !Number.isNaN(periodEnd.getTime()) ? periodEnd.toLocaleDateString() : null;
    const features = Array.isArray(subscription.features) && (isPro || subscription.plan_code === 'free')
      ? subscription.features
      : [];
    document.getElementById('membership-summary').innerHTML = `
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-lg font-extrabold">${esc(subscription.plan_name || (isPro ? 'Student Pro' : 'Free Student'))}</h2>
            ${isPro ? '<span class="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-bold text-violet-800">Student Pro</span>' : ''}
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
  }).catch((error) => {
    document.getElementById('membership-summary').innerHTML =
      `<p class="text-sm text-amber-800" role="status">Membership status could not be loaded: ${esc(error.message)}</p>`;
    document.getElementById('feedback').innerHTML =
      `<p class="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800" role="status">Membership status could not be loaded: ${esc(error.message)}</p>`;
  });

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
    try {
      const { subscription } = await membershipRequest;
      const hasPro = subscription.status === 'active' &&
        ['premium', 'premium-yearly'].includes(subscription.plan_code);
      const result = await api(hasPro ? '/jobs/recommended' : '/jobs?limit=50');
      const jobs = (result?.jobs || []).slice(0, 4);
      document.getElementById('recommendations').innerHTML = jobs.length
        ? jobs.slice(0, 2).map(jobCard).join('')
        : '<p class="text-sm text-slate-500">No open jobs match your current search. Check again later.</p>';
    } catch (error) {
      document.getElementById('recommendations').innerHTML =
        `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  }

  loadRecommendations();
}
