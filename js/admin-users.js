if (requireRolePage('admin')) {
  renderAdminShell('users');
  const query = document.getElementById('q');
  const role = document.getElementById('role');
  const status = document.getElementById('status');
  const list = document.getElementById('user-list');
  const feedback = document.getElementById('feedback');
  let page = 1;
  let rows = [];

  async function load() {
    try {
      const params = new URLSearchParams({ q: query.value.trim(), role: role.value, status: status.value, page, limit: 20 });
      const data = await api(`/admin/users?${params}`);
      rows = data.users;
      document.getElementById('count').textContent = `${rows.length} users on this page`;
      document.getElementById('page').textContent = `Page ${data.page}`;
      document.getElementById('previous').disabled = page <= 1;
      document.getElementById('next').disabled = rows.length < data.limit;
      list.innerHTML = rows.length ? `<table class="w-full min-w-[700px] text-left text-sm"><thead class="bg-slate-50 text-xs uppercase text-slate-500"><tr><th class="p-3">Name</th><th class="p-3">Email</th><th class="p-3">Role</th><th class="p-3">Status</th><th class="p-3">Action</th></tr></thead><tbody class="divide-y divide-slate-100">${rows.map((user) => `
        <tr><td class="p-3 font-semibold">${userText(user.name)}</td><td class="p-3">${userText(user.email)}</td><td class="p-3">${esc(user.role)}</td><td class="p-3">${esc(user.status)}</td><td class="p-3">${user.role === 'admin' ? '<span class="text-slate-400">Admin account</span>' : `<button class="user-toggle rounded border border-slate-300 px-3 py-1.5 text-xs font-bold" data-id="${esc(user.id)}" data-status="${esc(user.status)}">${user.status === 'active' ? 'Deactivate' : 'Activate'}</button>`}</td></tr>`).join('')}</tbody></table>`
        : '<p class="p-6 text-center text-sm text-slate-500">No users found.</p>';
    } catch (error) {
      list.innerHTML = `<p class="p-4 text-sm text-red-700">${esc(error.message)}</p>`;
    }
  }

  document.getElementById('search').addEventListener('click', () => { page = 1; load(); });
  query.addEventListener('keydown', (event) => { if (event.key === 'Enter') { page = 1; load(); } });
  document.getElementById('previous').addEventListener('click', () => { if (page > 1) { page -= 1; load(); } });
  document.getElementById('next').addEventListener('click', () => { page += 1; load(); });
  list.addEventListener('click', async (event) => {
    const button = event.target.closest('.user-toggle');
    if (!button) return;
    const next = button.dataset.status === 'active' ? 'inactive' : 'active';
    if (!window.confirm(`${next === 'inactive' ? 'Deactivate' : 'Reactivate'} this account?`)) return;
    try {
      const result = await api(`/admin/users/${encodeURIComponent(button.dataset.id)}/status`, { method: 'PATCH', body: { status: next } });
      feedback.innerHTML = `<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">${esc(result.message)}</p>`;
      await load();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });
  load();
}
