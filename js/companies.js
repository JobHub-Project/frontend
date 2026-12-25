renderNav('../');

const list = document.getElementById('company-list');
const count = document.getElementById('count');
const form = document.getElementById('company-search');
const sectorFilters = document.getElementById('sector-filters');
const query = new URLSearchParams(location.search);
const search = document.getElementById('q');
search.value = query.get('q') || '';
let companies = [];
const removedCompanyNames = new Set(['cambodia airports', 'cambodia angkor air']);
let selectedSector = 'all';

function companySector(company) {
  const industry = String(company.industry || '').toLowerCase();
  const name = String(company.name || '').toLowerCase();
  if (industry.includes('bank') || industry.includes('finance')) return 'banking';
  if (industry.includes('airport') || industry.includes('aviation')) return 'airports';
  if (industry.includes('retail') || industry.includes('telecom') || industry.includes('group') || name.includes('chip mong')) return 'retail';
  if (industry.includes('food') || industry.includes('beverage') || industry.includes('cafe') || industry.includes('hospitality') || industry.includes('restaurant')) return 'food-hospitality';
  if (industry.includes('healthcare') || industry.includes('education')) return 'healthcare-education';
  return 'other';
}

function renderCompanies() {
  const term = search.value.trim().toLowerCase();
  const filtered = companies.filter((company) =>
    (selectedSector === 'all' || companySector(company) === selectedSector) &&
    `${company.name} ${localizedCompanyName(company.name, company.khmer_name)} ${company.industry || ''}`.toLowerCase().includes(term)
  );
  count.textContent = currentLanguage() === 'km'
    ? `បង្ហាញក្រុមហ៊ុន ${khmerDigits(filtered.length)}`
    : `Showing ${filtered.length} ${filtered.length === 1 ? 'company' : 'companies'}`;
  list.innerHTML = filtered.length ? filtered.map((company) => `
    <a class="company-tile company-directory-card" href="company.html?name=${encodeURIComponent(company.name)}">
      ${companyArtwork(company.name, company.industry, 'company-directory-cover')}
      <div class="company-directory-info">
        <div class="company-directory-heading">
          ${companyLogo(company.name, 'h-11 w-11 rounded-xl')}
          <h3>${esc(localizedCompanyName(company.name, company.khmer_name))}</h3>
        </div>
        <p>${esc(localizedLabel(company.industry || 'Company'))}${company.location ? ` · ${esc(localizedLabel(company.location))}` : ''}</p>
        ${company.is_former ? `<span class="company-status-tag">${esc(localizedLabel('Former airport'))}</span>` : ''}
        <p class="company-directory-description">${esc(currentLanguage() === 'km' ? company.description_km || company.description || '' : company.description || '')}</p>
        <p>${currentLanguage() === 'km' ? khmerDigits(company.open_jobs) : Number(company.open_jobs).toLocaleString()} ${currentLanguage() === 'km' ? 'មុខតំណែងកំពុងជ្រើសរើស' : `open ${Number(company.open_jobs) === 1 ? 'job' : 'jobs'}`}</p>
      </div>
    </a>`).join('')
    : '<div class="col-span-full rounded-lg border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">No companies match your search. Try another name.</div>';
}

async function loadCompanies() {
  list.innerHTML = '<p class="text-sm text-slate-500">Loading companies…</p>';
  try {
    const apiCompanies = (await api('/companies?limit=50'))
      .filter((company) => !removedCompanyNames.has(company.name.toLowerCase()));
    const sampleCompanies = globalThis.JOBHUB_SAMPLE_COMPANIES || [];
    const apiNames = new Set(apiCompanies.map((company) => String(company.name || '').trim().toLowerCase()));
    companies = [
      ...apiCompanies,
      ...sampleCompanies.filter((company) => !apiNames.has(String(company.name || '').trim().toLowerCase())),
    ];
    renderCompanies();
    document.getElementById('company-data-status').textContent = '';
  } catch (error) {
    const sampleCompanies = globalThis.JOBHUB_SAMPLE_COMPANIES || [];
    if (sampleCompanies.length) {
      companies = sampleCompanies;
      renderCompanies();
      document.getElementById('company-data-status').textContent = 'Showing sample profiles while the backend is unavailable.';
    } else {
      count.textContent = '';
      list.innerHTML = `<div class="col-span-full rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
    }
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const params = new URLSearchParams();
  if (search.value.trim()) params.set('q', search.value.trim());
  location.href = `companies.html${params.toString() ? '?' + params : ''}`;
});
search.addEventListener('input', renderCompanies);
sectorFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-sector]');
  if (!button) return;
  selectedSector = button.dataset.sector;
  sectorFilters.querySelectorAll('[data-sector]').forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-pressed', String(active));
  });
  renderCompanies();
});
loadCompanies();
document.addEventListener('jobhub:languagechange', renderCompanies);
