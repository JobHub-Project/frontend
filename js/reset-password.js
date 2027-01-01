renderNav('../');

const token = new URLSearchParams(location.search).get('token') || '';
const form = document.getElementById('reset-form');
const feedback = document.getElementById('feedback');
const submit = document.getElementById('submit');

function showMessage(text, isError) {
  feedback.innerHTML = `<p class="rounded border ${isError ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'} p-3 text-sm" role="${isError ? 'alert' : 'status'}">${esc(text)}</p>`;
}

if (!token) {
  showMessage('Enter the 8-digit code from your email, or open the reset link.', false);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form));
  const code = String(values.code || '').trim();
  if (!token && !/^\d{8}$/.test(code)) {
    showMessage('Enter the 8-digit code from your password reset email.', true);
    return;
  }
  if (values.password !== values.confirmPassword) {
    showMessage('Passwords do not match.', true);
    return;
  }
  submit.disabled = true;
  try {
    const credentials = token ? { token } : { code };
    const result = await api('/auth/reset-password', {
      method: 'POST',
      body: { ...credentials, password: values.password, confirmPassword: values.confirmPassword },
    });
    showMessage(result.message, false);
    form.reset();
  } catch (error) {
    showMessage(error.message, true);
    submit.disabled = false;
  }
});
