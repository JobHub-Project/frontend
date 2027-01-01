renderNav('../');

const form = document.getElementById('forgot-form');
const feedback = document.getElementById('feedback');
const submit = document.getElementById('submit');

function showMessage(text, isError) {
  feedback.innerHTML = `<p class="rounded border ${isError ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'} p-3 text-sm" role="${isError ? 'alert' : 'status'}">${esc(text)}</p>`;
}

api('/auth/email/config').then((config) => {
  if (!config.enabled) {
    showMessage('Email delivery is not configured on this server yet. Contact the administrator to reset your password.', true);
  }
}).catch((error) => {
  showMessage(`Unable to check password reset availability: ${error.message}`, true);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  try {
    const body = Object.fromEntries(new FormData(form));
    const result = await api('/auth/forgot-password', { method: 'POST', body });
    showMessage(result.message, false);
    form.reset();
  } catch (error) {
    showMessage(error.message, true);
  } finally {
    submit.disabled = false;
  }
});
