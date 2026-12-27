(function () {
  const user = session.user;
  if (!user) {
    location.replace('login.html');
    return;
  }
  renderNav('../');

  const isEmployer = user.role === 'employer';
  const key = isEmployer ? 'jh_employer_plan' : 'jh_student_plan';
  let active = localStorage.getItem(key) || (isEmployer ? 'basic' : 'free');

  const plans = isEmployer
    ? [
      { id: 'basic', name: 'Basic', price: '$0', limit: '2 active jobs', features: ['Company profile', 'Up to 2 active jobs', 'View applicants'] },
      { id: 'business', name: 'Business', price: '$11.99/month', limit: '10 active jobs', features: ['Up to 10 active jobs', 'Smart Candidate Matching', 'Advanced applicant management', 'Interview scheduling'] },
    ]
    : [
      { id: 'free', name: 'Free', price: '$0', limit: 'Core career tools', features: ['Search and view jobs', 'Apply for jobs', 'Save jobs', 'Basic application tracking'] },
      { id: 'premium', name: 'Premium', price: '$2.99/month', limit: 'Advanced career tools', features: ['Detailed Career Readiness Score', 'Skill Gap Detector', 'Learning recommendations', 'Advanced interview practice'] },
    ];

  function render() {
    document.getElementById('plans-title').textContent = isEmployer ? 'Employer plans' : 'Job seeker plans';
    document.getElementById('plan-grid').innerHTML = plans.map((plan) => `
      <article class="rounded-xl border ${active === plan.id ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200'} bg-white p-6 shadow-sm">
        <div class="flex items-center justify-between"><h2 class="text-xl font-extrabold">${esc(plan.name)}</h2>${active === plan.id ? '<span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Active</span>' : ''}</div>
        <p class="mt-4 text-3xl font-extrabold">${esc(plan.price)}</p>
        <p class="mt-1 text-sm text-slate-500">${esc(plan.limit)}</p>
        <ul class="mt-5 space-y-2 text-sm">${plan.features.map((feature) => `<li>✓ ${esc(feature)}</li>`).join('')}</ul>
        <button class="plan-button mt-6 w-full rounded-lg ${active === plan.id ? 'border border-slate-300 bg-slate-50 text-slate-500' : 'bg-[#2563EB] text-white'} px-4 py-2.5 text-sm font-bold" data-plan="${esc(plan.id)}" ${active === plan.id ? 'disabled' : ''}>${active === plan.id ? 'Current plan' : 'Activate plan'}</button>
      </article>`).join('');
  }

  document.getElementById('plan-grid').addEventListener('click', (event) => {
    const button = event.target.closest('.plan-button');
    if (!button) return;
    active = button.dataset.plan;
    localStorage.setItem(key, active);
    document.getElementById('plans-feedback').innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Plan activated in this browser. Connect a payment provider for real billing.</p>';
    render();
  });
  render();
})();
