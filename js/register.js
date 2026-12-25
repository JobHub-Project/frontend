renderNav('../');

const form = document.getElementById('register-form');
const feedback = document.getElementById('feedback');
const submit = document.getElementById('submit');
const roleLabel = document.getElementById('role-label');
const companyNameField = document.getElementById('company-name-field');
const companyLocationField = document.getElementById('company-location-field');
const companyName = document.getElementById('companyName');
const phone = form.elements.phone;
const errors = ['name', 'email', 'phone', 'companyName', 'companyLocation', 'password', 'confirmPassword', 'terms'];
let role = new URLSearchParams(location.search).get('role') === 'employer' ? 'employer' : 'seeker';

function updateRole() {
  const isEmployer = role === 'employer';
  roleLabel.textContent = isEmployer ? 'Company / Employer' : 'Student / Job Seeker';
  document.getElementById('personal-name-field').hidden = isEmployer;
  form.elements.name.required = !isEmployer;
  companyNameField.hidden = !isEmployer;
  companyLocationField.hidden = !isEmployer;
  companyName.required = isEmployer;
  document.getElementById('email-label').textContent = isEmployer ? 'Company email' : 'Email';
  document.getElementById('phone-label').textContent = isEmployer ? 'Company phone' : 'Phone number';
  phone.required = isEmployer;
  form.elements.companyLocation.required = isEmployer;
  document.querySelectorAll('.role-card').forEach((button) => {
    const selected = button.dataset.role === role;
    button.setAttribute('aria-pressed', String(selected));
    button.classList.toggle('border-blue-600', selected);
    button.classList.toggle('bg-blue-50', selected);
    button.classList.toggle('border-slate-200', !selected);
    button.classList.toggle('bg-white', !selected);
    button.querySelector('.role-selected').hidden = !selected;
    button.querySelector('.role-selected').textContent = selected ? 'Selected' : 'Select';
    button.querySelector('svg').classList.toggle('text-blue-700', selected);
    button.querySelector('svg').classList.toggle('text-slate-500', !selected);
  });
  clearErrors();
}

function showError(id, message) {
  const input = document.getElementById(id);
  const error = document.getElementById(`${id}-error`);
  error.textContent = message;
  error.hidden = !message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
}

function clearErrors() {
  errors.forEach((id) => showError(id, ''));
  feedback.innerHTML = '';
}

function validate() {
  clearErrors();
  let valid = true;
  const email = form.elements.email;
  const password = form.elements.password.value;
  const confirmation = form.elements.confirmPassword.value;

  if (role === 'employer' && !companyName.value.trim()) {
    showError('companyName', 'Company name is required.');
    valid = false;
  } else if (role === 'seeker' && !form.elements.name.value.trim()) {
    showError('name', 'Full name is required.');
    valid = false;
  }
  if (!email.value.trim()) {
    showError('email', 'Email is required.');
    valid = false;
  } else if (email.validity.typeMismatch) {
    showError('email', 'Enter a valid email address.');
    valid = false;
  }
  if (role === 'employer' && !phone.value.trim()) {
    showError('phone', 'Company phone is required.');
    valid = false;
  }
  if (role === 'employer' && !form.elements.companyLocation.value.trim()) {
    showError('companyLocation', 'Company location is required.');
    valid = false;
  }
  if (!/(?=.*\d).{8,}/.test(password)) {
    showError('password', 'Use at least 8 characters and include a number.');
    valid = false;
  }
  if (!confirmation) {
    showError('confirmPassword', 'Please confirm your password.');
    valid = false;
  } else if (password !== confirmation) {
    showError('confirmPassword', 'Passwords do not match.');
    valid = false;
  }
  const terms = document.getElementById('terms');
  if (!terms.checked) {
    showError('terms', 'Please agree to the Terms and Privacy Policy.');
    valid = false;
  }
  return valid;
}

document.getElementById('role-choice').addEventListener('click', (event) => {
  const button = event.target.closest('.role-card');
  if (!button) return;
  role = button.dataset.role;
  updateRole();
});

form.addEventListener('input', (event) => {
  if (errors.includes(event.target.id)) showError(event.target.id, '');
});
form.addEventListener('change', (event) => {
  if (event.target.id === 'terms') showError('terms', '');
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!validate()) return;

  const body = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    password: form.elements.password.value,
    role,
    phone: form.elements.phone.value.trim(),
  };
  if (role === 'employer') {
    body.companyName = companyName.value.trim();
    body.name = companyName.value.trim();
    body.companyPhone = phone.value.trim();
    body.companyLocation = form.elements.companyLocation.value.trim();
  }

  submit.disabled = true;
  try {
    const result = await api('/auth/register', { method: 'POST', body });
    session.set(result.token, result.user);
    feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Account created. Redirecting to your dashboard…</p>';
    window.setTimeout(() => {
      location.replace(result.user.role === 'employer' ? 'employer.html' : 'student.html');
    }, 650);
  } catch (error) {
    submit.disabled = false;
    if (/email already registered/i.test(error.message)) {
      showError('email', 'This email is already registered. Sign in instead.');
    } else {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  }
});

updateRole();
