renderNav('../');

const form = document.getElementById('form');
const msg = document.getElementById('msg');
const submit = document.getElementById('submit');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  try {
    const body = Object.fromEntries(new FormData(form));
    let result;
    try {
      result = await api('/auth/login', { method: 'POST', body });
    } catch (error) {
      if (!/failed to fetch|load failed|network/i.test(error.message)) throw error;
      result = frontendDemoLogin(body);
    }
    const { token, user } = result;
    session.set(token, user);
    const next = new URLSearchParams(location.search).get('next');
    const destination = next && next.startsWith('/') && !next.startsWith('//')
      ? next
      : user.role === 'employer' ? 'employer.html'
        : user.role === 'admin' ? 'admin.html' : '../dashboard.html';
    location.replace(destination);
  } catch (error) {
    notice(msg, error.message);
    submit.disabled = false;
  }
});
