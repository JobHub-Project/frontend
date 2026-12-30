// The public homepage is always guest/public navigation, even when another
// account session exists in browser storage.
const publicNavLinks = [
  ['home.html', 'Home', 'home.html'],
  ['jobs.html', 'Find Jobs', 'pages/jobs.html'],
  ['companies.html', 'Companies', 'pages/companies.html'],
  ['about.html', 'About Us', 'pages/about.html'],
];
const nav = document.getElementById('nav');
nav.innerHTML = `
  <nav class="site-nav"><div class="site-nav-inner">
    <a class="site-brand" href="home.html"><img class="site-brand-logo" src="img/jobhub-logo.png" alt="JobHub"></a>
    <button class="site-nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav-menu">
      <span></span><span></span><span></span>
    </button>
    <div id="site-nav-menu" class="site-nav-menu">
      <div class="site-nav-links">${publicNavLinks.map(([, label, href]) => `<a class="site-nav-link" href="${href}">${label}</a>`).join('')}</div>
      <div class="site-nav-actions">
        <a class="nav-sign-in" href="pages/login.html">Sign in</a>
        <a class="nav-sign-in" href="pages/register-employer.html">Company sign up</a>
        <a class="nav-post-job" href="pages/register.html">Create account</a>
      </div>
    </div>
  </div></nav>`;
const menu = nav.querySelector('#site-nav-menu');
const toggle = nav.querySelector('.site-nav-toggle');
toggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
menu.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  menu.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
});
setupLanguageToggle();
const form = document.getElementById('search');
const list = document.getElementById('jobs-list');
const count = document.getElementById('count');
const viewAll = document.getElementById('view-all');
const companyList = document.getElementById('company-list');
const companyDataStatus = document.getElementById('company-data-status');
const sampleCompanies = globalThis.JOBHUB_SAMPLE_COMPANIES || [];
const featuredCount = 6;
let showAllJobs = false;
let loadedJobs = [];
let featuredCompanies = [];
const fallbackJobs = globalThis.JOBHUB_SAMPLE_JOBS || [];

const jobSkills = [
  'IT Support', 'HTML / JavaScript', 'iOS / Android', 'Networking', 'MySQL / SQL',
  'Cybersecurity', 'UX / UI', 'Data Analysis', 'QA Testing', 'Agile / Scrum',
  'Sales', 'Digital Marketing', 'Accounting', 'Human Resources', 'Administration',
  'Graphic Design', 'Customer Service', 'Translation', 'Inventory', 'Retail Management',
];

function badge(text, color) {
  return `<span class="rounded-full px-2 py-1 text-[10px] font-semibold ${color}">${esc(text)}</span>`;
}

function renderJobs() {
  const visibleJobs = showAllJobs ? loadedJobs : loadedJobs.slice(0, featuredCount);
  count.textContent = loadedJobs.length && loadedJobs.every((job) => job.is_sample)
    ? `${loadedJobs.length} ${localizedLabel('Preview roles')}`
    : `${loadedJobs.length} open ${loadedJobs.length === 1 ? 'job' : 'jobs'}`;
  viewAll.classList.toggle('hidden', loadedJobs.length <= featuredCount);
  viewAll.innerHTML = showAllJobs ? 'Show recent jobs <span aria-hidden="true">↑</span>' : 'View all jobs <span aria-hidden="true">→</span>';

  list.innerHTML = visibleJobs.length ? visibleJobs.map((job) => {
    const mode = job.work_arrangement || (job.location && job.location.toLowerCase() === 'remote' ? 'Remote' : 'On-site');
    const jobType = ({
      'full-time': 'Full-time',
      'part-time': 'Part-time',
      internship: 'Internship',
      contract: 'Contract',
    })[job.job_type] || job.job_type || 'Full-time';
    const skill = job.featured_skill || jobSkills[(Number(job.id) - 1 + jobSkills.length) % jobSkills.length];
    return `
      <article class="home-job-card flex flex-col rounded-lg border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5">
        ${job.image ? `<img class="mb-3 h-28 w-full rounded-md object-cover" src="${esc(job.image)}" alt="${esc(localizedLabel('A web developer working at a computer'))}" loading="lazy">` : ''}
        <div class="home-job-card-header">
          <div class="flex min-w-0 items-center gap-3">
            ${companyLogo(job.company, 'h-10 w-10 rounded-xl')}
            <div class="min-w-0">
              <h3 class="truncate text-sm font-extrabold text-slate-800">${esc(localizedJobTitle(job.title))}</h3>
              <p class="mt-0.5 truncate text-xs text-slate-500">${esc(localizedCompanyName(job.company || 'Company', job.company_khmer_name))}</p>
            </div>
          </div>
          ${job.is_sample ? `<span class="home-preview-label">${esc(localizedLabel('Preview'))}</span>` : ''}
        </div>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${badge(localizedLabel(mode), 'bg-blue-100 text-blue-800')}
          ${badge(localizedLabel(jobType), 'bg-emerald-100 text-emerald-800')}
          ${badge(localizedLabel(skill), 'bg-violet-100 text-violet-800')}
        </div>
        <p class="home-job-description mt-3">${esc(localizedJobDescription(job))}</p>
        <div class="mt-3 flex items-center justify-between gap-2 text-xs">
          <span class="truncate text-slate-500"><span aria-hidden="true">⌖</span> ${esc(localizedLabel(job.location || 'Location not listed'))}</span>
          <span class="home-job-salary text-right font-semibold text-slate-800">${esc(salaryCompact(job))}</span>
        </div>
        <a class="mt-auto block rounded bg-[#2563EB] px-3 py-2 text-center text-xs font-bold text-white no-underline transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200" href="pages/job.html?id=${encodeURIComponent(job.id)}">View Details</a>
      </article>`;
  }).join('') : '<div class="col-span-full rounded-lg border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">No jobs match your search. Try another keyword or location.</div>';

  document.getElementById('active-opportunities').textContent = loadedJobs.length.toLocaleString();
}

