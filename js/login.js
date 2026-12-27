renderNav('../');

const form = document.getElementById('form');
const msg = document.getElementById('msg');
const submit = document.getElementById('submit');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  try {
    const body = Object.fromEntries(new FormData(form));
    const result = await api('/auth/login', { method: 'POST', body });
    const { token, user } = result;
    session.set(token, user);
    const next = new URLSearchParams(location.search).get('next');
    const destination = next && next.startsWith('/') && !next.startsWith('//')
      ? next
      : user.role === 'employer' ? 'employer.html'
        : user.role === 'admin' ? 'admin.html' : 'student.html';
    location.replace(destination);
  } catch (error) {
    notice(msg, error.message);
    submit.disabled = false;
  }
});
