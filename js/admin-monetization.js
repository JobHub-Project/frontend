if (requireRolePage('admin')) {
  renderAdminShell('monetization');

  const feedback = document.getElementById('feedback');
  const demoFeedback = document.getElementById('demo-feedback');
  const demoMemberships = document.getElementById('demo-memberships');
  const money = (cents) => `USD ${(Number(cents || 0) / 100).toFixed(2)}`;
  const date = (value) => {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? '—' : parsed.toLocaleString();
  };

  async function loadMonetization() {
    feedback.textContent = 'Loading provider-confirmed billing data…';
    try {
      const data = await api('/admin/monetization');
      const totals = data.totals || {};
      const cards = [
        ['Total revenue', money(totals.revenue_cents)],
        ['Active student Pro', totals.active_student_pro],
        ['Active employer Premium', totals.active_employer_premium],
        ['Successful payments', totals.successful_payments],
        ['Pending payments', totals.pending_payments],
        ['Failed payments', totals.failed_payments],
      ];
      document.getElementById('stats').innerHTML = cards.map(([label, value]) => `
        <article class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p class="text-sm font-semibold text-slate-500">${esc(label)}</p>
          <p class="mt-2 text-2xl font-extrabold text-[#123B66]">${esc(String(value ?? 0))}</p>
        </article>`).join('');

      document.getElementById('transactions').innerHTML = data.recentPayments.length
        ? `<table class="w-full min-w-[570px] text-left text-sm">
            <thead><tr class="border-b border-slate-200 text-xs uppercase text-slate-500"><th class="p-2">Customer</th><th class="p-2">Item</th><th class="p-2">Amount</th><th class="p-2">Status</th><th class="p-2">Date</th></tr></thead>
            <tbody>${data.recentPayments.map((payment) => {
              const item = payment.payment_type === 'promotion'
                ? `Promoted: ${payment.job_title || 'Job'}`
                : payment.plan_name || 'Membership';
              return `<tr class="border-b border-slate-100 last:border-0"><td class="p-2">${esc(payment.customer_name || payment.customer_email)}</td><td class="p-2">${esc(item)}</td><td class="p-2">${esc(`${payment.currency} ${(Number(payment.amount_cents) / 100).toFixed(2)}`)}</td><td class="p-2">${esc(payment.status)}</td><td class="p-2">${esc(date(payment.created_at))}</td></tr>`;
            }).join('')}</tbody>
          </table>`
        : '<p class="py-3 text-sm text-slate-500">No payments recorded.</p>';

      document.getElementById('featured-jobs').innerHTML = data.featuredJobs.length
        ? data.featuredJobs.map((job) => `
          <article class="py-3">
            <p class="font-bold">${userText(job.job_title)}</p>
            <p class="mt-1 text-sm text-slate-500">${userText(job.company_name || 'Company')} · ${userText(job.employer_name || 'Employer')}</p>
            <p class="mt-1 text-xs text-slate-500">Expires ${esc(date(job.ends_at))}</p>
          </article>`).join('')
        : '<p class="py-3 text-sm text-slate-500">No active featured jobs.</p>';
      feedback.textContent = '';
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  }

  async function loadDemoMemberships() {
    try {
      const { memberships } = await api('/admin/demo-memberships');
      demoMemberships.innerHTML = memberships.length
        ? `<table class="w-full min-w-[620px] text-left text-sm">
            <thead><tr class="border-b border-slate-200 text-xs uppercase text-slate-500"><th class="p-2">Account</th><th class="p-2">Plan</th><th class="p-2">Expires</th><th class="p-2"><span class="sr-only">Actions</span></th></tr></thead>
            <tbody>${memberships.map((membership) => `
              <tr class="border-b border-slate-100 last:border-0">
                <td class="p-2">${userText(membership.full_name || membership.email)}<br><span class="text-xs text-slate-500">${esc(membership.email)}${membership.company_name ? ` · ${esc(membership.company_name)}` : ''}</span></td>
                <td class="p-2">${esc(membership.plan_name)}</td>
                <td class="p-2">${esc(date(membership.current_period_end))}</td>
                <td class="p-2"><button class="rounded border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50" type="button" data-revoke-demo="${esc(membership.user_id)}" data-account="${esc(membership.email)}">Revoke</button></td>
              </tr>`).join('')}</tbody>
          </table>`
        : '<p class="text-sm text-slate-500">No active demo memberships.</p>';
    } catch (error) {
      demoMemberships.innerHTML = `<p class="text-sm text-red-700" role="alert">${esc(error.message)}</p>`;
    }
  }

  document.getElementById('demo-grant-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = document.getElementById('demo-grant-button');
    button.disabled = true;
    demoFeedback.textContent = 'Verifying target account and granting membership…';
    try {
      const result = await api('/admin/demo-memberships', {
        method: 'POST',
        body: { email: form.elements.email.value.trim() },
      });
      const membership = result.membership;
      demoFeedback.textContent = `${membership.plan_name} granted to ${membership.email} until ${date(membership.current_period_end)}. No payment was recorded.`;
      form.reset();
      await loadDemoMemberships();
    } catch (error) {
      demoFeedback.innerHTML = `<span class="text-red-700" role="alert">${esc(error.message)}</span>`;
    } finally {
      button.disabled = false;
    }
  });

  demoMemberships.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-revoke-demo]');
    if (!button || !window.confirm(`Revoke the demo membership for ${button.dataset.account}?`)) return;
    button.disabled = true;
    demoFeedback.textContent = 'Revoking demo membership…';
    try {
      await api(`/admin/demo-memberships/${encodeURIComponent(button.dataset.revokeDemo)}`, {
        method: 'DELETE',
      });
      demoFeedback.textContent = `Demo membership revoked for ${button.dataset.account}.`;
      await loadDemoMemberships();
    } catch (error) {
      demoFeedback.innerHTML = `<span class="text-red-700" role="alert">${esc(error.message)}</span>`;
      button.disabled = false;
    }
  });

  document.addEventListener('jobhub:languagechange', loadMonetization);
  loadMonetization();
  loadDemoMemberships();
}
