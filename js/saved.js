if (requireRolePage('student')) {
  renderNav('../');

  const list = document.getElementById('saved-list');
  const feedback = document.getElementById('feedback');
  const count = document.getElementById('count');
  let savedJobs = [];

  function renderSaved() {
    count.textContent = `${savedJobs.length} saved ${savedJobs.length === 1 ? 'job' : 'jobs'}`;
    list.innerHTML = savedJobs.length ? savedJobs.map((job) => `
        <article class="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div>
            <h2 class="font-extrabold">${userText(localizedJobTitle(job.title))}</h2>
            <p class="mt-1 text-sm text-slate-500">${userText(localizedCompanyName(job.company, job.company_khmer_name))} · ${job.location ? userText(job.location) : localizedLabel('Location not listed')}</p>
          </div>
          <div class="flex gap-2">
            <a class="rounded bg-[#2563EB] px-3 py-2 text-sm font-bold text-white no-underline hover:bg-blue-700" href="job.html?id=${encodeURIComponent(job.id)}">View Details</a>
            <button class="remove-saved rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-red-300 hover:text-red-700" type="button" data-id="${esc(job.id)}">Remove</button>
          </div>
        </article>`).join('')
        : '<div class="rounded-lg border border-slate-200 bg-white p-8 text-center"><h2 class="font-bold">No saved jobs yet</h2><p class="mt-2 text-sm text-slate-500">Save a job from search results to keep it here.</p><a class="mt-4 inline-block text-sm font-bold text-blue-700" href="jobs.html">Find Jobs</a></div>';
  }

  async function loadSaved() {
    try {
      savedJobs = await api('/saved');
      renderSaved();
    } catch (error) {
      list.innerHTML = `<div class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
    }
  }

  list.addEventListener('click', async (event) => {
    const button = event.target.closest('.remove-saved');
    if (!button || !window.confirm('Remove this job from your saved jobs?')) return;
    try {
      await api(`/saved/${encodeURIComponent(button.dataset.id)}`, { method: 'DELETE' });
      feedback.innerHTML = '<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Job removed from saved jobs.</p>';
      await loadSaved();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
    }
  });

  document.addEventListener('jobhub:languagechange', renderSaved);
  loadSaved();
}
