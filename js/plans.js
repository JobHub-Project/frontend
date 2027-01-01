(function () {
  const user = session.user;
  if (!user) {
    location.replace('login.html');
    return;
  }
  renderNav('../');

  const isEmployer = user.role === 'employer';
  const feedback = document.getElementById('plans-feedback');
  const grid = document.getElementById('plan-grid');
  const params = new URLSearchParams(location.search);

  function showNotice(text, tone = 'blue') {
    const styles = tone === 'red'
      ? 'border-red-200 bg-red-50 text-red-800'
      : tone === 'green'
        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
        : 'border-blue-200 bg-blue-50 text-blue-800';
    feedback.innerHTML = `<p class="rounded border ${styles} p-3 text-sm" role="status">${esc(text)}</p>`;
  }

  function formatPrice(cents) {
    if (!cents) return '$0';
    return `$${(Number(cents) / 100).toFixed(2)}/month`;
  }

  function renderPlans(data) {
    document.getElementById('plans-title').textContent = isEmployer ? 'Employer plans' : 'Job seeker plans';
    const plans = data.plans || [];
    grid.innerHTML = plans.map((plan) => {
      const isCurrent = plan.code === data.currentPlan;
      const limitText = plan.active_job_limit !== null && plan.active_job_limit !== undefined
        ? `Up to ${plan.active_job_limit} active jobs`
        : plan.code === 'premium' ? 'Advanced career tools' : 'Core career tools';
      const features = Array.isArray(plan.features) ? plan.features : [];
      const action = isCurrent
        ? `<button class="mt-6 w-full rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800" type="button" disabled>Current plan</button>`
        : plan.checkoutAvailable
          ? `<button class="mt-6 w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700" data-upgrade="${esc(plan.code)}" type="button">Upgrade to ${esc(plan.name)}</button>`
          : `<button class="mt-6 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-500" type="button" disabled>${plan.price_cents > 0 ? 'Billing not configured' : 'Included'}</button>`;
      return `
        <article class="rounded-xl border ${isCurrent ? 'border-blue-500' : 'border-slate-200'} bg-white p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-extrabold">${esc(plan.name)}</h2>
            ${isCurrent ? '<span class="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">Active</span>' : ''}
          </div>
          <p class="mt-4 text-3xl font-extrabold">${esc(formatPrice(plan.price_cents))}</p>
          <p class="mt-1 text-sm text-slate-500">${esc(limitText)}</p>
          <ul class="mt-5 space-y-2 text-sm">${features.map((feature) => `<li>✓ ${esc(feature)}</li>`).join('')}</ul>
          ${action}
        </article>`;
    }).join('');
  }

  grid.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-upgrade]');
    if (!button) return;
    button.disabled = true;
    try {
      const result = await api('/billing/checkout', {
        method: 'POST',
        body: { plan_code: button.dataset.upgrade },
      });
      location.href = result.checkoutUrl;
    } catch (error) {
      showNotice(error.message, 'red');
      button.disabled = false;
    }
  });

  async function loadPlans() {
    try {
      const data = await api('/billing/plans');
      renderPlans(data);
      if (params.get('checkout') === 'success') {
        showNotice('Payment submitted. Your subscription will update once Stripe confirms the payment.', 'green');
      } else if (params.get('checkout') === 'cancelled') {
        showNotice('Checkout was cancelled. No charge was made.', 'blue');
      } else if (!data.billingEnabled) {
        showNotice('Stripe billing is not configured on this server yet. Add STRIPE_SECRET_KEY and price IDs to enable upgrades.', 'blue');
      } else if (isEmployer) {
        showNotice(`Active jobs used: ${data.activeJobsCount}.`, 'blue');
      }
    } catch (error) {
      showNotice(error.message, 'red');
    }
  }

  loadPlans();
})();
