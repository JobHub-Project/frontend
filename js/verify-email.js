renderNav('../');

const token = new URLSearchParams(location.search).get('token') || '';
const feedback = document.getElementById('feedback');

function showMessage(text, isError) {
  feedback.innerHTML = `<p class="rounded border ${isError ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'} p-3 text-sm" role="${isError ? 'alert' : 'status'}">${esc(text)}</p>`;
}

if (!token) {
  showMessage('This verification link is missing its token.', true);
} else {
  api('/auth/verify-email', { method: 'POST', body: { token } })
    .then((result) => showMessage(result.message, false))
    .catch((error) => showMessage(error.message, true));
}
