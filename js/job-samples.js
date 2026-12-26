const jobhubSampleJobs = [
  {
    id: 21, title: 'អ្នកអភិវឌ្ឍន៍វេបកម្រិតដំបូង (Junior Web Developer)',
    company: 'Sample Employer', company_khmer_name: 'ក្រុមហ៊ុនគំរូ', location: 'Phnom Penh',
    job_type: 'full-time', salary_min: 500, salary_max: 900, salary_period: 'month',
    status: 'open', category: 'Software Development', work_arrangement: 'On-site',
    experience_level: 'Entry-level', featured_skill: 'HTML / JavaScript', required_skills: 'HTML / JavaScript, Git',
    description_en: 'Help build and maintain web applications with a supportive product team. This sample listing is for preview only, not a live vacancy.',
    description_km: 'ជួយបង្កើត និងថែទាំកម្មវិធីគេហទំព័រជាមួយក្រុមផលិតផល។ ការប្រកាសគំរូនេះសម្រាប់មើលជាមុន មិនមែនជាការជ្រើសរើសពិតប្រាកដទេ។',
    is_sample: true,
  },
  {
    id: 22, title: 'ជំនួយការទីផ្សារឌីជីថល (Digital Marketing Assistant)',
    company: 'Sample Employer', company_khmer_name: 'ក្រុមហ៊ុនគំរូ', location: 'Phnom Penh',
    job_type: 'full-time', salary_min: 350, salary_max: 600, salary_period: 'month',
    status: 'open', category: 'Marketing', work_arrangement: 'Hybrid',
    experience_level: 'Entry-level', featured_skill: 'Digital Marketing', required_skills: 'Social Media, Content Writing',
    description_en: 'Support social media campaigns, prepare content, and track engagement metrics. This sample listing is for preview only, not a live vacancy.',
    description_km: 'ជួយរៀបចំយុទ្ធនាការបណ្តាញសង្គម បង្កើតមាតិកា និងតាមដានសូចនាករចូលរួម។ ការប្រកាសគំរូនេះសម្រាប់មើលជាមុន មិនមែនជាការជ្រើសរើសពិតប្រាកដទេ។',
    is_sample: true,
  },
  {
    id: 23, title: 'បុគ្គលិកសេវាអតិថិជន (Customer Service Officer)',
    company: 'Sample Employer', company_khmer_name: 'ក្រុមហ៊ុនគំរូ', location: 'Siem Reap Province',
    job_type: 'full-time', salary_min: 300, salary_max: 500, salary_period: 'month',
    status: 'open', category: 'Customer Service', work_arrangement: 'On-site',
    experience_level: 'Entry-level', featured_skill: 'Customer Service', required_skills: 'Communication, Khmer, English',
    description_en: 'Assist customers, answer questions, and help resolve service requests. This sample listing is for preview only, not a live vacancy.',
    description_km: 'ជួយអតិថិជន ឆ្លើយសំណួរ និងដោះស្រាយសំណើសេវាកម្ម។ ការប្រកាសគំរូនេះសម្រាប់មើលជាមុន មិនមែនជាការជ្រើសរើសពិតប្រាកដទេ។',
    is_sample: true,
  },
  {
    id: 24, title: 'ជំនួយការគណនេយ្យ (Accounting Assistant)',
    company: 'Sample Employer', company_khmer_name: 'ក្រុមហ៊ុនគំរូ', location: 'Phnom Penh',
    job_type: 'full-time', salary_min: 350, salary_max: 600, salary_period: 'month',
    status: 'open', category: 'Finance & Accounting', work_arrangement: 'On-site',
    experience_level: 'Entry-level', featured_skill: 'Accounting', required_skills: 'Bookkeeping, Excel',
    description_en: 'Assist with invoices, expense records, and routine financial reports. This sample listing is for preview only, not a live vacancy.',
    description_km: 'ជួយរៀបចំវិក្កយបត្រ កំណត់ត្រាចំណាយ និងរបាយការណ៍ហិរញ្ញវត្ថុប្រចាំថ្ងៃ។ ការប្រកាសគំរូនេះសម្រាប់មើលជាមុន មិនមែនជាការជ្រើសរើសពិតប្រាកដទេ។',
    is_sample: true,
  },
  {
    id: 25, title: 'ជំនួយការប្រតិបត្តិការអាកាសយានដ្ឋាន (Airport Operations Assistant)',
    company: 'Sample Employer', company_khmer_name: 'ក្រុមហ៊ុនគំរូ', location: 'Kandal Province',
    job_type: 'full-time', salary_min: 400, salary_max: 700, salary_period: 'month',
    status: 'open', category: 'Airport Operations', work_arrangement: 'On-site',
    experience_level: 'Entry-level', featured_skill: 'Customer Service', required_skills: 'Communication, English, Operations',
    description_en: 'Support passenger services and coordinate day-to-day terminal operations. This sample listing is for preview only, not a live vacancy.',
    description_km: 'ជួយផ្តល់សេវាអ្នកដំណើរ និងសម្របសម្រួលប្រតិបត្តិការប្រចាំថ្ងៃនៅស្ថានីយ។ ការប្រកាសគំរូនេះសម្រាប់មើលជាមុន មិនមែនជាការជ្រើសរើសពិតប្រាកដទេ។',
    is_sample: true,
  },
  {
    id: 26, title: 'អ្នកហាត់ការវិភាគទិន្នន័យ (Data Analyst Intern)',
    company: 'Sample Employer', company_khmer_name: 'ក្រុមហ៊ុនគំរូ', location: 'Phnom Penh',
    job_type: 'internship', salary_min: 250, salary_max: 400, salary_period: 'month',
    status: 'open', category: 'Data Science', work_arrangement: 'Hybrid',
    experience_level: 'Internship', featured_skill: 'Data Analysis', required_skills: 'Excel, SQL, Data Visualization',
    description_en: 'Help organize data, prepare reports, and support business analysis projects. This sample listing is for preview only, not a live vacancy.',
    description_km: 'ជួយរៀបចំទិន្នន័យ បង្កើតរបាយការណ៍ និងគាំទ្រគម្រោងវិភាគអាជីវកម្ម។ ការប្រកាសគំរូនេះសម្រាប់មើលជាមុន មិនមែនជាការជ្រើសរើសពិតប្រាកដទេ។',
    is_sample: true,
  },
];

