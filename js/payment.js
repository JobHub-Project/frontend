(async function () {
  const user = session.user;
  if (!user) {
    location.replace(`login.html?next=${encodeURIComponent(location.pathname + location.search)}`);
    return;
  }
  renderNav('../');
  document.getElementById('dashboard-link').href = user.role === 'employer' ? 'employer.html' : 'student.html';

  const params = new URLSearchParams(location.search);
  const paymentId = params.get('payment_id');
  const title = document.getElementById('payment-title');
  const message = document.getElementById('payment-message');
  const details = document.getElementById('payment-details');
  if (!paymentId || !/^\d+$/.test(paymentId)) {
    title.textContent = 'Payment reference unavailable';
    message.textContent = 'Open this page from a JobHub checkout return link to view a payment status.';
    return;
  }

  const returnType = location.pathname.endsWith('payment-cancel.html')
    ? 'cancel'
    : location.pathname.endsWith('payment-success.html') ? 'success' : 'status';
  let attempt = 0;

  async function loadPaymentStatus() {
    try {
      const { payment } = await api(`/billing/payments/${encodeURIComponent(paymentId)}`);
      const label = payment.payment_type === 'promotion'
        ? `Featured job promotion · ${Number(payment.promotion_days)} days`
        : 'Membership subscription';
      const amount = `${payment.currency} ${(Number(payment.amount_cents) / 100).toFixed(2)}`;
      details.innerHTML = `
        <dl class="grid gap-2 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <dt class="font-semibold text-slate-500">Item</dt><dd>${esc(label)}</dd>
          <dt class="font-semibold text-slate-500">Amount</dt><dd>${esc(amount)}</dd>
          <dt class="font-semibold text-slate-500">Provider status</dt><dd class="font-bold">${esc(payment.status)}</dd>
        </dl>`;

      if (payment.status === 'succeeded') {
        title.textContent = 'Payment confirmed';
        message.textContent = payment.payment_type === 'promotion'
          ? 'Your job promotion is active. Its end date is maintained by JobHub and will be shown with your job.'
          : 'Your membership has been updated by the verified payment notification.';
        return;
      }
      if (payment.status === 'failed' || payment.status === 'cancelled') {
        title.textContent = payment.status === 'failed' ? 'Payment was not completed' : 'Checkout was cancelled';
        message.textContent = 'No paid access or job promotion was activated for this payment.';
        return;
      }

      title.textContent = returnType === 'cancel' ? 'Checkout status pending' : 'Payment confirmation pending';
      message.textContent = 'The payment provider has not confirmed this transaction yet. Paid access remains unavailable until a verified notification arrives.';
      if (attempt < 12) {
        attempt += 1;
        window.setTimeout(loadPaymentStatus, 5000);
      }
    } catch (error) {
      title.textContent = 'Could not load payment status';
      message.textContent = error.message;
    }
  }

  loadPaymentStatus();
})();
