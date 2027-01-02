renderNav('../');

const form = document.getElementById('search');
const list = document.getElementById('job-list');
const count = document.getElementById('count');
const pagination = document.getElementById('pagination');
const feedback = document.getElementById('feedback');
const promotedSection = document.getElementById('promoted-section');
const promotedList = document.getElementById('promoted-list');
const perPage = 3;
let allJobs = [];
let currentPage = 1;

const query = new URLSearchParams(location.search);
document.getElementById('q').value = query.get('q') || '';
const initialLocation = query.get('location') || '';
const initialType = query.get('type') || '';

function arrangement(job) {
  const place = String(job.work_arrangement || '').toLowerCase();
  if (place) return place;
  const locationValue = String(job.location || '').toLowerCase();
  return locationValue === 'remote' ? 'remote' : locationValue.includes('hybrid') ? 'hybrid' : 'on-site';
}

function jobTypeLabel(job) {
  return displayJobType(job.job_type);
}

function filteredJobs() {
  const term = document.getElementById('q').value.trim().toLowerCase();
  const selectedLocation = document.getElementById('location').value.toLowerCase();
  const selectedType = document.getElementById('top-type').value;
  const types = [...document.querySelectorAll('input[name="type"]:checked')].map((input) => input.value);
  const arrangements = [...document.querySelectorAll('input[name="arrangement"]:checked')].map((input) => input.value);
  const experience = [...document.querySelectorAll('input[name="experience"]:checked')].map((input) => input.value);
  const minimumSalary = Number(document.getElementById('salary-min-filter').value) || 0;
  const maximumSalary = Number(document.getElementById('salary-max-filter').value) || 0;
  const filtered = allJobs.filter((job) =>
    (!term || `${job.title} ${job.company} ${localizedCompanyName(job.company, job.company_khmer_name)} ${job.description || ''}`.toLowerCase().includes(term)) &&
    (!selectedLocation || String(job.location || '').toLowerCase() === selectedLocation) &&
    (!selectedType || job.job_type === selectedType) &&
    (!types.length || types.includes(job.job_type)) &&
    (!arrangements.length || arrangements.includes(arrangement(job))) &&
    (!experience.length || experience.includes(String(job.experience_level || '').toLowerCase())) &&
    (!minimumSalary || Number(job.salary_max || job.salary_min || 0) >= minimumSalary) &&
    (!maximumSalary || Number(job.salary_min || job.salary_max || 0) <= maximumSalary)
  );
  if (document.getElementById('sort').value === 'salary') {
    filtered.sort((a, b) => Number(b.salary_max || b.salary_min || 0) - Number(a.salary_max || a.salary_min || 0));
  }
  return filtered;
}

function renderJobCard(job) {
  return `
    <article class="job-result">
      <div class="job-result-main">
        ${companyLogo(job.company, 'h-10 w-10 rounded-full')}
        <div class="job-result-copy">
          ${job.is_featured ? '<span class="mb-1 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">Featured</span>' : ''}
          <a class="job-result-title" href="job.html?id=${encodeURIComponent(job.id)}">${userText(localizedJobTitle(job.title))}</a>
          <a class="job-result-company" href="company.html?name=${encodeURIComponent(job.company || '')}">${userText(localizedCompanyName(job.company || 'Company', job.company_khmer_name))}</a>
          <div class="job-result-tags">
            <span>${userText(jobTypeLabel(job))}</span>
            <span>${userText(({ remote: 'Remote', 'on-site': 'On-site', hybrid: 'Hybrid' })[arrangement(job)] || arrangement(job))}</span>
          </div>
          <p class="job-result-location">${job.location ? userText(job.location) : localizedLabel('Location not listed')}</p>
        </div>
        <div class="job-result-actions">
          <span class="job-result-salary">${esc(salaryUsdRange(job))}</span>
          <button class="save-job" type="button" data-job-id="${esc(job.id)}" aria-label="Save ${esc(localizedJobTitle(job.title))}" title="Save job">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.75L6 21V4.75Zm2 .25v12.4l4-2.5 4 2.5V5H8Z"/></svg>
          </button>
        </div>
      </div>
    </article>`;
}

