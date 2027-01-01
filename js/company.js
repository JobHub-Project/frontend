renderNav('../');

const name = new URLSearchParams(location.search).get('name') || '';
const profile = document.getElementById('company-profile');
const jobList = document.getElementById('company-jobs');
const jobCount = document.getElementById('job-count');
let company = null;
let matchingJobs = [];

function renderCompanyProfile() {
  const displayName = localizedCompanyName(company?.name || name, company?.khmer_name);
  const description = currentLanguage() === 'km'
    ? company?.description_km || company?.description || `ស្វែងយល់អំពីឱកាសអាជីពនៅ ${displayName}។`
    : company?.description || `Explore current opportunities from ${displayName} and find a role that matches your skills.`;
  const exampleRoles = currentLanguage() === 'km'
    ? company?.example_roles_km || []
    : company?.example_roles_en || [];
  const details = [company?.industry, matchingJobs[0]?.location || company?.location]
    .filter(Boolean)
    .map(localizedLabel)
    .join(' · ') || localizedLabel('Location not listed');

  document.getElementById('crumb').textContent = displayName || 'Company';
  document.title = `${displayName || 'Company'} – JobHub`;
  profile.innerHTML = `
    <section class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      ${companyArtwork(name, company?.industry, 'h-36 sm:h-48')}
      <div class="relative z-10 p-6">
        <div class="-mt-14 mb-3">
          ${companyLogo(name, 'h-20 w-20 rounded-full border-4 border-white shadow-sm')}
        </div>
        <h1 class="text-2xl font-extrabold">${esc(displayName)}</h1>
        <p class="mt-1 text-sm text-slate-500">${esc(details)}</p>
        ${company?.is_former ? `<span class="company-status-tag mt-2">${esc(localizedLabel('Former airport'))}</span><p class="mt-2 text-xs text-slate-500">${esc(localizedLabel('Historical profile; no current job openings.'))}</p>` : ''}
        ${company?.is_sample ? `<p class="mt-3 text-xs text-slate-500">${esc(localizedLabel('Reference profile; verify current details with the company.'))}</p>` : ''}
        <div class="mt-6 border-t border-slate-100 pt-5">
          <h2 class="font-bold">${esc(localizedLabel('About the company'))}</h2>
          <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">${esc(description)}</p>
          ${exampleRoles.length ? `
            <div class="mt-5">
              <h3 class="font-bold">${esc(localizedLabel('Example career areas'))}</h3>
              <p class="mt-1 text-xs text-slate-500">${esc(localizedLabel('These are examples, not live job postings.'))}</p>
              <ul class="mt-2 flex flex-wrap gap-2">${exampleRoles.map((role) => `<li class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">${esc(role)}</li>`).join('')}</ul>
            </div>` : ''}
          ${safeWebsite(company?.website) ? `<a class="mt-3 inline-block text-sm font-semibold text-blue-700 hover:underline" href="${esc(safeWebsite(company.website))}" target="_blank" rel="noopener noreferrer">${esc(localizedLabel('Visit company website'))}</a>` : ''}
        </div>
      </div>
    </section>`;
}

function renderJob(job) {
  return `
    <article class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 class="font-extrabold">${esc(localizedJobTitle(job.title))}</h3>
      ${job.is_sample ? `<span class="company-status-tag">${esc(localizedLabel('Preview'))}</span><p class="mt-2 text-xs text-slate-500">${esc(localizedLabel('Preview listing only; not a current vacancy.'))}</p>` : ''}
      <p class="mt-1 text-sm text-slate-500">${esc(job.location || localizedLabel('Location not listed'))} · ${esc(localizedLabel(String(job.job_type || '').replace(/-/g, ' ')))}</p>
      <p class="mt-2 text-sm font-semibold">${esc(salary(job))}</p>
      <a class="mt-3 block rounded bg-[#2563EB] px-4 py-2 text-center text-sm font-bold text-white no-underline hover:bg-blue-700" href="job.html?id=${encodeURIComponent(job.id)}">View Details</a>
    </article>`;
}

function renderJobs() {
  const previewCount = matchingJobs.filter((job) => job.is_sample).length;
  const previewsOnly = previewCount === matchingJobs.length && previewCount > 0;
  document.getElementById('company-jobs-heading').textContent = previewsOnly
    ? localizedLabel('Sample Job Options')
    : localizedLabel('Available Job Openings');
  jobCount.textContent = previewsOnly
    ? currentLanguage() === 'km'
      ? `${khmerDigits(previewCount)} ជម្រើសការងារគំរូ`
      : `${previewCount} sample job ${previewCount === 1 ? 'option' : 'options'}`
    : currentLanguage() === 'km'
      ? `${khmerDigits(matchingJobs.length)} មុខតំណែងកំពុងជ្រើសរើស`
      : `${matchingJobs.length} open ${matchingJobs.length === 1 ? 'position' : 'positions'}`;
  jobList.innerHTML = matchingJobs.length ? matchingJobs.map(renderJob).join('')
    : '<div class="col-span-full rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600">No open positions right now. Check back soon or browse other jobs.</div>';
}

function safeWebsite(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

(async () => {
  if (!name) {
    profile.innerHTML = '<div class="rounded border border-slate-200 bg-white p-5">Company name is missing.</div>';
    return;
  }
  try {
    const [companies, { jobs }] = await Promise.all([
      api(`/companies?q=${encodeURIComponent(name)}`),
      api(`/jobs?q=${encodeURIComponent(name)}&limit=50`),
    ]);
    const sampleCompanies = globalThis.JOBHUB_SAMPLE_COMPANIES || [];
    company = companies.find((item) => item.name.toLowerCase() === name.toLowerCase())
      || sampleCompanies.find((item) => item.name.toLowerCase() === name.toLowerCase());
    matchingJobs = jobs.filter((job) => String(job.company).toLowerCase() === name.toLowerCase());
    if (!matchingJobs.length && company && !company.is_former) {
      matchingJobs = (globalThis.JOBHUB_COMPANY_PREVIEW_JOBS || [])
        .filter((job) => job.company.toLowerCase() === name.toLowerCase());
    }
    renderCompanyProfile();
    renderJobs();
  } catch (error) {
    const sampleCompanies = globalThis.JOBHUB_SAMPLE_COMPANIES || [];
    company = sampleCompanies.find((item) => item.name.toLowerCase() === name.toLowerCase());
    if (company) {
      matchingJobs = company.is_former ? [] : (globalThis.JOBHUB_COMPANY_PREVIEW_JOBS || [])
        .filter((job) => job.company.toLowerCase() === name.toLowerCase());
      renderCompanyProfile();
      renderJobs();
    } else {
      profile.innerHTML = `<div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">${esc(error.message)}. Please try again.</div>`;
    }
  }
})();

document.addEventListener('jobhub:languagechange', () => {
  renderCompanyProfile();
  renderJobs();
});
