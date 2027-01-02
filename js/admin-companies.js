if (requireRolePage('admin')) {
  renderAdminShell('companies');
  const query = document.getElementById('q');
  const status = document.getElementById('status');
  const list = document.getElementById('company-list');
  const feedback = document.getElementById('feedback');
  let page = 1;
  let companies = [];

  function safeWebsite(value) {
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }

  async function load() {
    list.innerHTML = '<p class="text-sm text-slate-500">Loading companies…</p>';
    try {
      const params = new URLSearchParams({ q: query.value.trim(), status: status.value, page, limit: 20 });
      const data = await api(`/admin/companies?${params}`);
      companies = data.companies;
      document.getElementById('page').textContent = `Page ${data.page} · ${companies.length} companies`;
      document.getElementById('previous').disabled = page <= 1;
      document.getElementById('next').disabled = companies.length < data.limit;
      list.innerHTML = companies.length ? companies.map((company) => `
        <article class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0"><h2 class="font-extrabold">${userText(company.name)}</h2><p class="mt-1 break-all text-sm text-slate-500">${userText(company.email)}</p><p class="mt-1 text-sm text-slate-500">${company.industry ? userText(company.industry) : localizedLabel('Industry not listed')} · ${company.location ? userText(company.location) : localizedLabel('Location not listed')}</p>
            ${safeWebsite(company.website) ? `<a class="mt-1 inline-block break-all text-sm text-blue-700 hover:underline" href="${esc(safeWebsite(company.website))}" target="_blank" rel="noopener noreferrer">${userText(company.website)}</a>` : ''}
            ${company.verification_reason ? `<p class="mt-2 text-sm text-red-700">Reason: ${userText(company.verification_reason)}</p>` : ''}</div>
            <span class="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold">${esc(company.verification_status)}</span>
          </div>
          <div class="mt-3">
            <a class="inline-flex items-center rounded border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50" href="company.html?name=${encodeURIComponent(company.name)}">View company details</a>
          </div>
          ${company.verification_status !== 'verified' ? `<div class="mt-3 flex flex-wrap gap-2"><button class="company-action rounded bg-emerald-700 px-3 py-2 text-sm font-bold text-white" data-id="${esc(company.id)}" data-status="verified">Verify</button><button class="company-action rounded border border-red-200 px-3 py-2 text-sm font-bold text-red-700" data-id="${esc(company.id)}" data-status="rejected">Reject</button></div>` : ''}
        </article>`).join('') : '<p class="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">No companies found.</p>';
    } catch (error) {
      list.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}</p>`;
    }
  }

  document.getElementById('search').addEventListener('click', () => { page = 1; load(); });
  query.addEventListener('keydown', (event) => { if (event.key === 'Enter') { page = 1; load(); } });
  document.getElementById('previous').addEventListener('click', () => { if (page > 1) { page -= 1; load(); } });
  document.getElementById('next').addEventListener('click', () => { page += 1; load(); });
  list.addEventListener('click', async (event) => {
    const button = event.target.closest('.company-action');
    if (!button) return;
    const reason = button.dataset.status === 'rejected' ? window.prompt('Reason for rejecting this company:') : '';
    if (button.dataset.status === 'rejected' && !reason?.trim()) return;
    const action = button.dataset.status === 'verified' ? 'Verify this company?' : 'Reject this company request?';
    if (!window.confirm(action)) return;
    try {
      const result = await api(`/admin/companies/${encodeURIComponent(button.dataset.id)}/verification`, {
        method: 'PATCH',
        body: { status: button.dataset.status, reason: reason || '' },
      });
      feedback.innerHTML = `<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">${esc(result.message)}</p>`;
      await load();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });
  load();
}