function populateLocations() {
  const locationSelect = document.getElementById('location');
  const currentLocation = locationSelect.value || initialLocation;
  const locations = [...new Set(allJobs.map((job) => job.location).filter(Boolean))].sort();
  locationSelect.innerHTML = '<option value="">All Locations</option>' + locations.map((value) =>
    `<option value="${esc(value)}" translate="no">${esc(value)}</option>`
  ).join('');
  if (locations.includes(currentLocation)) locationSelect.value = currentLocation;
  if (['full-time', 'part-time', 'internship', 'contract'].includes(initialType)) {
    document.getElementById('top-type').value = initialType;
  }
}

function updateFilterCount() {
  const checked = document.querySelectorAll('#filter-panel input[type="checkbox"]:checked').length;
  const salaryFields = ['salary-min-filter', 'salary-max-filter'];
  const salaryCount = salaryFields.filter((id) => document.getElementById(id).value.trim()).length;
  const total = checked + salaryCount;
  document.getElementById('filter-count').textContent = total ? `(${total})` : '';
}

function render() {
  const matchingJobs = filteredJobs();
  const promotedJobs = matchingJobs.filter((job) => job.is_featured);
  const jobs = matchingJobs.filter((job) => !job.is_featured);
  promotedSection.hidden = promotedJobs.length === 0;
  promotedList.innerHTML = promotedJobs.map(renderJobCard).join('');
  const pageCount = Math.max(1, Math.ceil(jobs.length / perPage));
  currentPage = Math.min(currentPage, pageCount);
  const startIndex = (currentPage - 1) * perPage;
  const first = jobs.length ? startIndex + 1 : 0;
  const visible = jobs.slice(startIndex, startIndex + perPage);
  const last = Math.min(startIndex + perPage, jobs.length);
  count.textContent = `Showing ${first}–${last} of ${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'}${promotedJobs.length ? ` · ${promotedJobs.length} promoted` : ''}`;
  list.innerHTML = visible.length ? visible.map(renderJobCard).join('')
    : promotedJobs.length ? ''
      : '<div class="rounded-lg border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">No jobs match your search. Try fewer filters or a different keyword.</div>';

  if (pageCount <= 1) {
    pagination.innerHTML = '';
  } else {
    const compact = window.matchMedia('(max-width: 760px)').matches;
    const pages = compact
      ? [...new Set([1, currentPage - 1, currentPage, currentPage + 1, pageCount].filter((page) => page >= 1 && page <= pageCount))]
      : Array.from({ length: pageCount }, (_, index) => index + 1);
    const pageButtons = pages.map((page, index) => {
      const previous = pages[index - 1];
      const ellipsis = previous && page - previous > 1
        ? '<span class="pagination-ellipsis" aria-hidden="true">…</span>'
        : '';
      return `${ellipsis}<button class="rounded border px-3 py-2 text-sm ${page === currentPage ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'}" type="button" data-page="${page}" aria-label="Page ${page}" aria-current="${page === currentPage ? 'page' : 'false'}">${page}</button>`;
    }).join('');
    pagination.innerHTML = `
      <button class="pagination-direction" type="button" data-page="${currentPage - 1}" aria-label="Previous page" ${currentPage <= 1 ? 'disabled' : ''}>Previous</button>
      ${pageButtons}
      <button class="pagination-direction" type="button" data-page="${currentPage + 1}" aria-label="Next page" ${currentPage >= pageCount ? 'disabled' : ''}>Next</button>`;
  }
}