function renderPartnerCompanies() {
  document.getElementById('partner-count').textContent = featuredCompanies.length.toLocaleString();
  companyList.innerHTML = featuredCompanies.slice(0, 6).map((company) => `
    <a class="partner-company-card" href="pages/company.html?name=${encodeURIComponent(company.name)}">
      ${companyArtwork(company.name, company.industry, 'partner-company-cover')}
      <div class="partner-company-info">
        ${companyLogo(company.name, 'h-10 w-10 rounded-xl')}
        <div>
          <strong>${esc(localizedCompanyName(company.name, company.khmer_name))}</strong>
          <span>${esc(localizedLabel(company.industry || 'Company'))}</span>
        </div>
      </div>
    </a>`).join('');
}

async function loadFeaturedCompanies() {
  companyList.innerHTML = '<p class="text-sm text-slate-500">Loading companies…</p>';
  try {
    featuredCompanies = await api('/companies?limit=50');
    renderPartnerCompanies();
    companyDataStatus.textContent = '';
  } catch (error) {
    if (sampleCompanies.length) {
      featuredCompanies = sampleCompanies;
      renderPartnerCompanies();
      companyDataStatus.textContent = 'Showing sample company profiles while the backend is unavailable.';
    } else {
      companyList.innerHTML = `<p class="text-sm text-red-700">${esc(error.message)}. Please try again.</p>`;
    }
  }
}

async function load() {
  const params = new URLSearchParams([...new FormData(form)].filter(([, v]) => v));
  params.set('limit', '50');
  showAllJobs = false;
  list.innerHTML = '<p class="py-3 text-sm text-slate-500">Loading jobs…</p>';
  try {
    const { jobs } = await api('/jobs?' + params);
    loadedJobs = jobs;
    renderJobs();
    document.getElementById('home-data-status').textContent = '';
  } catch (e) {
    const keyword = String(params.get('q') || '').toLowerCase();
    const location = String(params.get('location') || '').toLowerCase();
    loadedJobs = fallbackJobs.filter((job) =>
      (!keyword || `${job.title} ${job.company} ${job.featured_skill}`.toLowerCase().includes(keyword)) &&
      (!location || job.location.toLowerCase().includes(location))
    );
    renderJobs();
    document.getElementById('home-data-status').textContent = 'Showing featured sample jobs while the backend is unavailable.';
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const params = new URLSearchParams([...new FormData(form)].filter(([, value]) => value));
  location.href = `pages/jobs.html${params.size ? '?' + params : ''}`;
});
viewAll.addEventListener('click', () => {
  showAllJobs = !showAllJobs;
  renderJobs();
});
document.addEventListener('jobhub:languagechange', () => {
  renderJobs();
  renderPartnerCompanies();
});
load();
loadFeaturedCompanies();
