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
  const amount = (cents, interval) => {
    if (!Number(cents)) return '$0';
    const suffix = interval === 'yearly' ? '/year' : '/month';
    return `$${(Number(cents) / 100).toFixed(2)}${suffix}`;
  };

  function showNotice(text, tone = 'blue') {
    const styles = tone === 'red'
      ? 'border-red-200 bg-red-50 text-red-800'
      : tone === 'green'
        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
        : 'border-blue-200 bg-blue-50 text-blue-800';
    feedback.innerHTML = `<p class="rounded border ${styles} p-3 text-sm" role="${tone === 'red' ? 'alert' : 'status'}">${esc(text)}</p>`;
  }

  function formattedDate(value) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString();
  }

  function renderSubscription(data) {
    const status = document.getElementById('subscription-status');
    const endDate = formattedDate(data.currentPeriodEnd);
    const statusText = data.subscriptionStatus === 'active'
      ? `${data.currentPlan === 'free' || data.currentPlan === 'basic' ? 'Free plan' : data.currentPlan} · Active${endDate ? ` through ${endDate}` : ''}${data.cancelAtPeriodEnd ? ' · Cancels at period end' : ''}`
      : `${data.currentPlan} · ${data.subscriptionStatus}${endDate ? ` · access through ${endDate}` : ''}`;
    status.textContent = statusText;
    const cancelButton = document.getElementById('cancel-subscription');
    cancelButton.hidden = !data.canCancelSubscription;
    cancelButton.disabled = false;
    cancelButton.dataset.subscriptionStatus = data.subscriptionStatus;
  }

  function renderPlans(data) {
    document.getElementById('plans-title').textContent = isEmployer ? 'Employer plans' : 'Student plans';
    grid.innerHTML = (data.plans || []).map((plan) => {
      const isCurrent = plan.code === data.currentPlan;
      const limitText = isEmployer
        ? `Up to ${Number(plan.active_job_limit) || 0} active job posts`
        : plan.saved_job_limit === null ? 'Unlimited saved jobs' : `Save up to ${Number(plan.saved_job_limit) || 0} jobs`;
      const features = Array.isArray(plan.features) ? plan.features : [];
      const action = isCurrent
        ? '<button class="mt-6 w-full rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800" type="button" disabled>Current plan</button>'
        : plan.checkoutAvailable
          ? `<button class="mt-6 w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700" data-upgrade="${esc(plan.code)}" type="button">Upgrade to ${esc(plan.name)}</button>`
          : `<button class="mt-6 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-500" type="button" disabled>${Number(plan.price_cents) > 0 ? 'Checkout unavailable' : 'Included'}</button>`;
      return `
        <article class="rounded-xl border ${isCurrent ? 'border-blue-500 ring-1 ring-blue-200' : 'border-slate-200'} bg-white p-6 shadow-sm">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-xl font-extrabold">${esc(plan.name)}</h2>
            ${isCurrent ? '<span class="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">Current</span>' : ''}
          </div>
          <p class="mt-4 text-3xl font-extrabold">${esc(amount(plan.price_cents, plan.billing_interval))}</p>
          <p class="mt-1 text-sm text-slate-500">${esc(limitText)}</p>
          <ul class="mt-5 space-y-2 text-sm">${features.map((feature) => `<li><span class="mr-2 text-emerald-700" aria-hidden="true">✓</span>${esc(feature)}</li>`).join('')}</ul>
          ${action}
        </article>`;
    }).join('');
  }

  function renderPayments(payments) {
    const container = document.getElementById('payment-history');
    if (!payments.length) {
      container.innerHTML = '<p class="text-sm text-slate-500">No payments yet.</p>';
      return;
    }
    container.innerHTML = `
      <table class="w-full min-w-[560px] text-left text-sm">
        <thead><tr class="border-b border-slate-200 text-xs uppercase text-slate-500"><th class="p-2">Item</th><th class="p-2">Date</th><th class="p-2">Amount</th><th class="p-2">Status</th></tr></thead>
        <tbody>${payments.map((payment) => {
          const item = payment.payment_type === 'promotion'
            ? `Featured job: ${payment.job_title || `#${payment.job_id}`} (${payment.promotion_days} days)`
            : `${payment.plan_name || payment.subscription_plan_code || 'Membership'} subscription`;
          const date = formattedDate(payment.paid_at || payment.created_at);
          const price = `${payment.currency} ${(Number(payment.amount_cents) / 100).toFixed(2)}`;
          return `<tr class="border-b border-slate-100 last:border-0"><td class="p-2">${userText(item)}</td><td class="p-2">${esc(date)}</td><td class="p-2">${esc(price)}</td><td class="p-2"><span class="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold">${esc(payment.status)}</span></td></tr>`;
        }).join('')}</tbody>
      </table>`;
  }

  async function loadPaymentHistory() {
    const container = document.getElementById('payment-history');
    try {
      const result = await api('/billing/payments/history');
      renderPayments(result.payments || []);
    } catch (error) {
      container.innerHTML = `<p class="text-sm text-red-700" role="alert">${esc(error.message)}</p>`;
    }
  }

  grid.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-upgrade]');
    if (!button) return;
    button.disabled = true;
    try {
      const result = await api('/billing/subscriptions/checkout', {
        method: 'POST',
        body: { plan_code: button.dataset.upgrade },
      });
      location.href = result.checkoutUrl;
    } catch (error) {
      showNotice(error.message, 'red');
      button.disabled = false;
    }
  });

  document.getElementById('cancel-subscription').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    const confirmation = button.dataset.subscriptionStatus === 'past_due'
      ? 'Cancel this past-due subscription with the payment provider? Paid features are currently unavailable.'
      : 'Cancel renewal at the end of the current paid period? Your paid access remains until then.';
    if (!window.confirm(confirmation)) return;
    button.disabled = true;
    try {
      await api('/billing/subscriptions/cancel', { method: 'POST', body: {} });
      showNotice('Subscription renewal is cancelled. Your current paid access remains available until the period ends.', 'green');
      await loadPlans();
    } catch (error) {
      showNotice(error.message, 'red');
      button.disabled = false;
    }
  });

  async function loadPlans() {
    try {
      const data = await api('/billing/plans');
      renderPlans(data);
      renderSubscription(data);
      if (params.get('checkout') === 'cancelled') {
        showNotice('Checkout was cancelled. No payment was confirmed.', 'blue');
      } else if (params.get('checkout') === 'success') {
        showNotice('Checkout returned. Check payment history for the provider-confirmed status; this page does not activate memberships.', 'blue');
      } else if (data.billingMode === 'sandbox') {
        showNotice('Sandbox checkout is enabled. Use the provider’s test payment methods; paid features unlock only after a signed webhook confirms payment.', 'blue');
      } else if (!data.billingEnabled) {
        showNotice('Checkout is unavailable. No payment is simulated. Configure the server-side payment key and signed webhook secret to enable purchases.', 'blue');
      }
    } catch (error) {
      showNotice(error.message, 'red');
      document.getElementById('subscription-status').textContent = 'Membership status is unavailable.';
    }
  }

  loadPlans();
  loadPaymentHistory();
})();
