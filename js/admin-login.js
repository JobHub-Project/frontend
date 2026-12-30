if (session.user?.role === 'admin' && session.token) {
  location.replace('admin.html');
} else {
  renderNav('../');
}

renderNav('../');
const form = document.getElementById('admin-login');
const feedback = document.getElementById('feedback');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const credentials = Object.fromEntries(new FormData(form));
  try {
    const result = await api('/auth/login', { method: 'POST', body: credentials });
    if (result.user.role !== 'admin') {
      feedback.innerHTML = '<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">This account does not have administrator access.</p>';
      return;
    }
    session.set(result.token, result.user);
    location.replace('admin.html');
  } catch (error) {
    feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
  }
});