async function load() {
  list.innerHTML = '<p class="py-4 text-sm text-slate-500">Loading jobs…</p>';
  try {
    const data = await api('/jobs?limit=50');
    allJobs = data.jobs;
    populateLocations();
    currentPage = 1;
    feedback.innerHTML = '';
    render();
  } catch (error) {
    allJobs = [
      ...(globalThis.JOBHUB_SAMPLE_JOBS || []),
      ...(globalThis.JOBHUB_COMPANY_PREVIEW_JOBS || []),
    ];
    if (allJobs.length) {
      populateLocations();
      currentPage = 1;
      feedback.innerHTML = '<p class="mb-3 rounded border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800" role="status">Showing sample jobs while the backend is unavailable.</p>';
      render();
    } else {
      list.innerHTML = `<div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
    }
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  currentPage = 1;
  render();
});
document.getElementById('location').addEventListener('change', () => { currentPage = 1; render(); });
document.getElementById('top-type').addEventListener('change', () => { currentPage = 1; render(); });
const filterPanel = document.getElementById('filter-panel');
const filterBackdrop = document.getElementById('filter-backdrop');
const filterToggle = document.getElementById('open-filter');
function closeFilters() {
  filterPanel.classList.remove('is-open');
  filterBackdrop.hidden = true;
  filterPanel.removeAttribute('role');
  filterPanel.removeAttribute('aria-modal');
  filterToggle.setAttribute('aria-expanded', 'false');
  filterToggle.focus();
}
filterToggle.addEventListener('click', () => {
  filterPanel.classList.add('is-open');
  filterBackdrop.hidden = false;
  filterPanel.setAttribute('role', 'dialog');
  filterPanel.setAttribute('aria-modal', 'true');
  filterToggle.setAttribute('aria-expanded', 'true');
  document.getElementById('close-filter').focus();
});
document.getElementById('close-filter').addEventListener('click', closeFilters);
filterBackdrop.addEventListener('click', closeFilters);
document.getElementById('apply-filters').addEventListener('click', () => {
  currentPage = 1;
  render();
  updateFilterCount();
  closeFilters();
});
document.getElementById('sort').addEventListener('change', () => { currentPage = 1; render(); });
document.getElementById('clear').addEventListener('click', () => {
  document.querySelectorAll('#filter-panel input[type="checkbox"]').forEach((input) => { input.checked = false; });
  document.getElementById('salary-min-filter').value = '';
  document.getElementById('salary-max-filter').value = '';
  currentPage = 1;
  updateFilterCount();
  render();
  closeFilters();
});
document.getElementById('filter-panel').addEventListener('input', updateFilterCount);
document.addEventListener('keydown', (event) => {
  if (!filterPanel.classList.contains('is-open')) return;
  if (event.key === 'Escape') {
    closeFilters();
    return;
  }
  if (event.key === 'Tab') {
    const focusable = [...filterPanel.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]')]
      .filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
pagination.addEventListener('click', (event) => {
  const button = event.target.closest('[data-page]');
  if (!button || button.disabled) return;
  const pageCount = Math.max(1, Math.ceil(filteredJobs().length / perPage));
  currentPage = Math.min(pageCount, Math.max(1, Number(button.dataset.page)));
  render();
});
async function handleSaveClick(event) {
  const button = event.target.closest('.save-job');
  if (!button) return;
  if (!session.user || session.user.role !== 'student') {
    location.href = `login.html?next=${encodeURIComponent(location.pathname + location.search)}`;
    return;
  }
  try {
    await api(`/saved/${encodeURIComponent(button.dataset.jobId)}`, { method: 'POST' });
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.2 16.2-4-4 1.4-1.4 2.6 2.6 8.2-8.2 1.4 1.4-9.6 9.6Z"/></svg><span>Saved</span>';
    button.classList.add('is-saved');
    button.setAttribute('aria-label', 'Saved');
    button.title = 'Saved';
    button.disabled = true;
    feedback.innerHTML = '<p class="mb-3 rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">Job saved to your list.</p>';
  } catch (error) {
    feedback.innerHTML = `<p class="mb-3 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}</p>`;
  }
}
list.addEventListener('click', handleSaveClick);
promotedList.addEventListener('click', handleSaveClick);

load();
updateFilterCount();
document.addEventListener('jobhub:languagechange', () => { currentPage = 1; render(); updateFilterCount(); });
window.addEventListener('resize', () => render());
