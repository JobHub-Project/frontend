if (requireRolePage('admin')) {
  renderAdminShell('profile');

  const feedback = document.getElementById('feedback');
  api('/auth/me').then(({ user }) => {
    if (!user || user.role !== 'admin') {
      throw new Error('Could not load the administrator profile.');
    }
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
  }).catch((error) => {
    document.getElementById('profile-name').textContent = 'Unavailable';
    document.getElementById('profile-email').textContent = 'Unavailable';
    notice(feedback, error.message);
  });
}