function previewSalaryForRole(role) {
  const normalizedRole = role.toLowerCase();
  if (/developer|engineer|it |software|network|data/.test(normalizedRole)) return [500, 900];
  if (/account|finance|credit|loan|quality|management/.test(normalizedRole)) return [400, 700];
  if (/marketing|sales|digital|property|supply/.test(normalizedRole)) return [350, 650];
  return [300, 550];
}

const jobhubCompanyPreviewJobs = (globalThis.JOBHUB_SAMPLE_COMPANIES || [])
  .filter((company) => !company.is_former && company.example_roles_en?.length)
  .flatMap((company, companyIndex) => {
    const roleCount = companyIndex % 2 === 0 ? 2 : 1;
    const companySlug = company.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return company.example_roles_en.slice(0, roleCount).map((role, roleIndex) => {
      const roleKhmer = company.example_roles_km?.[roleIndex] || role;
      const [salaryMin, salaryMax] = previewSalaryForRole(role);
      return {
        id: `sample-${companySlug}-${roleIndex + 1}`,
        title: `${roleKhmer} (${role})`,
        company: company.name,
        company_khmer_name: company.khmer_name,
        location: company.location || 'Cambodia',
        job_type: 'full-time',
        status: 'open',
        category: company.industry,
        work_arrangement: 'On-site',
        experience_level: 'Entry-level',
        salary_min: salaryMin,
        salary_max: salaryMax,
        salary_period: 'month',
        description_en: `${role} is an example career option at ${company.name}. This preview is not a live vacancy.`,
        description_km: `${roleKhmer} ជាឧទាហរណ៍ផ្នែកការងារនៅ ${company.khmer_name || company.name}។ ការបង្ហាញនេះមិនមែនជាការជ្រើសរើសពិតប្រាកដទេ។`,
        responsibilities: `Support daily ${role.toLowerCase()} activities, work with the team, maintain accurate records, and provide reliable service to customers or internal departments.`,
        requirements: `Entry-level experience or relevant studies, good communication skills, willingness to learn, and the ability to work in a team.`,
        required_skills: `${role}, Communication, Teamwork, Time Management`,
        is_sample: true,
      };
    });
  });

globalThis.JOBHUB_SAMPLE_JOBS = jobhubSampleJobs;
globalThis.JOBHUB_COMPANY_PREVIEW_JOBS = jobhubCompanyPreviewJobs;
