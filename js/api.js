const API = ['localhost', '127.0.0.1'].includes(location.hostname)
  ? 'http://localhost:5000/api'
  : new URL('/api', location.origin).href;
const frontendRoot = new URL('../', document.currentScript ? document.currentScript.src : location.href);

function frontendAsset(path) {
  return new URL(path, frontendRoot).href;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function userText(value) {
  return `<span translate="no">${esc(value)}</span>`;
}

document.addEventListener('click', (event) => {
  const toggle = event.target.closest('.registration-password-toggle');
  if (!toggle) return;

  const input = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!input) return;

  const isVisible = input.type === 'text';
  input.type = isVisible ? 'password' : 'text';
  toggle.setAttribute('aria-label', `${isVisible ? 'Show' : 'Hide'} ${input.id === 'confirmPassword' ? 'confirm password' : 'password'}`);
  toggle.setAttribute('aria-pressed', String(!isVisible));
  toggle.classList.toggle('is-visible', !isVisible);
});

const UI_TRANSLATIONS = {
  'Home': 'ទំព័រដើម',
  'Find Jobs': 'ស្វែងរកការងារ',
  'Companies': 'ក្រុមហ៊ុន',
  'About Us': 'អំពីយើង',
  'Post a Job': 'ប្រកាសការងារ',
  'Sign In': 'ចូលគណនី',
  'Sign in': 'ចូលគណនី',
  'Sign in securely': 'ចូលគណនីដោយសុវត្ថិភាព',
  'Log out': 'ចេញពីគណនី',
  'Menu': 'ម៉ឺនុយ',
  'Close menu': 'បិទម៉ឺនុយ',
  'Dashboard': 'ផ្ទាំងគ្រប់គ្រង',
  'Banking & Finance': 'ធនាគារ និងហិរញ្ញវត្ថុ',
  'Airports & Aviation': 'អាកាសយានដ្ឋាន និងអាកាសចរណ៍',
  'Airport Operations': 'ប្រតិបត្តិការអាកាសយានដ្ឋាន',
  'Retail & Telecom': 'លក់រាយ និងទូរគមនាគមន៍',
  'Telecommunications': 'ទូរគមនាគមន៍',
  'Food & Beverage': 'ម្ហូបអាហារ និងភេសជ្ជៈ',
  'Airlines & Aviation': 'ក្រុមហ៊ុនអាកាសចរណ៍ និងអាកាសចរណ៍',
  'Business Group': 'ក្រុមហ៊ុនអាជីវកម្ម',
  'Phnom Penh': 'រាជធានីភ្នំពេញ',
  'Kandal Province': 'ខេត្តកណ្តាល',
  'Siem Reap Province': 'ខេត្តសៀមរាប',
  'Preah Sihanouk Province': 'ខេត្តព្រះសីហនុ',
  'Cambodia': 'កម្ពុជា',
  'Example career areas': 'ឧទាហរណ៍ផ្នែកការងារ',
  'These are examples, not live job postings.': 'ទាំងនេះជាឧទាហរណ៍ មិនមែនជាការប្រកាសជ្រើសរើសពិតប្រាកដទេ។',
  'Reference profile; verify current details with the company.': 'ព័ត៌មានសម្រាប់យោង សូមបញ្ជាក់ព័ត៌មានបច្ចុប្បន្នជាមួយក្រុមហ៊ុនផ្ទាល់។',
  'Job Matches': 'ការងារដែលត្រូវនឹងអ្នក',
  'Settings': 'ការកំណត់',
  'Log Out': 'ចេញពីគណនី',
  'Saved Jobs': 'ការងារដែលបានរក្សាទុក',
  'My Applications': 'ពាក្យដាក់ការងាររបស់ខ្ញុំ',
  'Profile': 'ប្រវត្តិរូប',
  'Notifications': 'ការជូនដំណឹង',
  'New job posted by': 'ការងារថ្មីបានប្រកាសដោយ',
  'No new job alerts yet.': 'មិនទាន់មានការជូនដំណឹងការងារថ្មីទេ។',
  'Profile photo': 'រូបថតប្រវត្តិរូប',
  'Profile Photo': 'រូបថតប្រវត្តិរូប',
  'Choose photo': 'ជ្រើសរើសរូបថត',
  'Upload photo': 'បង្ហោះរូបថត',
  'Uploading photo…': 'កំពុងបង្ហោះរូបថត…',
  'Profile photo updated.': 'បានធ្វើបច្ចុប្បន្នភាពរូបថតប្រវត្តិរូប។',
  'JPG, PNG, or WEBP up to 5 MB.': 'JPG, PNG ឬ WEBP ទំហំមិនលើស ៥ MB។',
  'Choose a JPG, PNG, or WEBP image no larger than 5 MB.': 'ជ្រើសរើសរូបភាព JPG, PNG ឬ WEBP ដែលមានទំហំមិនលើស ៥ MB។',
  'Applicants': 'បេក្ខជន',
  'Overview': 'ទិដ្ឋភាពទូទៅ',
  'Users': 'អ្នកប្រើប្រាស់',
  'Jobs': 'ការងារ',
  'Search': 'ស្វែងរក',
  'Search jobs': 'ស្វែងរកការងារ',
  'Search companies': 'ស្វែងរកក្រុមហ៊ុន',
  'Search users': 'ស្វែងរកអ្នកប្រើប្រាស់',
  'Search applications': 'ស្វែងរកពាក្យដាក់ការងារ',
  'Clear all': 'សម្អាតទាំងអស់',
  'Apply Filters': 'អនុវត្តតម្រង',
  'Filters': 'តម្រង',
  'Job type': 'ប្រភេទការងារ',
  'Job category': 'ផ្នែកការងារ',
  'Work arrangement': 'របៀបធ្វើការ',
  'Experience level': 'កម្រិតបទពិសោធន៍',
  'Monthly salary range (USD)': 'ជួរប្រាក់ខែប្រចាំខែ (ដុល្លារអាមេរិក)',
  'month': 'ខែ',
  'year': 'ឆ្នាំ',
  'Minimum monthly salary (USD)': 'ប្រាក់ខែប្រចាំខែអប្បបរមា (ដុល្លារអាមេរិក)',
  'Maximum monthly salary (USD)': 'ប្រាក់ខែប្រចាំខែអតិបរមា (ដុល្លារអាមេរិក)',
  'Monthly salary from (USD)': 'ប្រាក់ខែប្រចាំខែចាប់ពី (ដុល្លារអាមេរិក)',
  'Monthly salary to (USD)': 'ប្រាក់ខែប្រចាំខែដល់ (ដុល្លារអាមេរិក)',
  'Minimum': 'អប្បបរមា',
  'Maximum': 'អតិបរមា',
  'Location': 'ទីតាំង',
  'Location not listed': 'មិនបានបញ្ជាក់ទីតាំង',
  'A web developer working at a computer': 'អ្នកអភិវឌ្ឍន៍វេបសាយកំពុងធ្វើការនៅកុំព្យូទ័រ',
  'Sort by': 'តម្រៀបតាម',
  'Most recent': 'ថ្មីបំផុត',
  'Salary: high to low': 'ប្រាក់ខែ៖ ពីខ្ពស់ទៅទាប',
  'Full-time': 'ពេញម៉ោង',
  'Part-time': 'ក្រៅម៉ោង',
  'Internship': 'កម្មសិក្សា',
  'Contract': 'កិច្ចសន្យា',
  'full time': 'ពេញម៉ោង',
  'part time': 'ក្រៅម៉ោង',
  'internship': 'កម្មសិក្សា',
  'contract': 'កិច្ចសន្យា',
  'Remote': 'ពីចម្ងាយ',
  'On-site': 'នៅការិយាល័យ',
  'Hybrid': 'កូនកាត់',
  'remote': 'ពីចម្ងាយ',
  'on-site': 'នៅការិយាល័យ',
  'hybrid': 'កូនកាត់',
  'Entry-level': 'កម្រិតចាប់ផ្តើម',
  'Junior': 'កម្រិតដំបូង',
  'Mid-level': 'កម្រិតមធ្យម',
  'Senior': 'កម្រិតជាន់ខ្ពស់',
  'View Details': 'មើលព័ត៌មានលម្អិត',
  'View Company': 'មើលក្រុមហ៊ុន',
  'Show recent jobs': 'បង្ហាញការងារថ្មីៗ',
  'View My Jobs': 'មើលការងាររបស់ខ្ញុំ',
  'Create Account': 'បង្កើតគណនី',
  'Create your account': 'បង្កើតគណនីរបស់អ្នក',
  'Choose an account type': 'ជ្រើសរើសប្រភេទគណនី',
  'Choose how you will use JobHub.': 'ជ្រើសរើសរបៀបប្រើប្រាស់ JobHub។',
  'Student / Job Seeker': 'សិស្ស / អ្នកស្វែងរកការងារ',
  'Company / Employer': 'ក្រុមហ៊ុន / និយោជក',
  'Selected': 'បានជ្រើសរើស',
  'Select': 'ជ្រើសរើស',
  'Join JobHub': 'ចូលរួម JobHub',
  'Full name': 'ឈ្មោះពេញ',
  'Khmer company name': 'ឈ្មោះក្រុមហ៊ុនជាភាសាខ្មែរ',
  'Company phone': 'ទូរស័ព្ទក្រុមហ៊ុន',
  'Company location': 'ទីតាំងក្រុមហ៊ុន',
  'Phone number': 'លេខទូរស័ព្ទ',
  'Email': 'អ៊ីមែល',
  'Password': 'ពាក្យសម្ងាត់',
  'Confirm password': 'បញ្ជាក់ពាក្យសម្ងាត់',
  'Use 8+ characters with a number.': 'ប្រើយ៉ាងតិច ៨ តួអក្សរ និងមានលេខមួយ។',
  'I agree to the Terms and Privacy Policy.': 'ខ្ញុំយល់ព្រមតាមលក្ខខណ្ឌ និងគោលការណ៍ឯកជនភាព។',
  'Already have an account?': 'មានគណនីរួចហើយមែនទេ?',
  'New to JobHub?': 'ទើបតែប្រើ JobHub មែនទេ?',
  'Welcome back': 'សូមស្វាគមន៍មកវិញ',
  'Sign in to continue to JobHub.': 'ចូលគណនីដើម្បីបន្តប្រើ JobHub។',
  'Welcome back,': 'សូមស្វាគមន៍មកវិញ,',
  'Find Your Dream Job Today': 'ស្វែងរកការងារក្នុងក្តីស្រមៃរបស់អ្នកថ្ងៃនេះ',
  'Browse thousands of job listings from top companies around the world. Your next career move starts here.': 'ស្វែងរកការងាររាប់ពាន់ពីក្រុមហ៊ុនល្បីៗ។ ជំហានអាជីពបន្ទាប់របស់អ្នកចាប់ផ្តើមនៅទីនេះ។',
  'Job title, keywords, or company': 'មុខតំណែង ពាក្យគន្លឹះ ឬក្រុមហ៊ុន',
  'Featured Companies': 'ក្រុមហ៊ុនពិសេស',
  'Explore Companies': 'ស្វែងរកក្រុមហ៊ុន',
  'Meet teams hiring on JobHub and discover where your skills can take you.': 'ស្គាល់ក្រុមហ៊ុនដែលកំពុងជ្រើសរើសនៅ JobHub និងស្វែងរកឱកាសសម្រាប់ជំនាញរបស់អ្នក។',
  'Search companies or industries': 'ស្វែងរកក្រុមហ៊ុន ឬវិស័យ',
  'Connecting talent with opportunity.': 'ភ្ជាប់ទេពកោសល្យទៅកាន់ឱកាស។',
  'Your career journey starts with the right opportunity.': 'ដំណើរអាជីពរបស់អ្នកចាប់ផ្តើមជាមួយឱកាសត្រឹមត្រូវ។',
  'JobHub helps Cambodian students and job seekers find roles, understand their skills, and connect with employers ready to help them grow.': 'JobHub ជួយនិស្សិត និងអ្នកស្វែងរកការងារកម្ពុជា ស្វែងរកមុខតំណែង យល់ដឹងពីជំនាញរបស់ពួកគេ និងភ្ជាប់ជាមួយនិយោជកដែលត្រៀមជួយពួកគេរីកចម្រើន។',
  'Built for Cambodia’s next generation of talent': 'បង្កើតឡើងសម្រាប់ជំនាន់ថ្មីនៃទេពកោសល្យកម្ពុជា',
  'Why JobHub exists': 'ហេតុអ្វី JobHub មាន',
  'Make career opportunities easier to discover and understand.': 'ធ្វើឱ្យឱកាសអាជីពកាន់តែងាយស្វែងរក និងយល់ដឹង។',
  'Job searching can feel overwhelming, especially when you are starting your career. JobHub brings opportunities, career tools, and employer information into one clear place.': 'ការស្វែងរកការងារអាចបង្កើតអារម្មណ៍ធ្ងន់ធ្ងរ ជាពិសេសនៅពេលអ្នកចាប់ផ្តើមអាជីពរបស់អ្នក។ JobHub ប្រមូលឱកាស ឧបករណ៍អាជីព និងព័ត៌មាននិយោជកទៅក្នុងកន្លែងតែមួយដែលច្បាស់លាស់។',
  'We created this platform for Cambodian students and job seekers who want to understand roles, build their readiness, and take practical steps toward a better career.': 'យើងបានបង្កើតវេទិកានេះសម្រាប់និស្សិត និងអ្នកស្វែងរកការងារកម្ពុជា ដែលចង់ស្វែងយល់អំពីមុខតំណែង បង្កើនសមត្ថភាពរួចរាល់ និងធ្វើជំហានជាក់ស្តែងឆ្ពោះទៅកាន់អាជីពដែលល្អប្រសើរ។',
  'What we focus on': 'អ្វីដែលយើងផ្តោតលើ',
  'A simpler path from learning to work.': 'ផ្លូវងាយស្រួលជាងពីការរៀនទៅការងារ។',
  'Discover opportunities': 'ស្វែងរកឱកាស',
  'Explore jobs and internships from employers across Cambodia in a clear, easy-to-browse experience.': 'ស្វែងរកការងារ និងកម្មសិក្សាពីនិយោជកទូទាំងកម្ពុជា ក្នុងបទពិសោធន៍ដែលច្បាស់លាស់ និងងាយស្វែងរក។',
  'Understand your skills': 'យល់ដឹងពីជំនាញរបស់អ្នក',
  'Use career tools to assess your readiness, identify skill gaps, and plan your next learning step.': 'ប្រើឧបករណ៍អាជីពដើម្បីមើលសមត្ថភាពរួចរាល់ រកឃើញគម្លាតជំនាញ និងគ្រោងជំហានការរៀនបន្ទាប់។',
  'Connect with employers': 'ភ្ជាប់ជាមួយនិយោជក',
  'Learn about company backgrounds and apply for opportunities that match your goals and interests.': 'ស្វែងយល់អំពីប្រវត្តិក្រុមហ៊ុន និងដាក់ពាក្យសម្រាប់ឱកាសដែលត្រូវនឹងគោលដៅ និងចំណាប់អារម្មណ៍របស់អ្នក។',
  'Make career opportunities clearer, easier to discover, and more meaningful.': 'ធ្វើឱ្យឱកាសអាជីពកាន់តែច្បាស់លាស់ ងាយស្រួលស្វែងរក និងមានអត្ថន័យជាងមុន។',
  'We help Cambodian students and job seekers move from uncertainty to action with practical tools and relevant opportunities.': 'យើងជួយនិស្សិត និងអ្នកស្វែងរកការងារកម្ពុជា ផ្លាស់ប្តូរពីភាពមិនច្បាស់លាស់ទៅជាការធ្វើសកម្មភាព ជាមួយឧបករណ៍ជាក់ស្តែង និងឱកាសពាក់ព័ន្ធ។',
  'Our vision': 'ចក្ខុវិស័យរបស់យើង',
  'Build a trusted bridge between talent and opportunity across Cambodia.': 'បង្កើតស្ពានដែលទុកចិត្តបានរវាងទេពកោសល្យ និងឱកាសទូទាំងកម្ពុជា។',
  'We want every job seeker to feel confident about their next step and every employer to find capable, motivated talent.': 'យើងចង់ឱ្យអ្នកស្វែងរកការងារ គ្រប់គ្នាមានទំនុកចិត្តលើជំហានបន្ទាប់របស់ពួកគេ និងឱ្យនិយោជកគ្រប់គ្នាស្វែងរកទេពកោសល្យដែលមានសមត្ថភាព និងមានឆន្ទៈ។',
  'What guides JobHub': 'អ្វីដែលដឹកនាំ JobHub',
  'Clarity': 'ភាពច្បាស់លាស់',
  'We make career information simple and easy to understand.': 'យើងធ្វើឱ្យព័ត៌មានអាជីពសាមញ្ញ និងងាយយល់។',
  'Opportunity': 'ឱកាស',
  'We believe every learner deserves a fair opportunity to grow.': 'យើងជឿថាអ្នករៀនគ្រប់គ្នាសក្ដិសមទទួលបានឱកាសយុត្តិធម៌ដើម្បីរីកចម្រើន។',
  'We aim to create a trusted and respectful experience for everyone.': 'យើងចង់បង្កើតបទពិសោធន៍ដែលទុកចិត្តបាន និងគោរពសម្រាប់មនុស្សគ្រប់គ្នា។',
  'Progress': 'វឌ្ឍនភាព',
  'We encourage practical steps that lead to real career progress.': 'យើងលើកទឹកចិត្តឱ្យធ្វើជំហានជាក់ស្តែងដែលនាំទៅរកវឌ្ឍនភាពអាជីពពិតប្រាកដ។',
  'Start your journey': 'ចាប់ផ្តើមដំណើររបស់អ្នក',
  'Your next opportunity may be closer than you think.': 'ឱកាសបន្ទាប់របស់អ្នកអាចនៅជិតជាងអ្នកគិត។',
  'Connecting Cambodia’s talent with meaningful opportunities.': 'ភ្ជាប់ទេពកោសល្យនៅកម្ពុជាជាមួយឱកាសដែលមានអត្ថន័យ។',
  'A job board built for Cambodia': 'វេទិកាការងារដែលបង្កើតឡើងសម្រាប់កម្ពុជា',
  'JobHub is a bilingual job board for students, job seekers, and employers in Cambodia. Browse opportunities, learn about companies, save roles, and track applications in one place. Employers can present their organizations and manage candidates through a dedicated portal.': 'JobHub ជាវេទិកាការងារពីរភាសាសម្រាប់និស្សិត អ្នកស្វែងរកការងារ និងនិយោជកនៅកម្ពុជា។ ស្វែងរកឱកាស ស្វែងយល់អំពីក្រុមហ៊ុន រក្សាទុកមុខតំណែង និងតាមដានពាក្យដាក់ការងារនៅកន្លែងតែមួយ។ និយោជកអាចបង្ហាញព័ត៌មានក្រុមហ៊ុន និងគ្រប់គ្រងបេក្ខជនតាមរយៈផ្ទាំងគ្រប់គ្រងផ្ទាល់ខ្លួន។',
  'Our Mission': 'បេសកកម្មរបស់យើង',
  'Make job searching clearer and more accessible.': 'ធ្វើឱ្យការស្វែងរកការងារកាន់តែច្បាស់លាស់ និងងាយស្រួលសម្រាប់មនុស្សគ្រប់គ្នា។',
  'Our Vision': 'ចក្ខុវិស័យរបស់យើង',
  'Help people find meaningful work and employers discover local talent.': 'ជួយមនុស្សស្វែងរកការងារដែលមានអត្ថន័យ និងជួយនិយោជករកឃើញទេពកោសល្យក្នុងស្រុក។',
  'Our Values': 'គុណតម្លៃរបស់យើង',
  'Innovation, trust, equal opportunity, support, and growth.': 'នវានុវត្តន៍ ទំនុកចិត្ត ឱកាសស្មើគ្នា ការគាំទ្រ និងការរីកចម្រើន។',
  'What guides us': 'គោលការណ៍ដែលណែនាំយើង',
  'Innovation': 'នវានុវត្តន៍',
  'Useful tools that make discovering work simpler.': 'ឧបករណ៍មានប្រយោជន៍ដែលធ្វើឱ្យការស្វែងរកការងារកាន់តែងាយស្រួល។',
  'Trust': 'ទំនុកចិត្ត',
  'Clear job information and respectful use of data.': 'ព័ត៌មានការងារច្បាស់លាស់ និងការប្រើប្រាស់ទិន្នន័យដោយការគោរព។',
  'Equal Opportunities': 'ឱកាសស្មើគ្នា',
  'Help more people access career opportunities.': 'ជួយមនុស្សកាន់តែច្រើនឱ្យទទួលបានឱកាសអាជីព។',
  'Support': 'ការគាំទ្រ',
  'Make each step easier for candidates and employers.': 'ធ្វើឱ្យគ្រប់ជំហានកាន់តែងាយស្រួលសម្រាប់បេក្ខជន និងនិយោជក។',
  'Growth': 'ការរីកចម្រើន',
  'Encourage skills and long-term career development.': 'លើកទឹកចិត្តការអភិវឌ្ឍជំនាញ និងអាជីពរយៈពេលវែង។',
  'Get started with JobHub': 'ចាប់ផ្តើមជាមួយ JobHub',
  'Based in Phnom Penh, Cambodia.': 'មានទីតាំងនៅរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា។',
  'Looking for work? Explore opportunities and create a student account.': 'កំពុងស្វែងរកការងារ? ស្វែងរកឱកាស និងបង្កើតគណនីនិស្សិត។',
  'Hiring? Create an account to introduce your company and manage job postings.': 'កំពុងជ្រើសរើសបុគ្គលិក? បង្កើតគណនីដើម្បីបង្ហាញក្រុមហ៊ុន និងគ្រប់គ្រងការប្រកាសការងារ។',
  'Browse jobs': 'ស្វែងរកការងារ',
  'Community perspectives': 'ទស្សនៈពីសហគមន៍',
  'Illustrative examples, not customer testimonials': 'ឧទាហរណ៍បង្ហាញ មិនមែនជាសក្ខីកម្មពីអតិថិជនពិតទេ',
  'JobHub brings job discovery, saved roles, and application tracking together in one place.': 'JobHub ប្រមូលការស្វែងរកការងារ ការរក្សាទុកមុខតំណែង និងការតាមដានពាក្យសុំការងារនៅកន្លែងតែមួយ។',
  'Student experience — example': 'បទពិសោធន៍និស្សិត — ឧទាហរណ៍',
  'A clear company profile and applicant pipeline help employers stay organized as they hire.': 'ប្រវត្តិក្រុមហ៊ុនច្បាស់លាស់ និងដំណើរការគ្រប់គ្រងបេក្ខជនជួយនិយោជករៀបចំការជ្រើសរើសបានល្អ។',
  'Employer experience — example': 'បទពិសោធន៍និយោជក — ឧទាហរណ៍',
  'Career opportunities in Cambodia': 'ឱកាសអាជីពនៅកម្ពុជា',
  'Find your next opportunity': 'ស្វែងរកឱកាសការងារបន្ទាប់របស់អ្នក',
  'Explore internships, entry-level roles, and professional opportunities from employers across Cambodia.': 'ស្វែងរកកម្មសិក្សា មុខតំណែងកម្រិតចាប់ផ្តើម និងឱកាសវិជ្ជាជីវៈពីនិយោជកទូទាំងប្រទេសកម្ពុជា។',
  'Job title or company': 'មុខតំណែង ឬក្រុមហ៊ុន',
  'Featured opportunities': 'ឱកាសការងារពិសេស',
  'Company profiles': 'ប្រវត្តិក្រុមហ៊ុន',
  'Languages: English & Khmer': 'ភាសា៖ អង់គ្លេស និងខ្មែរ',
  'Career portals': 'ផ្ទាំងការងារ',
  'Opportunities to explore': 'ឱកាសដែលអាចស្វែងរកបាន',
  'Featured Jobs Across Cambodia': 'ការងារពិសេសនៅទូទាំងកម្ពុជា',
  'Explore local employers': 'ស្វែងយល់អំពីនិយោជកក្នុងស្រុក',
  'Companies & Airports in Cambodia': 'ក្រុមហ៊ុន និងអាកាសយានដ្ឋាននៅកម្ពុជា',
  'Learn about organizations across finance, aviation, telecom, and more.': 'ស្វែងយល់អំពីអង្គការក្នុងវិស័យហិរញ្ញវត្ថុ អាកាសចរណ៍ ទូរគមនាគមន៍ និងវិស័យផ្សេងៗទៀត។',
  'Start your job search or connect your organization with Cambodia’s emerging talent.': 'ចាប់ផ្តើមស្វែងរកការងារ ឬភ្ជាប់អង្គការរបស់អ្នកជាមួយទេពកោសល្យជំនាន់ថ្មីនៅកម្ពុជា។',
  'Preview': 'មើលជាមុន',
  'Preview roles': 'មុខតំណែងសម្រាប់មើលជាមុន',
  'Sample Job Options': 'ជម្រើសការងារគំរូ',
  'Available Job Openings': 'មុខតំណែងដែលកំពុងជ្រើសរើស',
  'Preview listing only; not a current vacancy.': 'ការបង្ហាញគំរូប៉ុណ្ណោះ មិនមែនជាមុខតំណែងទំនេរបច្ចុប្បន្នទេ។',
  'Former airport': 'អាកាសយានដ្ឋានចាស់',
  'Historical profile; no current job openings.': 'ព័ត៌មានប្រវត្តិសាស្ត្រ មិនមានមុខតំណែងកំពុងជ្រើសរើសទេ។',
  'Preview listings cannot be applied to.': 'មិនអាចដាក់ពាក្យលើការបង្ហាញគំរូបានទេ។',
  'Software Development': 'ការអភិវឌ្ឍកម្មវិធី',
  'Data Science': 'វិទ្យាសាស្ត្រទិន្នន័យ',
  'Connecting Talent with Opportunity.': 'ភ្ជាប់ទេពកោសល្យទៅកាន់ឱកាស។',
  'JobHub brings students and job seekers together with companies and recruiters in one simple place.': 'JobHub ភ្ជាប់សិស្ស និងអ្នកស្វែងរកការងារជាមួយក្រុមហ៊ុន និងអ្នកជ្រើសរើសបុគ្គលិកនៅកន្លែងតែមួយ។',
  'Our mission': 'បេសកកម្មរបស់យើង',
  'What we offer': 'អ្វីដែលយើងផ្តល់ជូន',
  'How JobHub works': 'របៀបប្រើ JobHub',
  'Meet Our Team': 'ជួបជាមួយក្រុមការងាររបស់យើង',
  'The people behind JobHub.': 'មនុស្សនៅពីក្រោយ JobHub។',
  'Portrait of a JobHub team member': 'រូបថតសមាជិកក្រុម JobHub',
  'Search or post': 'ស្វែងរក ឬប្រកាសការងារ',
  'Apply and review': 'ដាក់ពាក្យ និងពិនិត្យ',
  'Track progress': 'តាមដានវឌ្ឍនភាព',
  'About the job': 'អំពីការងារ',
  'Responsibilities': 'ភារកិច្ច',
  'Requirements': 'លក្ខខណ្ឌតម្រូវ',
  'Required skills': 'ជំនាញដែលត្រូវការ',
  'Apply by': 'ផុតកំណត់ដាក់ពាក្យ',
  'Send application': 'ដាក់ពាក្យ',
  'Save job': 'រក្សាទុកការងារ',
  'My Jobs': 'ការងាររបស់ខ្ញុំ',
  'Active': 'សកម្ម',
  'Draft': 'សេចក្តីព្រាង',
  'Closed': 'បិទ',
  'Pending': 'កំពុងរង់ចាំ',
  'Accepted': 'បានទទួល',
  'Rejected': 'បានបដិសេធ',
  'Under review': 'កំពុងពិនិត្យ',
  'Shortlisted': 'ជាប់ក្នុងបញ្ជីជម្រើស',
  'Hired': 'បានជ្រើសរើសចូលធ្វើការ',
  'Open': 'បើក',
  'Removed': 'បានដកចេញ',
  'Applications': 'ពាក្យដាក់ការងារ',
  'Total Applications': 'ពាក្យដាក់ការងារសរុប',
  'Pending Applications': 'ពាក្យកំពុងរង់ចាំ',
  'Open jobs': 'ការងារបើកជ្រើសរើស',
  'Recent registrations': 'ការចុះឈ្មោះថ្មីៗ',
  'Recent jobs': 'ការងារថ្មីៗ',
  'Recent Job Posts': 'ការប្រកាសការងារថ្មីៗ',
  'Recent Applications': 'ពាក្យដាក់ការងារថ្មីៗ',
  'Post Job': 'ប្រកាសការងារ',
  'Publish Job': 'ផ្សព្វផ្សាយការងារ',
  'Update Job': 'កែប្រែការងារ',
  'Save Draft': 'រក្សាទុកសេចក្តីព្រាង',
  'Cancel': 'បោះបង់',
  'Edit': 'កែប្រែ',
  'Delete': 'លុប',
  'Remove': 'ដកចេញ',
  'Save Changes': 'រក្សាទុកការផ្លាស់ប្តូរ',
  'Search job or company': 'ស្វែងរកការងារ ឬក្រុមហ៊ុន',
  'Search company or email': 'ស្វែងរកក្រុមហ៊ុន ឬអ៊ីមែល',
  'Search name or email': 'ស្វែងរកឈ្មោះ ឬអ៊ីមែល',
  'All statuses': 'គ្រប់ស្ថានភាព',
  'All roles': 'គ្រប់តួនាទី',
  'Filter by role': 'តម្រងតាមតួនាទី',
  'Filter by status': 'តម្រងតាមស្ថានភាព',
  'Filter by job status': 'តម្រងតាមស្ថានភាពការងារ',
  'Filter by verification status': 'តម្រងតាមស្ថានភាពផ្ទៀងផ្ទាត់',
  'Previous': 'មុន',
  'Next': 'បន្ទាប់',
  'Verify': 'ផ្ទៀងផ្ទាត់',
  'Verified': 'បានផ្ទៀងផ្ទាត់',
  'Verification': 'ការផ្ទៀងផ្ទាត់',
  'Company email': 'អ៊ីមែលក្រុមហ៊ុន',
  'Description': 'ការពិពណ៌នា',
  'Job title': 'មុខតំណែង',
  'Job details': 'ព័ត៌មានការងារ',
  'Salary minimum': 'ប្រាក់ខែអប្បបរមា',
  'Salary maximum': 'ប្រាក់ខែអតិបរមា',
  'Application deadline': 'ថ្ងៃផុតកំណត់ដាក់ពាក្យ',
  'Job description': 'ការពិពណ៌នាការងារ',
  'Website': 'គេហទំព័រ',
  'Dashboard Overview': 'ទិដ្ឋភាពទូទៅនៃផ្ទាំងគ្រប់គ្រង',
  'Needs attention': 'ត្រូវការការយកចិត្តទុកដាក់',
  'Total Students': 'សិស្សសរុប',
  'Total Companies': 'ក្រុមហ៊ុនសរុប',
  'Total Job Posts': 'ការប្រកាសការងារសរុប',
  'Total Applicants': 'បេក្ខជនសរុប',
  'No jobs found': 'រកមិនឃើញការងារ',
  'No companies found': 'រកមិនឃើញក្រុមហ៊ុន',
  'No jobs match your search. Try fewer filters or a different keyword.': 'រកមិនឃើញការងារដែលត្រូវនឹងការស្វែងរកទេ។ សូមបន្ថយតម្រង ឬសាកល្បងពាក្យគន្លឹះផ្សេង។',
  'No jobs match your search. Try another keyword or location.': 'រកមិនឃើញការងារដែលត្រូវនឹងការស្វែងរកទេ។ សូមសាកល្បងពាក្យគន្លឹះ ឬទីតាំងផ្សេង។',
  'No open positions right now. Check back soon or browse other jobs.': 'មិនមានមុខតំណែងបើកជ្រើសរើសទេ។ សូមពិនិត្យមើលម្ដងទៀត ឬស្វែងរកការងារផ្សេង។',
  'No companies match your search. Try another name.': 'រកមិនឃើញក្រុមហ៊ុនដែលត្រូវនឹងការស្វែងរកទេ។ សូមសាកល្បងឈ្មោះផ្សេង។',
  'No companies match your search. Try another name or industry.': 'រកមិនឃើញក្រុមហ៊ុនដែលត្រូវនឹងការស្វែងរកទេ។ សូមសាកល្បងឈ្មោះ ឬវិស័យផ្សេង។',
  'No applications yet. Applied jobs will appear here with their status.': 'មិនទាន់មានពាក្យដាក់ការងារទេ។ ការងារដែលអ្នកបានដាក់ពាក្យនឹងបង្ហាញនៅទីនេះ។',
  'No saved jobs yet. Browse jobs and save roles for later.': 'មិនទាន់មានការងារដែលបានរក្សាទុកទេ។ សូមស្វែងរក និងរក្សាទុកការងារដែលអ្នកចាប់អារម្មណ៍។',
  'No applicants yet. Share your job to attract candidates.': 'មិនទាន់មានបេក្ខជនទេ។ សូមចែករំលែកការប្រកាសការងាររបស់អ្នក។',
  'Company name is missing.': 'ខ្វះឈ្មោះក្រុមហ៊ុន។',
  'About the company': 'អំពីក្រុមហ៊ុន',
  'Visit company website': 'ចូលមើលគេហទំព័រក្រុមហ៊ុន',
  'Apply for this job': 'ដាក់ពាក្យសម្រាប់ការងារនេះ',
  'Log in as a job seeker to apply.': 'សូមចូលគណនីអ្នកស្វែងរកការងារ ដើម្បីដាក់ពាក្យ។',
  'Only job seeker accounts can apply.': 'មានតែគណនីអ្នកស្វែងរកការងារប៉ុណ្ណោះដែលអាចដាក់ពាក្យបាន។',
  'Link to your CV': 'តំណភ្ជាប់ CV របស់អ្នក',
  'Cover letter (optional)': 'លិខិតណែនាំខ្លួន (មិនបាច់ក៏បាន)',
  'Application sent. You can track it from your account.': 'បានដាក់ពាក្យហើយ។ អ្នកអាចតាមដានស្ថានភាពក្នុងគណនីរបស់អ្នក។',
  'Job saved.': 'បានរក្សាទុកការងារហើយ។',
  'Job saved to your list.': 'បានរក្សាទុកការងារក្នុងបញ្ជីរបស់អ្នកហើយ។',
  'Job removed from saved jobs.': 'បានដកការងារចេញពីបញ្ជីរក្សាទុកហើយ។',
  'Your CV is on file. Keep your profile details up to date.': 'CV របស់អ្នកត្រូវបានរក្សាទុកហើយ។ សូមធ្វើបច្ចុប្បន្នភាពព័ត៌មានប្រវត្តិរូប។',
  'Add your CV and skills to apply faster.': 'បន្ថែម CV និងជំនាញរបស់អ្នក ដើម្បីដាក់ពាក្យបានលឿន។',
  'Browse jobs and save roles for later.': 'ស្វែងរកការងារ ហើយរក្សាទុកមុខតំណែងសម្រាប់ពេលក្រោយ។',
  'Application status': 'ស្ថានភាពពាក្យដាក់ការងារ',
  'You have not posted a job yet. Use “Post a job” to start.': 'អ្នកមិនទាន់បានប្រកាសការងារទេ។ ចុច “ប្រកាសការងារ” ដើម្បីចាប់ផ្តើម។',
  'Post a job': 'ប្រកាសការងារ',
  'Your company must be verified before publishing jobs': 'ក្រុមហ៊ុនរបស់អ្នកត្រូវតែបានផ្ទៀងផ្ទាត់ មុនពេលផ្សព្វផ្សាយការងារ។',
  'Account created. Redirecting to your dashboard…': 'បានបង្កើតគណនីហើយ។ កំពុងបញ្ជូនទៅផ្ទាំងគ្រប់គ្រង…',
  'Passwords do not match.': 'ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ។',
  'This email is already registered. Sign in instead.': 'អ៊ីមែលនេះបានចុះឈ្មោះរួចហើយ។ សូមចូលគណនីជំនួស។',
  'Student accounts are active immediately. Company accounts may be checked by an admin before posting.': 'គណនីសិស្សអាចប្រើបានភ្លាមៗ។ គណនីក្រុមហ៊ុនអាចត្រូវបានអ្នកគ្រប់គ្រងពិនិត្យមុនប្រកាសការងារ។',
  'Manage the details candidates see on your company page.': 'គ្រប់គ្រងព័ត៌មានដែលបេក្ខជនមើលឃើញនៅលើទំព័រក្រុមហ៊ុនរបស់អ្នក។',
  'Recent Job Openings': 'ការងារថ្មីៗ',
  'Search your jobs': 'ស្វែងរកការងាររបស់អ្នក',
  'Company description': 'ការពិពណ៌នាក្រុមហ៊ុន',
  'Company Profile': 'ព័ត៌មានក្រុមហ៊ុន',
  'Company name': 'ឈ្មោះក្រុមហ៊ុន',
  'All verification states': 'គ្រប់ស្ថានភាពផ្ទៀងផ្ទាត់',
  'No users found': 'រកមិនឃើញអ្នកប្រើប្រាស់',
  'Profile saved.': 'បានរក្សាទុកប្រវត្តិរូបហើយ។',
  'Job published.': 'បានផ្សព្វផ្សាយការងារហើយ។',
  'Job updated.': 'បានកែប្រែការងារហើយ។',
  'Draft saved. Finish it later from My Jobs.': 'បានរក្សាទុកសេចក្តីព្រាងហើយ។ អ្នកអាចបន្តកែប្រែនៅផ្នែកការងាររបស់ខ្ញុំ។',
  'Your company is pending verification.': 'ក្រុមហ៊ុនរបស់អ្នកកំពុងរង់ចាំការផ្ទៀងផ្ទាត់។',
  'Could not load your saved CV:': 'មិនអាចផ្ទុក CV ដែលបានរក្សាទុករបស់អ្នកបានទេ៖',
  'For job seekers': 'សម្រាប់អ្នកស្វែងរកការងារ',
  'For employers': 'សម្រាប់និយោជក',
  'Explore': 'ស្វែងយល់',
  'Find jobs': 'ស្វែងរកការងារ',
  'Employer sign in': 'ចូលគណនីនិយោជក',
  'Company verification': 'ការផ្ទៀងផ្ទាត់ក្រុមហ៊ុន',
  'Save': 'រក្សាទុក',
  'Saved': 'បានរក្សាទុក',
  'All': 'ទាំងអស់',
  'Any salary': 'ប្រាក់ខែណាក៏បាន',
  'Salary': 'ប្រាក់ខែ',
  'Salary not listed': 'មិនបានបញ្ជាក់ប្រាក់ខែ',
  'Apply': 'ដាក់ពាក្យ',
  'View Profile': 'មើលប្រវត្តិរូប',
  'View Applicants': 'មើលបេក្ខជន',
  'Job Title': 'មុខតំណែង',
  'Company': 'ក្រុមហ៊ុន',
  'Industry': 'វិស័យ',
  'Select category': 'ជ្រើសរើសផ្នែក',
  'Technology': 'បច្ចេកវិទ្យា',
  'Information Technology': 'បច្ចេកវិទ្យាព័ត៌មាន',
  'Sales': 'ផ្នែកលក់',
  'Marketing': 'ទីផ្សារ',
  'Finance & Accounting': 'ហិរញ្ញវត្ថុ និងគណនេយ្យ',
  'Human Resources': 'ធនធានមនុស្ស',
  'Administration': 'រដ្ឋបាល',
  'Design': 'ការរចនា',
  'Customer Service': 'សេវាកម្មអតិថិជន',
  'Translation': 'ការបកប្រែ',
  'Warehouse & Logistics': 'ឃ្លាំង និងដឹកជញ្ជូន',
  'Retail & Management': 'លក់រាយ និងគ្រប់គ្រង',
  'IT Support': 'ជំនួយព័ត៌មានវិទ្យា',
  'HTML / JavaScript': 'HTML / JavaScript',
  'iOS / Android': 'iOS / Android',
  'Networking': 'បណ្តាញកុំព្យូទ័រ',
  'MySQL / SQL': 'MySQL / SQL',
  'Cybersecurity': 'សន្តិសុខស៊ីប៊ឺ',
  'UX / UI': 'UX / UI',
  'Data Analysis': 'វិភាគទិន្នន័យ',
  'QA Testing': 'តេស្តគុណភាពកម្មវិធី',
  'Agile / Scrum': 'Agile / Scrum',
  'Digital Marketing': 'ទីផ្សារឌីជីថល',
  'Accounting': 'គណនេយ្យ',
  'Graphic Design': 'រចនាក្រាហ្វិក',
  'Inventory': 'ស្តុកទំនិញ',
  'Retail Management': 'គ្រប់គ្រងការលក់រាយ',
  'Create an account': 'បង្កើតគណនី',
  'Browse and search jobs without an account.': 'ស្វែងរកការងារដោយមិនចាំបាច់មានគណនី។',
  'Save openings and apply with your CV.': 'រក្សាទុកមុខតំណែង និងដាក់ពាក្យជាមួយ CV របស់អ្នក។',
  'Track your applications and their status.': 'តាមដានពាក្យដាក់ការងារ និងស្ថានភាពរបស់វា។',
  'Publish job opportunities for free.': 'ផ្សព្វផ្សាយឱកាសការងារដោយឥតគិតថ្លៃ។',
  'Review applications and CVs in one place.': 'ពិនិត្យពាក្យដាក់ការងារ និង CV នៅកន្លែងតែមួយ។',
  'Manage applicants from your dashboard.': 'គ្រប់គ្រងបេក្ខជនតាមផ្ទាំងគ្រប់គ្រងរបស់អ្នក។',
  'Employer dashboard': 'ផ្ទាំងគ្រប់គ្រងនិយោជក',
  'Student dashboard': 'ផ្ទាំងគ្រប់គ្រងសិស្ស',
  'Registering as:': 'ចុះឈ្មោះជា៖',
  'State': 'ស្ថានភាព',
  'All jobs': 'ការងារទាំងអស់',
  'No applications match this filter': 'គ្មានពាក្យដាក់ការងារត្រូវនឹងតម្រងនេះទេ',
  'No jobs are available right now.': 'មិនមានការងារទំនេរនៅពេលនេះទេ។',
  'Admin accounts are provisioned privately by the system owner.': 'គណនីអ្នកគ្រប់គ្រងត្រូវបានបង្កើតដោយម្ចាស់ប្រព័ន្ធតែប៉ុណ្ណោះ។',
  'JobHub – Find your next opportunity': 'JobHub – ស្វែងរកឱកាសការងារបន្ទាប់របស់អ្នក',
  'Find Jobs – JobHub': 'ស្វែងរកការងារ – JobHub',
  'Companies – JobHub': 'ក្រុមហ៊ុន – JobHub',
  'About JobHub': 'អំពី JobHub',
  'Create Account – JobHub': 'បង្កើតគណនី – JobHub',
  'Sign In – JobHub': 'ចូលគណនី – JobHub',
  'Job details – JobHub': 'ព័ត៌មានការងារ – JobHub',
  'My Applications – JobHub': 'ពាក្យដាក់ការងាររបស់ខ្ញុំ – JobHub',
  'My Jobs – JobHub': 'ការងាររបស់ខ្ញុំ – JobHub',
  'Company Profile – JobHub': 'ព័ត៌មានក្រុមហ៊ុន – JobHub',
  'Saved Jobs – JobHub': 'ការងារដែលបានរក្សាទុក – JobHub',
  'Manage Companies – JobHub': 'គ្រប់គ្រងក្រុមហ៊ុន – JobHub',
  'Manage Jobs – JobHub': 'គ្រប់គ្រងការងារ – JobHub',
  'Manage Users – JobHub': 'គ្រប់គ្រងអ្នកប្រើប្រាស់ – JobHub',
  'Admin Overview – JobHub': 'ទិដ្ឋភាពទូទៅអ្នកគ្រប់គ្រង – JobHub',
  'Admin sign in – JobHub': 'ចូលគណនីអ្នកគ្រប់គ្រង – JobHub',
  'Change language': 'ប្ដូរភាសា',
  'Switch to English': 'ប្ដូរទៅភាសាអង់គ្លេស',
  'Switch to Khmer': 'ប្ដូរទៅភាសាខ្មែរ',
  'No applications yet': 'មិនទាន់មានពាក្យដាក់ការងារទេ',
  'No saved jobs yet': 'មិនទាន់មានការងារដែលបានរក្សាទុកទេ',
  'No applicants yet': 'មិនទាន់មានបេក្ខជនទេ',
  'Loading': 'កំពុងផ្ទុក',
  'Loading…': 'កំពុងផ្ទុក…',
  'View public profile': 'មើលប្រវត្តិរូបសាធារណៈ',
  'Verification status': 'ស្ថានភាពផ្ទៀងផ្ទាត់',
  'Administrator access': 'សិទ្ធិចូលប្រើរបស់អ្នកគ្រប់គ្រង',
  'Account access': 'ការចូលប្រើគណនី',
  'Admin': 'អ្នកគ្រប់គ្រង',
  'All Locations': 'ទីតាំងទាំងអស់',
  'All Types': 'ប្រភេទទាំងអស់',
  'Application conversation': 'ការសន្ទនាអំពីពាក្យដាក់ការងារ',
  'Application pipeline': 'ដំណើរការពាក្យដាក់ការងារ',
  'Applications over the last six months': 'ពាក្យដាក់ការងារក្នុងរយៈពេលប្រាំមួយខែចុងក្រោយ',
  'A profile guide, not a guarantee of employment.': 'ជាគោលការណ៍ណែនាំប្រវត្តិរូប មិនមែនជាការធានាការងារទេ។',
  'Add a shareable PDF or DOCX link. You can update it at any time.': 'បន្ថែមតំណ PDF ឬ DOCX ដែលអាចចែករំលែកបាន។ អ្នកអាចធ្វើបច្ចុប្បន្នភាពបានគ្រប់ពេល។',
  'Applicants – JobHub': 'បេក្ខជន – JobHub',
  'Bachelor\'s Degree': 'បរិញ្ញាបត្រ',
  'Back to Dashboard': 'ត្រឡប់ទៅផ្ទាំងគ្រប់គ្រង',
  'Back to dashboard': 'ត្រឡប់ទៅផ្ទាំងគ្រប់គ្រង',
  'Beginner': 'កម្រិតដំបូង',
  'Bio': 'ប្រវត្តិរូបសង្ខេប',
  'Breadcrumb': 'ផ្លូវរុករក',
  'Build component-based applications.': 'បង្កើតកម្មវិធីដោយប្រើសមាសភាគ។',
  'Build your career with JobHub.': 'កសាងអាជីពរបស់អ្នកជាមួយ JobHub។',
  'CV / Resume': 'CV / ប្រវត្តិរូបការងារ',
  'CV link': 'តំណភ្ជាប់ CV',
  'Career Readiness': 'ការត្រៀមខ្លួនសម្រាប់អាជីព',
  'Career Readiness Score': 'ពិន្ទុត្រៀមខ្លួនសម្រាប់អាជីព',
  'Career growth': 'ការរីកចម្រើនក្នុងអាជីព',
  'Career opportunities': 'ឱកាសអាជីព',
  'Career tools': 'ឧបករណ៍អាជីព',
  'Category': 'ប្រភេទ',
  'Check Skills': 'ពិនិត្យជំនាញ',
  'Choose a job to see who applied.': 'ជ្រើសរើសការងារដើម្បីមើលអ្នកដាក់ពាក្យ។',
  'Choose how you want to use JobHub': 'ជ្រើសរើសរបៀបប្រើប្រាស់ JobHub',
  'Company Address': 'អាសយដ្ឋានក្រុមហ៊ុន',
  'Company – JobHub': 'ក្រុមហ៊ុន – JobHub',
  'Company Industry': 'វិស័យក្រុមហ៊ុន',
  'Company Logo': 'ឡូហ្គោក្រុមហ៊ុន',
  'Company Website': 'គេហទំព័រក្រុមហ៊ុន',
  'Compare your skills with the roles you want and find the gaps to close.': 'ប្រៀបធៀបជំនាញរបស់អ្នកនឹងមុខតំណែងដែលអ្នកចង់បាន ដើម្បីស្វែងរកជំនាញដែលត្រូវបន្ថែម។',
  'Complete the details so candidates can find the right opportunity.': 'បំពេញព័ត៌មាន ដើម្បីឱ្យបេក្ខជនអាចស្វែងរកឱកាសដែលសមស្រប។',
  'Complete your profile to improve your readiness.': 'បំពេញប្រវត្តិរូបរបស់អ្នក ដើម្បីបង្កើនការត្រៀមខ្លួន។',
  'Contact Person\'s Full Name': 'ឈ្មោះពេញរបស់អ្នកទំនាក់ទំនង',
  'Create Employer Account': 'បង្កើតគណនីនិយោជក',
  'Create Student Account': 'បង្កើតគណនីនិស្សិត',
  'Create an account to explore job opportunities, apply for jobs, save jobs, and track your applications.': 'បង្កើតគណនីដើម្បីស្វែងរកឱកាសការងារ ដាក់ពាក្យ រក្សាទុកការងារ និងតាមដានពាក្យសុំរបស់អ្នក។',
  'Create employer account': 'បង្កើតគណនីនិយោជក',
  'Create student account': 'បង្កើតគណនីនិស្សិត',
  'Current status across all your job postings.': 'ស្ថានភាពបច្ចុប្បន្ននៃការប្រកាសការងាររបស់អ្នកទាំងអស់។',
  'Deadline': 'ថ្ងៃផុតកំណត់',
  'Default order': 'លំដាប់លំនាំដើម',
  'Degree, institution, and years': 'សញ្ញាបត្រ ស្ថាប័នសិក្សា និងឆ្នាំសិក្សា',
  'Diploma': 'សញ្ញាបត្របច្ចេកទេស',
  'Done': 'រួចរាល់',
  'Don’t have an account?': 'មិនទាន់មានគណនីមែនទេ?',
  'Each account type has a dedicated registration experience.': 'ប្រភេទគណនីនីមួយៗមានដំណើរការចុះឈ្មោះផ្ទាល់ខ្លួន។',
  'Education': 'ការអប់រំ',
  'Education Level': 'កម្រិតការអប់រំ',
  'Email Address': 'អាសយដ្ឋានអ៊ីមែល',
  'Employer': 'និយោជក',
  'Employer Registration – JobHub': 'ការចុះឈ្មោះនិយោជក – JobHub',
  'Employer dashboard – JobHub': 'ផ្ទាំងគ្រប់គ្រងនិយោជក – JobHub',
  'Employer portal': 'ផ្ទាំងគ្រប់គ្រងនិយោជក',
  'Experience': 'បទពិសោធន៍',
  'Explore Jobs': 'ស្វែងរកការងារ',
  'Explore jobs, apply for roles, save opportunities, and track applications.': 'ស្វែងរកការងារ ដាក់ពាក្យ រក្សាទុកឱកាស និងតាមដានពាក្យសុំការងារ។',
  'Explore matching jobs': 'ស្វែងរកការងារដែលត្រូវនឹងអ្នក',
  'Explore organizations across Cambodia.': 'ស្វែងយល់អំពីអង្គការនានានៅទូទាំងកម្ពុជា។',
  'Explore the latest roles matched to your interests and skills.': 'ស្វែងរកមុខតំណែងថ្មីៗដែលត្រូវនឹងចំណាប់អារម្មណ៍ និងជំនាញរបស់អ្នក។',
  'Explore top companies and find your dream workplace.': 'ស្វែងរកក្រុមហ៊ុនឈានមុខ និងកន្លែងធ្វើការក្នុងក្តីស្រមៃរបស់អ្នក។',
  'Fill in your details to get started.': 'បំពេញព័ត៌មានរបស់អ្នកដើម្បីចាប់ផ្តើម។',
  'Filter applications': 'ត្រងពាក្យដាក់ការងារ',
  'Filter applications by status': 'ត្រងពាក្យដាក់ការងារតាមស្ថានភាព',
  'Filter by job': 'ត្រងតាមការងារ',
  'Filter by job type': 'ត្រងតាមប្រភេទការងារ',
  'Filter by location': 'ត្រងតាមទីតាំង',
  'Filter companies by sector': 'ត្រងក្រុមហ៊ុនតាមវិស័យ',
  'Filter jobs by status': 'ត្រងការងារតាមស្ថានភាព',
  'Find jobs that match your skills and interests.': 'ស្វែងរកការងារដែលត្រូវនឹងជំនាញ និងចំណាប់អារម្មណ៍របស់អ្នក។',
  'Find the right talent for your team.': 'ស្វែងរកអ្នកមានទេពកោសល្យសមស្របសម្រាប់ក្រុមរបស់អ្នក។',
  'Find your next job': 'ស្វែងរកការងារបន្ទាប់របស់អ្នក',
  'For Students': 'សម្រាប់និស្សិត',
  'Graduation year': 'ឆ្នាំបញ្ចប់ការសិក្សា',
  'High School': 'វិទ្យាល័យ',
  'High priority': 'អាទិភាពខ្ពស់',
  'Highest match': 'ត្រូវគ្នាច្រើនបំផុត',
  'Hiring Analytics': 'វិភាគការជ្រើសរើសបុគ្គលិក',
  'Hiring analytics': 'វិភាគការជ្រើសរើសបុគ្គលិក',
  'Hiring Analytics | JobHub': 'វិភាគការជ្រើសរើសបុគ្គលិក | JobHub',
  'I agree to the Privacy Policy.': 'ខ្ញុំយល់ព្រមតាមគោលការណ៍ឯកជនភាព។',
  'I agree to the Terms of Service.': 'ខ្ញុំយល់ព្រមតាមលក្ខខណ្ឌសេវាកម្ម។',
  'Inactive': 'អសកម្ម',
  'Intermediate': 'កម្រិតមធ្យម',
  'Interview': 'សម្ភាសន៍',
  'Job filters': 'តម្រងការងារ',
  'Job pages': 'ទំព័រការងារ',
  'Job seeker account': 'គណនីអ្នកស្វែងរកការងារ',
  'Job title or keywords': 'មុខតំណែង ឬពាក្យគន្លឹះ',
  'Job title, company or keyword': 'មុខតំណែង ក្រុមហ៊ុន ឬពាក្យគន្លឹះ',
  'JobHub at a glance': 'ទិដ្ឋភាពទូទៅរបស់ JobHub',
  'JobHub · Connecting talent with opportunity.': 'JobHub · ភ្ជាប់ទេពកោសល្យទៅកាន់ឱកាស។',
  'Jobs you have saved for later.': 'ការងារដែលអ្នកបានរក្សាទុកសម្រាប់ពេលក្រោយ។',
  'Join top companies and build your career with JobHub.': 'ចូលរួមជាមួយក្រុមហ៊ុនឈានមុខ និងកសាងអាជីពរបស់អ្នកជាមួយ JobHub។',
  'Keep your information and CV up to date.': 'ធ្វើបច្ចុប្បន្នភាពព័ត៌មាន និង CV របស់អ្នក។',
  'Keep your personal and career information up to date.': 'ធ្វើបច្ចុប្បន្នភាពព័ត៌មានផ្ទាល់ខ្លួន និងអាជីពរបស់អ្នក។',
  'Learn unit and integration testing.': 'រៀនតេស្តឯកតា និងតេស្តរួមបញ្ចូល។',
  'Let’s build your career together!': 'តោះកសាងអាជីពរបស់អ្នកជាមួយគ្នា!',
  'Load starter jobs': 'ផ្ទុកការងារគំរូ',
  'Looking good': 'ល្អណាស់',
  'Major': 'មុខជំនាញ',
  'Major / Study Field': 'មុខជំនាញ / វិស័យសិក្សា',
  'Master\'s Degree': 'បរិញ្ញាបត្រជាន់ខ្ពស់',
  'Messages | JobHub': 'សារ | JobHub',
  'Monthly application counts': 'ចំនួនពាក្យដាក់ការងារប្រចាំខែ',
  'Monthly applications across your job postings.': 'ពាក្យដាក់ការងារប្រចាំខែលើការប្រកាសការងាររបស់អ្នក។',
  'My Profile': 'ប្រវត្តិរូបរបស់ខ្ញុំ',
  'Needs improvement': 'ត្រូវការកែលម្អ',
  'No maximum': 'គ្មានកម្រិតអតិបរមា',
  'Only the student and employer for this application can read this conversation.': 'មានតែនិស្សិត និងនិយោជកដែលពាក់ព័ន្ធនឹងពាក្យនេះប៉ុណ្ណោះដែលអាចអានការសន្ទនានេះបាន។',
  'Other': 'ផ្សេងៗ',
  'Our values': 'គុណតម្លៃរបស់យើង',
  'PDF, DOC, or DOCX up to 5 MB.': 'PDF, DOC ឬ DOCX ទំហំមិនលើស 5 MB។',
  'Personal Information': 'ព័ត៌មានផ្ទាល់ខ្លួន',
  'Personal information': 'ព័ត៌មានផ្ទាល់ខ្លួន',
  'Portfolio link': 'តំណភ្ជាប់ស្នាដៃ',
  'Post a Role': 'ប្រកាសការងារ',
  'Post a Job – JobHub': 'ប្រកាសការងារ – JobHub',
  'Post jobs, manage listings, review applications, and find suitable candidates.': 'ប្រកាសការងារ គ្រប់គ្រងបញ្ជី ពិនិត្យពាក្យសុំ និងស្វែងរកបេក្ខជនសមស្រប។',
  'Problem solving': 'ការដោះស្រាយបញ្ហា',
  'Profile completion': 'ការបំពេញប្រវត្តិរូប',
  'Profile photo preview': 'មើលជាមុនរូបថតប្រវត្តិរូប',
  'Recommended Jobs for You': 'ការងារដែលបានណែនាំសម្រាប់អ្នក',
  'Recommended next steps': 'ជំហានបន្ទាប់ដែលបានណែនាំ',
  'Refresh': 'ធ្វើឱ្យស្រស់',
  'Registration type': 'ប្រភេទការចុះឈ្មោះ',
  'Review applicants': 'ពិនិត្យបេក្ខជន',
  'Roles, companies, and relevant experience': 'តួនាទី ក្រុមហ៊ុន និងបទពិសោធន៍ពាក់ព័ន្ធ',
  'Salary Range (USD)': 'ជួរប្រាក់ខែ (ដុល្លារអាមេរិក)',
  'Save Profile': 'រក្សាទុកប្រវត្តិរូប',
  'School / University': 'សាលា / សាកលវិទ្យាល័យ',
  'Search applicant': 'ស្វែងរកបេក្ខជន',
  'Search applicant name or email': 'ស្វែងរកឈ្មោះ ឬអ៊ីមែលបេក្ខជន',
  'Search by job or company': 'ស្វែងរកតាមការងារ ឬក្រុមហ៊ុន',
  'Search companies...': 'ស្វែងរកក្រុមហ៊ុន...',
  'Search jobs...': 'ស្វែងរកការងារ...',
  'Search saved jobs': 'ស្វែងរកការងារដែលបានរក្សាទុក',
  'Search your saved jobs': 'ស្វែងរកការងារដែលអ្នកបានរក្សាទុក',
  'Select education level': 'ជ្រើសរើសកម្រិតការអប់រំ',
  'Send message': 'ផ្ញើសារ',
  'Separate skills with commas': 'បំបែកជំនាញដោយសញ្ញាក្បៀស',
  'Sign Up': 'ចុះឈ្មោះ',
  'Sign Up – JobHub': 'ចុះឈ្មោះ – JobHub',
  'Select language': 'ជ្រើសរើសភាសា',
  'Sign in to continue your career journey.': 'ចូលគណនីដើម្បីបន្តដំណើរអាជីពរបស់អ្នក។',
  'Skill Gap Detector': 'ឧបករណ៍រកឃើញគម្លាតជំនាញ',
  'Skill match': 'ការត្រូវគ្នានៃជំនាញ',
  'Skills': 'ជំនាញ',
  'Skills and experience': 'ជំនាញ និងបទពិសោធន៍',
  'Skills to improve': 'ជំនាញដែលគួរកែលម្អ',
  'Small learning goals that will improve your match for this role.': 'គោលដៅសិក្សាតូចៗដែលនឹងជួយឱ្យជំនាញរបស់អ្នកត្រូវនឹងមុខតំណែងនេះកាន់តែប្រសើរ។',
  'Sort by:': 'តម្រៀបតាម៖',
  'Strong': 'ខ្លាំង',
  'Student': 'និស្សិត',
  'Student Dashboard – JobHub': 'ផ្ទាំងគ្រប់គ្រងនិស្សិត – JobHub',
  'Student Profile': 'ប្រវត្តិរូបនិស្សិត',
  'Student Profile – JobHub': 'ប្រវត្តិរូបនិស្សិត – JobHub',
  'Student Registration – JobHub': 'ការចុះឈ្មោះនិស្សិត – JobHub',
  'Student navigation': 'ការរុករករបស់និស្សិត',
  'Tell employers about yourself': 'ប្រាប់និយោជកអំពីខ្លួនអ្នក',
  'Tell us about your company.': 'ប្រាប់យើងអំពីក្រុមហ៊ុនរបស់អ្នក។',
  'Testing': 'ការធ្វើតេស្ត',
  'Top Job Picks': 'ការងារដែលបានជ្រើសរើស',
  'Track the jobs you have applied for.': 'តាមដានការងារដែលអ្នកបានដាក់ពាក្យ។',
  'Type': 'ប្រភេទ',
  'University / School': 'សាកលវិទ្យាល័យ / សាលា',
  'Upload CV / Resume': 'បង្ហោះ CV / ប្រវត្តិរូបការងារ',
  'View Jobs': 'មើលការងារ',
  'View all companies': 'មើលក្រុមហ៊ុនទាំងអស់',
  'View all jobs': 'មើលការងារទាំងអស់',
  'Welcome Back!': 'សូមស្វាគមន៍មកវិញ!',
  'Welcome back!': 'សូមស្វាគមន៍មកវិញ!',
  'Withdrawn': 'បានដកពាក្យ',
  'Write a message': 'សរសេរសារ',
  'Write a message…': 'សរសេរសារ…',
  'Your jobs': 'ការងាររបស់អ្នក',
  'Your profile photo': 'រូបថតប្រវត្តិរូបរបស់អ្នក',
  'Your skills': 'ជំនាញរបស់អ្នក',
  '[Hero Illustration]': '[រូបភាពបង្ហាញ]',
  'e.g. Computer Science, University, 2022–2026': 'ឧ. វិទ្យាសាស្ត្រកុំព្យូទ័រ សាកលវិទ្យាល័យ 2022–2026',
  '← Back': '← ត្រឡប់ក្រោយ',
  '← Back to companies': '← ត្រឡប់ទៅក្រុមហ៊ុន',
  '← Back to jobs': '← ត្រឡប់ទៅការងារ',
};

const NORMALIZED_UI_TRANSLATIONS = new Map(
  Object.entries(UI_TRANSLATIONS).map(([source, translated]) => [source.toLocaleLowerCase(), translated]),
);
const ORIGINAL_DOCUMENT_TITLE = document.title;
const LANGUAGE_KEY = 'jh_language';
const originalTextNodes = new WeakMap();
const translatedTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
const translatedAttributes = new WeakMap();

function currentLanguage() {
  const language = localStorage.getItem(LANGUAGE_KEY);
  return language === 'km' ? 'km' : 'en';
}

function setLanguage(language) {
  const nextLanguage = language === 'km' ? 'km' : 'en';
  localStorage.setItem(LANGUAGE_KEY, nextLanguage);
  applyTranslations();
  document.dispatchEvent(new CustomEvent('jobhub:languagechange', {
    detail: { language: nextLanguage },
  }));
}

function khmerDigits(value) {
  const digits = '០១២៣៤៥៦៧៨៩';
  return String(value).replace(/[0-9]/g, (digit) => digits[Number(digit)]);
}

function translatedUiText(value) {
  const text = value.trim();
  const exactTranslation = UI_TRANSLATIONS[text] || NORMALIZED_UI_TRANSLATIONS.get(text.toLocaleLowerCase());
  if (exactTranslation) return exactTranslation;
  const suffixMatch = text.match(/(\s*(?:[→←]|[.!?…]+))$/u);
  const core = suffixMatch ? text.slice(0, -suffixMatch[1].length).trimEnd() : text;
  const coreTranslation = UI_TRANSLATIONS[core]
    || NORMALIZED_UI_TRANSLATIONS.get(core.toLocaleLowerCase());
  if (coreTranslation) return `${coreTranslation}${suffixMatch ? suffixMatch[1] : ''}`;
  let match = core.match(/^(\d+) open jobs?$/i);
  if (match) return `${khmerDigits(match[1])} មុខតំណែងកំពុងជ្រើសរើស`;
  match = core.match(/^(\d+) open positions?$/i);
  if (match) return `${khmerDigits(match[1])} មុខតំណែងកំពុងជ្រើសរើស`;
  match = core.match(/^(\d+) jobs? found$/i);
  if (match) return `រកឃើញការងារ ${khmerDigits(match[1])} មុខតំណែង`;
  match = core.match(/^(\d+) saved jobs?$/i);
  if (match) return `ការងារដែលបានរក្សាទុក ${khmerDigits(match[1])}`;
  match = core.match(/^(\d+) applications?$/i);
  if (match) return `ពាក្យដាក់ការងារ ${khmerDigits(match[1])}`;
  match = core.match(/^(\d+) companies$/i);
  if (match) return `ក្រុមហ៊ុន ${khmerDigits(match[1])}`;
  match = core.match(/^Page (\d+)$/i);
  if (match) return `ទំព័រ ${khmerDigits(match[1])}`;
  match = core.match(/^Showing (\d+)–(\d+) of (\d+) companies$/i);
  if (match) return `បង្ហាញក្រុមហ៊ុន ${khmerDigits(match[1])}–${khmerDigits(match[2])} ក្នុងចំណោម ${khmerDigits(match[3])}`;
  match = core.match(/^Welcome back, (.+)$/i);
  if (match) return `សូមស្វាគមន៍មកវិញ, ${match[1]}${suffixMatch ? suffixMatch[1] : ''}`;
  match = core.match(/^Apply by (.+)$/i);
  if (match) return `ផុតកំណត់ដាក់ពាក្យ ${match[1]}${suffixMatch ? suffixMatch[1] : ''}`;
  match = core.match(/^Page (\d+) · (\d+) companies$/i);
  if (match) return `ទំព័រ ${khmerDigits(match[1])} · ក្រុមហ៊ុន ${khmerDigits(match[2])}`;
  match = core.match(/^(.+) logo$/i);
  if (match) return `${match[1]} ឡូហ្គោ`;
  match = core.match(/^(\d+) priorities$/i);
  if (match) return `${khmerDigits(match[1])} អាទិភាព`;
  match = core.match(/^(\d+) skills$/i);
  if (match) return `${khmerDigits(match[1])} ជំនាញ`;
  return text;
}

function translateTextNode(node) {
  const current = node.nodeValue || '';
  const lastTranslated = translatedTextNodes.get(node);
  if (!originalTextNodes.has(node) || current !== lastTranslated) originalTextNodes.set(node, current);
  const original = originalTextNodes.get(node);
  if (node.parentElement?.closest('[translate="no"]')) {
    if (node.nodeValue !== original) node.nodeValue = original;
    translatedTextNodes.set(node, original);
    return;
  }
  const trimmed = original.trim();
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  const translated = currentLanguage() === 'km'
    ? `${leading}${translatedUiText(trimmed)}${trailing}`
    : original;
  if (current !== translated) node.nodeValue = translated;
  translatedTextNodes.set(node, translated);
}

function translateElementAttributes(element) {
  if (element.closest('[translate="no"]')) return;
  const names = ['placeholder', 'aria-label', 'title', 'alt'];
  if (element.tagName === 'INPUT' && ['button', 'submit', 'reset'].includes(element.type)) {
    names.push('value');
  }
  let originals = originalAttributes.get(element);
  let translated = translatedAttributes.get(element);
  if (!originals) {
    originals = new Map();
    translated = new Map();
    originalAttributes.set(element, originals);
    translatedAttributes.set(element, translated);
  }
  names.forEach((name) => {
    if (!element.hasAttribute(name)) return;
    const current = element.getAttribute(name);
    if (!originals.has(name) || current !== translated.get(name)) originals.set(name, current);
    const original = originals.get(name);
    const next = currentLanguage() === 'km' ? translatedUiText(original) : original;
    if (current !== next) element.setAttribute(name, next);
    translated.set(name, next);
  });
}

function translateSubtree(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (!root.parentElement || !['SCRIPT', 'STYLE'].includes(root.parentElement.tagName)) translateTextNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
  if (root.nodeType === Node.ELEMENT_NODE && root.closest('[translate="no"]')) return;
  if (root.nodeType === Node.ELEMENT_NODE) translateElementAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest('[translate="no"]')
        || node.parentElement && ['SCRIPT', 'STYLE'].includes(node.parentElement.tagName)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    },
  });
  let node;
  while ((node = walker.nextNode())) translateTextNode(node);
  if (root.querySelectorAll) root.querySelectorAll('*').forEach(translateElementAttributes);
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage() === 'km' ? 'km' : 'en';
  document.title = currentLanguage() === 'km'
    ? translatedUiText(ORIGINAL_DOCUMENT_TITLE)
    : ORIGINAL_DOCUMENT_TITLE;
  if (document.body) translateSubtree(document.body);
}

function setupLanguageToggle() {
  document.querySelectorAll('select[data-language-toggle]').forEach((select) => select.remove());
  const select = document.createElement('select');
  select.dataset.languageToggle = '';
  select.className = 'language-toggle';
  select.setAttribute('aria-label', 'Select language');
  select.innerHTML = '<option value="en">English</option><option value="km">Khmer</option>';
  select.value = currentLanguage();
  select.addEventListener('change', () => setLanguage(select.value));
  const container = document.querySelector('.site-nav-actions')
    || document.querySelector('#admin-nav .flex.items-center.gap-3')
    || document.querySelector('.registration-topbar');
  if (container) {
    container.prepend(select);
  } else {
    select.classList.add('language-toggle-floating');
    document.body.append(select);
  }
  applyTranslations();
}

function setupFavicon() {
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    document.head.append(favicon);
  }
  favicon.type = 'image/svg+xml';
  favicon.href = frontendAsset('img/favicon.svg');
}

function addFloatingLanguageToggle() {
  setupLanguageToggle();
}

if (document.body) {
  const languageObserver = new MutationObserver((changes) => {
    changes.forEach((change) => {
      if (change.type === 'characterData') translateTextNode(change.target);
      change.addedNodes.forEach((node) => translateSubtree(node));
    });
  });
  languageObserver.observe(document.body, { childList: true, characterData: true, subtree: true });
  applyTranslations();
  setupFavicon();
  if (!document.getElementById('nav') && !document.getElementById('admin-nav')) addFloatingLanguageToggle();
}

function companyHash(name) {
  return Array.from(String(name || 'Company')).reduce((value, char) =>
    (value * 31 + char.charCodeAt(0)) | 0, 0);
}

function companyPalette(name) {
  const palettes = [
    { background: '#dbeafe', primary: '#1d4ed8', accent: '#60a5fa' },
    { background: '#fef3c7', primary: '#b45309', accent: '#fbbf24' },
    { background: '#ede9fe', primary: '#6d28d9', accent: '#a78bfa' },
    { background: '#d1fae5', primary: '#047857', accent: '#34d399' },
    { background: '#cffafe', primary: '#0e7490', accent: '#22d3ee' },
    { background: '#ffe4e6', primary: '#be123c', accent: '#fb7185' },
  ];
  return palettes[Math.abs(companyHash(name)) % palettes.length];
}

function companyInitials(name) {
  const brandedInitials = {
    'chip mong group': 'CM',
    'aba bank': 'ABA',
    'acleda bank': 'ACL',
    'wing bank': 'W',
    'canadia bank': 'CB',
    'techo international airport': 'TECHO',
    'siem reap angkor international airport': 'SAI',
    'sihanoukville international airport': 'SIA',
    'cambodia airports': 'CA',
    'sathapana bank': 'SB',
    'prince bank': 'PB',
    'phillip bank': 'PB',
    'ftb bank': 'FTB',
  };
  const normalizedName = String(name || '').trim().toLowerCase();
  if (brandedInitials[normalizedName]) return brandedInitials[normalizedName];
  return String(name || 'Company').trim().split(/\s+/).filter(Boolean).slice(0, 2)
    .map((word) => word[0]).join('').toUpperCase() || 'CO';
}

function companyLogo(name, size = 'h-12 w-12') {
  const safeName = String(name || 'Company');
  const logoFiles = {
    'company name': 'sample-employer.svg',
    'sample employer': 'sample-employer.svg',
    'aba bank': 'ABA.png',
    'acleda bank': 'AC.png',
    'canadia bank': 'canadai.png',
    'chip mong group': 'chip mong.png',
    'wing bank': 'Wing .png',
    'sathapana bank': 'sathapana-bank.png',
    'prince bank': 'prince-bank.png',
    'phillip bank': 'phillip-bank.png',
    'ftb bank': 'ftb-bank.png',
    'smart axiata': 'smart-axiata.png',
    'cellcard': 'cellcard.png',
    'metfone': 'metfone.png',
    'khmer beverages': 'khmer-beverages.png',
    'royal group': 'royal-group.png',
    'amret': 'amret.png',
    'lucky supermarket': 'lucky-supermarket.png',
    'kfc': 'kfc.png',
    'techo international airport': 'techo-airport-logo.png',
    'siem reap angkor international airport': 'siem-reap-angkor-airport-logo.png',
    'sihanoukville international airport': 'sihanoukville-airport-logo.png',
    'phnom penh international airport': 'phnom-penh-international-airport-logo.png',
  };
  const logoFile = logoFiles[safeName.trim().toLowerCase()];
  if (logoFile) {
    const imageFit = ['sathapana bank', 'prince bank', 'phillip bank', 'ftb bank', 'smart axiata', 'cellcard', 'metfone', 'khmer beverages', 'royal group', 'amret', 'lucky supermarket', 'amazon cafe', 'kfc'].includes(safeName.trim().toLowerCase()) ? 'object-contain p-1' : 'object-cover';
    return `<span class="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ${size}">
      <img class="h-full w-full ${imageFit}" src="${esc(frontendAsset(`img/${logoFile}`))}" alt="${esc(safeName)} logo" loading="lazy" decoding="async">
    </span>`;
  }
  const colors = companyPalette(safeName);
  return `<span class="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${size}">
    <svg class="h-full w-full" viewBox="0 0 64 64" role="img" aria-label="${esc(safeName)} logo">
      <rect width="64" height="64" rx="32" fill="${colors.background}"/>
      <circle cx="50" cy="14" r="13" fill="${colors.accent}" opacity=".72"/>
      <path d="M0 48 24 24l16 16 11-11 13 13v22H0z" fill="${colors.primary}" opacity=".16"/>
      <text x="32" y="40" text-anchor="middle" fill="${colors.primary}" font-family="Arial,sans-serif" font-size="21" font-weight="700">${esc(companyInitials(safeName))}</text>
    </svg>
  </span>`;
}

function companyArtwork(name, industry = '', size = 'h-28') {
  const photos = [
    'team-collaboration.jpg',
    'creative-office.jpg',
    'modern-workspace.jpg',
    'desk-workspace.jpg',
  ];
  const companyCovers = {
    'aba bank': 'aba-bank.png',
    'acleda bank': 'acleda-bank.png',
    'canadia bank': 'canadia-bank.png',
    'chip mong group': 'chip-mong-group.png',
    'wing bank': 'wing-bank.png',
    'sathapana bank': 'sathapana-bank.png',
    'prince bank': 'prince-bank.png',
    'phillip bank': 'phillip-bank.png',
    'ftb bank': 'ftb-bank.png',
    'smart axiata': 'smart-axiata.png',
    'cellcard': 'cellcard.png',
    'metfone': 'metfone.png',
    'khmer beverages': 'khmer-beverages.png',
    'royal group': 'royal-group.png',
    'amret': 'amret.png',
    'lucky supermarket': 'lucky-supermarket.png',
    'kfc': 'kfc.png',
    'techo international airport': 'techo-international-airport.png',
    'siem reap angkor international airport': 'siem-reap-angkor-airport.png',
    'sihanoukville international airport': 'sihanoukville-airport.png',
    'phnom penh international airport': 'phnom-penh-international-airport.png',
  };
  const photo = companyCovers[String(name || '').trim().toLowerCase()]
    || photos[Math.abs(companyHash(name)) % photos.length];
  return `<div class="company-artwork relative w-full overflow-hidden ${size}" aria-hidden="true">
    <img class="h-full w-full object-cover" src="${esc(frontendAsset(`assets/company-photos/${photo}`))}" alt="" loading="lazy" decoding="async">
    ${industry ? `<span class="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800">${userText(localizedCategory(industry))}</span>` : ''}
  </div>`;
}

function localizedJobTitle(title) {
  const text = String(title || '');
  const match = text.match(/^(.*?)\s+\(([^()]*)\)\s*$/);
  return match ? match[2].trim() : text;
}

function displayJobType(value) {
  const text = String(value || '');
  return ({
    'full-time': 'Full-time',
    'part-time': 'Part-time',
    internship: 'Internship',
    contract: 'Contract',
  })[text.toLowerCase()] || text.replace(/-/g, ' ');
}

function localizedJobDescription(job) {
  return job.description_en || job.description || '';
}

function localizedLabel(text) {
  return currentLanguage() === 'km' ? translatedUiText(text) : text;
}

function localizedCompanyName(name) {
  return String(name || '');
}

function localizedCategory(category) {
  return String(category || '');
}

function localizedSalaryNote(job) {
  return job.salary_note_en || job.salary_note || '';
}

const session = {
  get token() { return localStorage.getItem('jh_token'); },
  get user() { try { return JSON.parse(localStorage.getItem('jh_user')); } catch { return null; } },
  set(token, user) { localStorage.setItem('jh_token', token); localStorage.setItem('jh_user', JSON.stringify(user)); },
  clear() { localStorage.removeItem('jh_token'); localStorage.removeItem('jh_user'); },
};

const frontendAccountsKey = 'jh_frontend_demo_accounts';
const previewApplicationsKey = 'jh_preview_applications';
const frontendDemoNotificationsKey = 'jh_frontend_demo_notifications';

function getFrontendDemoAccounts() {
  try { return JSON.parse(localStorage.getItem(frontendAccountsKey)) || []; }
  catch { return []; }
}

function saveFrontendDemoAccounts(accounts) {
  localStorage.setItem(frontendAccountsKey, JSON.stringify(accounts));
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.readAsDataURL(file);
  });
}

function isValidProfilePhoto(file) {
  return Boolean(file && file.size <= 5 * 1024 * 1024 && /\.(jpg|jpeg|png|webp)$/i.test(file.name));
}

function updateFrontendDemoProfilePhoto(userId, profilePhotoUrl) {
  const accounts = getFrontendDemoAccounts();
  const account = accounts.find((item) => String(item.id) === String(userId));
  if (!account) throw new Error('Demo account not found. Please sign in again.');
  account.profile_photo_url = profilePhotoUrl;
  saveFrontendDemoAccounts(accounts);
  return account;
}

function getFrontendDemoNotifications(userId) {
  try {
    const notifications = JSON.parse(localStorage.getItem(frontendDemoNotificationsKey)) || [];
    return Array.isArray(notifications)
      ? notifications.filter((notification) => String(notification.user_id) === String(userId))
      : [];
  } catch {
    return [];
  }
}

function createFrontendDemoJobNotifications(job) {
  const students = getFrontendDemoAccounts().filter((account) => account.role === 'student');
  const notifications = (() => {
    try {
      const stored = JSON.parse(localStorage.getItem(frontendDemoNotificationsKey)) || [];
      return Array.isArray(stored) ? stored : [];
    }
    catch { return []; }
  })();
  const createdAt = new Date().toISOString();
  students.forEach((student) => notifications.unshift({
    id: `frontend-notification-${Date.now()}-${student.id}`,
    user_id: student.id,
    job_id: job.id,
    title: job.title,
    company: job.company || 'Employer',
    created_at: createdAt,
    read_at: null,
  }));
  localStorage.setItem(frontendDemoNotificationsKey, JSON.stringify(notifications.slice(0, 1000)));
}

function markFrontendDemoNotificationsRead(userId) {
  const notifications = (() => {
    try {
      const stored = JSON.parse(localStorage.getItem(frontendDemoNotificationsKey)) || [];
      return Array.isArray(stored) ? stored : [];
    }
    catch { return []; }
  })();
  notifications.forEach((notification) => {
    if (String(notification.user_id) === String(userId) && !notification.read_at) {
      notification.read_at = new Date().toISOString();
    }
  });
  localStorage.setItem(frontendDemoNotificationsKey, JSON.stringify(notifications));
}

async function getStudentNotifications() {
  if (session.token?.startsWith('frontend-demo-')) {
    const notifications = getFrontendDemoNotifications(session.user.id);
    return {
      notifications,
      unreadCount: notifications.filter((notification) => !notification.read_at).length,
    };
  }
  return api('/notifications');
}

async function markStudentNotificationsRead() {
  if (session.token?.startsWith('frontend-demo-')) {
    markFrontendDemoNotificationsRead(session.user.id);
    return;
  }
  await api('/notifications/read-all', { method: 'PUT' });
}

function previewApplicationUserKey() {
  const user = session.user;
  return user ? String(user.id || user.email || '') : '';
}

function getPreviewApplications() {
  try {
    const applications = JSON.parse(localStorage.getItem(previewApplicationsKey)) || [];
    const userKey = previewApplicationUserKey();
    return Array.isArray(applications)
      ? applications.filter((application) => application.user_key === userKey)
      : [];
  } catch {
    return [];
  }
}

function savePreviewApplication(application) {
  const stored = (() => {
    try {
      const applications = JSON.parse(localStorage.getItem(previewApplicationsKey)) || [];
      return Array.isArray(applications) ? applications : [];
    } catch {
      return [];
    }
  })();
  stored.push({ ...application, user_key: previewApplicationUserKey() });
  localStorage.setItem(previewApplicationsKey, JSON.stringify(stored));
}

function withdrawPreviewApplication(applicationId) {
  const stored = (() => {
    try {
      const applications = JSON.parse(localStorage.getItem(previewApplicationsKey)) || [];
      return Array.isArray(applications) ? applications : [];
    } catch {
      return [];
    }
  })();
  const application = stored.find((item) => String(item.id) === String(applicationId));
  if (!application) return false;
  application.status = 'withdrawn';
  localStorage.setItem(previewApplicationsKey, JSON.stringify(stored));
  return true;
}

function frontendDemoRegister(body) {
  const accounts = getFrontendDemoAccounts();
  const email = String(body.email || '').trim().toLowerCase();
  if (accounts.some((account) => account.email === email))
    throw new Error('Email already registered');
  const account = {
    id: `frontend-${Date.now()}`,
    name: String(body.name || '').trim(),
    email,
    password: String(body.password || ''),
    role: body.role === 'employer' ? 'employer' : 'student',
    phone: body.phone || '',
    profile_photo_url: body.profile_photo_url || '',
  };
  accounts.push(account);
  saveFrontendDemoAccounts(accounts);
  return {
    token: `frontend-demo-${account.id}`,
    user: {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      profile_photo_url: account.profile_photo_url,
    },
  };
}

function frontendDemoLogin(body) {
  const email = String(body.email || '').trim().toLowerCase();
  const account = getFrontendDemoAccounts().find((item) =>
    item.email === email && item.password === String(body.password || '')
  );
  if (!account) throw new Error('Wrong email or password');
  return {
    token: `frontend-demo-${account.id}`,
    user: {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      profile_photo_url: account.profile_photo_url,
    },
  };
}

async function api(path, { method = 'GET', body } = {}) {
  const isFormData = body instanceof FormData;
  const res = await fetch(API + path, {
    method,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(session.token ? { Authorization: 'Bearer ' + session.token } : {}),
    },
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.error?.message || data?.message;
    const fallback = res.status === 413
      ? 'Uploaded files must be no larger than 5 MB.'
      : 'Something went wrong. Try again.';
    const error = new Error(typeof message === 'string' && message.trim() ? message : fallback);
    error.status = res.status;
    throw error;
  }
  return data;
}

async function logoutAndRedirect(destination, button) {
  if (button) button.disabled = true;
  let logoutError;
  try {
    if (session.token) await api('/auth/logout', { method: 'POST' });
  } catch (error) {
    if (error.status !== 401) logoutError = error;
  }
  session.clear();
  if (logoutError) {
    window.alert(`Signed out on this device, but the server could not confirm session revocation: ${logoutError.message}`);
  }
  location.href = destination;
}

function profilePhotoSource(profilePhotoUrl) {
  if (!profilePhotoUrl) return '';
  return String(profilePhotoUrl).startsWith('data:')
    ? profilePhotoUrl
    : new URL(profilePhotoUrl, API).href;
}

async function uploadProfilePhoto(file) {
  if (session.token?.startsWith('frontend-demo-')) {
    const profilePhotoUrl = await fileToDataUrl(file);
    return updateFrontendDemoProfilePhoto(session.user.id, profilePhotoUrl).profile_photo_url;
  }
  const body = new FormData();
  body.append('profilePicture', file);
  const result = await api('/profile/photo', { method: 'POST', body });
  return result.profile_photo_url;
}

function formatSalaryRange(values, formatter, openEnded) {
  if (values.length === 2) {
    return `${formatter(values[0])}–${formatter(values[1])}${openEnded ? '+' : ''}`;
  }
  return `${formatter(values[0])}${openEnded ? '+' : ''}`;
}

function salary(j) {
  if (!j.salary_min && !j.salary_max) return localizedLabel('Salary not listed');
  const formatUsd = (value) => `$${Number(value).toLocaleString('en-US')}`;
  const values = [j.salary_min, j.salary_max].filter((value) => value !== null && value !== undefined && value !== '');
  const usd = formatSalaryRange(values, formatUsd, j.salary_max_open_ended === true);
  const period = j.salary_period === 'year' ? 'year' : 'month';
  return `${usd} USD / ${period}`;
}

function salaryUsdRange(job) {
  const values = [job.salary_min, job.salary_max].filter((value) => value !== null && value !== undefined && value !== '');
  if (!values.length) return localizedLabel('Salary not listed');
  const formatUsd = (value) => `$${Number(value).toLocaleString('en-US')}`;
  const usd = formatSalaryRange(values, formatUsd, job.salary_max_open_ended === true);
  const period = job.salary_period === 'year' ? 'year' : 'month';
  return `${usd} USD / ${period}`;
}

function salaryCompact(job) {
  if (!job.salary_min && !job.salary_max) return localizedLabel('Salary not listed');
  const values = [job.salary_min, job.salary_max].filter((value) => value !== null && value !== undefined && value !== '');
  const formatUsd = (value) => `$${Number(value).toLocaleString('en-US')}`;
  const openEnded = job.salary_max_open_ended === true;
  const usd = formatSalaryRange(values, formatUsd, openEnded);
  const period = job.salary_period === 'year' ? 'year' : 'month';
  return `${usd} USD / ${period}`;
}

function notice(el, text, type = 'danger') {
  const palette = type === 'success'
    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
    : type === 'warning'
      ? 'border-amber-200 bg-amber-50 text-amber-800'
      : type === 'info'
        ? 'border-blue-200 bg-blue-50 text-blue-800'
        : 'border-red-200 bg-red-50 text-red-800';
  el.innerHTML = text ? `<div class="mb-3 rounded border ${palette} px-3 py-2 text-sm" role="alert">${esc(text)}</div>` : '';
}

function requireRolePage(role, base = '../') {
  const user = session.user;
  if (!session.token || !user) {
    const login = role === 'admin' ? 'admin-login.html' : 'login.html';
    const next = encodeURIComponent(location.pathname + location.search);
    location.href = `${base}pages/${login}?next=${next}`;
    return false;
  }
  if (user.role !== role) {
    const destination = user.role === 'employer' ? 'employer.html'
      : user.role === 'admin' ? 'admin.html' : 'student.html';
    location.href = `${base}pages/${destination}`;
    return false;
  }
  return true;
}

const SIDEBAR_ICON_PATHS = {
  dashboard: '<rect x="3.75" y="3.75" width="6.5" height="6.5" rx="1.25"/><rect x="13.75" y="3.75" width="6.5" height="6.5" rx="1.25"/><rect x="3.75" y="13.75" width="6.5" height="6.5" rx="1.25"/><rect x="13.75" y="13.75" width="6.5" height="6.5" rx="1.25"/>',
  search: '<circle cx="10.75" cy="10.75" r="6.25"/><path d="m15.5 15.5 4.25 4.25"/>',
  bookmark: '<path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z"/>',
  applications: '<path d="M7 3.75h7l4 4V20a1.25 1.25 0 0 1-1.25 1.25h-9.5A1.25 1.25 0 0 1 6 20V5a1.25 1.25 0 0 1 1-1.25Z"/><path d="M14 4v4h4M9 12h6M9 16h6"/>',
  profile: '<circle cx="12" cy="8" r="3.25"/><path d="M5.25 20a6.75 6.75 0 0 1 13.5 0"/>',
  logout: '<path d="M10 17l5-5-5-5M15 12H3.75"/><path d="M12 4h5.25A1.75 1.75 0 0 1 19 5.75v12.5A1.75 1.75 0 0 1 17.25 20H12"/>',
  jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
  users: '<path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7" r="4"/><path d="M17 11a4 4 0 1 0-1.4-7.75M17 14.5a4 4 0 0 1 4 4V20"/>',
  company: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>',
  post: '<path d="M6 3.75h7l4 4V12M13 4v4h4"/><path d="M18 15v7M14.5 18.5h7"/>',
  analytics: '<path d="M4 20V11M10 20V4M16 20v-7M22 20H2"/>',
  monetization: '<path d="M12 2v20M17 5.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1a1.75 1.75 0 1 1-2.5 2.5l-.1-.1a1.75 1.75 0 0 0-2.9 1.2v.3a1.75 1.75 0 1 1-3.5 0v-.2a1.75 1.75 0 0 0-2.9-1.3l-.1.1a1.75 1.75 0 1 1-2.5-2.5l.1-.1a1.75 1.75 0 0 0-1.2-2.9h-.3a1.75 1.75 0 1 1 0-3.5h.2a1.75 1.75 0 0 0 1.3-2.9l-.1-.1a1.75 1.75 0 1 1 2.5-2.5l.1.1a1.75 1.75 0 0 0 2.9-1.2v-.3a1.75 1.75 0 1 1 3.5 0v.2a1.75 1.75 0 0 0 2.9 1.3l.1-.1a1.75 1.75 0 1 1 2.5 2.5l-.1.1a1.75 1.75 0 0 0 1.2 2.9h.3a1.75 1.75 0 1 1 0 3.5h-.2a1.75 1.75 0 0 0-1.3 2.9Z"/>',
};

function sidebarIcon(name) {
  const path = SIDEBAR_ICON_PATHS[name];
  if (!path) throw new Error(`Unknown sidebar icon: ${name}`);
  return `<svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}

function renderAdminShell(active = 'dashboard') {
  document.getElementById('admin-nav').innerHTML = `
    <nav class="site-nav"><div class="site-nav-inner">
      <a class="site-brand" href="admin.html"><img class="site-brand-logo" src="${esc(frontendAsset('img/jobhub-logo.png'))}" alt="JobHub"></a>
      <span class="nav-role-marker">ADMIN</span>
      <button id="admin-menu-toggle" class="site-nav-toggle admin-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav-menu">
        <span></span><span></span><span></span>
      </button>
      <div id="site-nav-menu" class="site-nav-menu">
        <div class="site-nav-links">
          <a class="site-nav-link" href="../home.html">Home</a>
          <a class="site-nav-link" href="jobs.html">Find Jobs</a>
          <a class="site-nav-link" href="companies.html">Companies</a>
          <a class="site-nav-link" href="about.html">About Us</a>
        </div>
        <div class="site-nav-actions">
          <a class="nav-profile" href="admin-profile.html">My Profile</a>
          <button id="admin-logout" class="nav-sign-in" type="button">Log out</button>
        </div>
      </div>
    </div></nav>`;
  const items = [
    ['dashboard', 'Overview', 'admin.html', 'dashboard'],
    ['users', 'Users', 'admin-users.html', 'users'],
    ['companies', 'Companies', 'admin-companies.html', 'company'],
    ['jobs', 'Jobs', 'admin-jobs.html', 'jobs'],
    ['monetization', 'Monetization', 'admin-monetization.html', 'monetization'],
  ];
  document.getElementById('admin-sidebar').innerHTML = `
    <nav class="flex flex-wrap gap-2 p-3 md:block md:space-y-1 md:p-4" aria-label="Admin navigation">
      ${items.map(([id, label, href, icon]) => `<a class="flex items-center gap-2 rounded px-3 py-2 text-sm font-semibold no-underline ${id === active ? 'bg-[#123B66] text-white' : 'text-slate-700 hover:bg-slate-100'}" ${id === active ? 'aria-current="page"' : ''} href="${href}">${sidebarIcon(icon)}${label}</a>`).join('')}
    </nav>`;
  const sidebar = document.getElementById('admin-sidebar');
  const menu = document.getElementById('site-nav-menu');
  const menuToggle = document.getElementById('admin-menu-toggle');
  menuToggle.onclick = () => {
    const isOpen = menu.classList.toggle('open');
    sidebar.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  };
  sidebar.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    sidebar.classList.remove('open');
    menu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  });
  menu.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    menu.classList.remove('open');
    sidebar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  });
  const adminLogout = document.getElementById('admin-logout');
  adminLogout.onclick = () => logoutAndRedirect('admin-login.html', adminLogout);
  setupLanguageToggle();
}

// base is '' for home.html and '../' for files in /pages
function renderNav(base = '') {
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  const isAdminLoginPage = currentPage === 'admin-login.html';
  const u = isAdminLoginPage ? null : session.user;
  const publicLinks = isAdminLoginPage
    ? [['index.html', 'Home', 'index.html']]
    : [
      ['home.html', 'Home', 'home.html'],
      ['jobs.html', 'Find Jobs', 'pages/jobs.html'],
      ['companies.html', 'Companies', 'pages/companies.html'],
      ['about.html', 'About Us', 'pages/about.html'],
    ];
  const roleLinks = u?.role === 'student'
    ? [
      ['student.html', 'Dashboard', 'pages/student.html', 'dashboard'],
      ['saved.html', 'Saved Jobs', 'pages/saved.html', 'bookmark'],
      ['applications.html', 'My Applications', 'pages/applications.html', 'applications'],
      ['profile.html', 'Profile', 'pages/profile.html', 'profile'],
      ['plans.html', 'Pro Membership', 'pages/plans.html', 'analytics'],
    ]
    : u?.role === 'employer'
      ? [
        ['employer.html', 'Dashboard', 'pages/employer.html', 'dashboard'],
        ['employer-jobs.html', 'My Jobs', 'pages/employer-jobs.html', 'jobs'],
        ['employer-post.html', 'Post a Job', 'pages/employer-post.html', 'post'],
        ['employer-applicants.html', 'Applicants', 'pages/employer-applicants.html', 'users'],
        ['employer-analytics.html', 'Analytics', 'pages/employer-analytics.html', 'analytics'],
        ['employer-profile.html', 'Company Profile', 'pages/employer-profile.html', 'company'],
        ['plans.html', 'Premium Plans', 'pages/plans.html', 'analytics'],
      ]
      : [];
  const sidebarPages = u?.role === 'student'
    ? ['applications.html', 'saved.html', 'profile.html', 'plans.html']
    : u?.role === 'employer'
      ? ['employer.html', 'employer-jobs.html', 'employer-post.html', 'employer-applicants.html', 'employer-analytics.html', 'employer-profile.html', 'plans.html']
      : [];
  const hasRoleSidebar = sidebarPages.includes(currentPage);
  const publicPages = [...publicLinks.map(([page]) => page), 'index.html', 'company.html', 'job.html'];
  const isPublicPage = isAdminLoginPage || publicPages.includes(currentPage);
  const isStudentDashboard = u?.role === 'student' && ['student.html', 'dashboard.html'].includes(currentPage);
  const hasStudentNotifications = isStudentDashboard && currentPage === 'student.html';
  const visibleLinks = isPublicPage
    ? publicLinks
    : hasRoleSidebar
      ? []
      : isStudentDashboard ? publicLinks : [...publicLinks, ...roleLinks];
  const sidebarLinks = u?.role === 'student'
    ? [
      ['student.html', 'Dashboard', 'pages/student.html', 'dashboard'],
      ['jobs.html', 'Find Jobs', 'pages/jobs.html', 'search'],
      ['applications.html', 'My Applications', 'pages/applications.html', 'applications'],
      ['saved.html', 'Saved Jobs', 'pages/saved.html', 'bookmark'],
      ['profile.html', 'My Profile', 'pages/profile.html', 'profile'],
      ['plans.html', 'Pro Membership', 'pages/plans.html', 'analytics'],
    ]
    : roleLinks;
  const brandPath = isPublicPage
    ? 'home.html'
    : u?.role === 'student' ? 'pages/student.html'
      : u?.role === 'employer' ? 'pages/employer.html' : 'home.html';
  const profileLink = u?.role === 'student'
    ? `<a class="nav-profile" href="${base}pages/profile.html">My Profile</a>`
    : u?.role === 'employer'
      ? `<a class="nav-profile" href="${base}pages/employer-profile.html">Company Profile</a>`
      : u?.role === 'admin'
        ? `<a class="nav-profile" href="${base}pages/admin-profile.html">My Profile</a>`
        : '';
  const links = isAdminLoginPage
    ? ''
    : u
    ? hasRoleSidebar
      ? `<a class="nav-account" href="${base}pages/${u.role === 'employer' ? 'employer-profile.html' : 'profile.html'}" aria-label="Account settings"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z"/></svg></a>`
      : `${profileLink || `<span class="nav-user">${userText(u.name)}</span>`}<button id="logout" class="nav-sign-in">Log out</button>`
    : `<a class="nav-sign-in" href="${base}pages/login.html">Sign in</a><a class="nav-post-job" href="${base}pages/register.html">Create account</a>`;
  const studentNotifications = hasStudentNotifications ? `
    <div class="student-notifications">
      <button id="notification-toggle" class="dashboard-notification" type="button" aria-label="Notifications" aria-expanded="false" aria-controls="notification-panel">
        <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/>
          <path d="M10 21h4"/>
        </svg>
        <span id="notification-count" class="notification-count" hidden></span>
      </button>
      <section id="notification-panel" class="student-notifications-panel" aria-label="Notifications" hidden>
        <h2>Notifications</h2>
        <p id="notification-status" class="notification-status" role="status"></p>
        <div id="notification-list" class="notification-list"></div>
      </section>
    </div>` : '';
  const sidebar = hasRoleSidebar ? `
    <aside id="account-sidebar" class="account-sidebar">
      <nav aria-label="${u.role === 'employer' ? 'Employer' : 'Student'} navigation">
        ${sidebarLinks.map(([page, label, href, icon]) => `<a class="${currentPage === page ? 'active' : ''}" ${currentPage === page ? 'aria-current="page"' : ''} href="${base}${href}">${sidebarIcon(icon)}${label}</a>`).join('')}
      </nav>
      <button id="sidebar-logout" type="button">${sidebarIcon('logout')}Log Out</button>
    </aside>` : '';
  const renderedLinks = visibleLinks.map(([page, label, href]) =>
    `<a class="site-nav-link ${currentPage === page || (currentPage === 'home.html' && page === 'index.html') || (currentPage === 'company.html' && page === 'companies.html') || (currentPage === 'job.html' && page === 'jobs.html') ? 'active' : ''}" href="${base}${href}">${label}</a>`
  ).join('');
  document.getElementById('nav').innerHTML = `
    <nav class="site-nav"><div class="site-nav-inner">
      <a class="site-brand" href="${base}${brandPath}"><img class="site-brand-logo" src="${esc(frontendAsset('img/jobhub-logo.png'))}" alt="JobHub"></a>
      ${u && !isPublicPage ? `<span class="nav-role-marker">${u.role === 'student' ? 'Student' : 'Employer'}</span>` : ''}
      <button class="site-nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav-menu">
        <span></span><span></span><span></span>
      </button>
      <div id="site-nav-menu" class="site-nav-menu">
        <div class="site-nav-links">${renderedLinks}</div>
        <div class="site-nav-actions">${studentNotifications}${links}</div>
      </div>
    </div></nav>`;
  document.body.classList.toggle('role-sidebar-page', hasRoleSidebar);
  if (sidebar) document.getElementById('nav').insertAdjacentHTML('afterend', sidebar);
  const menu = document.getElementById('site-nav-menu');
  const toggle = document.querySelector('.site-nav-toggle');
  toggle.onclick = () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  };
  menu.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  });
  const out = document.getElementById('logout');
  if (out) out.onclick = () => logoutAndRedirect(base + 'home.html', out);
  const sidebarLogout = document.getElementById('sidebar-logout');
  if (sidebarLogout) sidebarLogout.onclick = () => logoutAndRedirect(base + 'home.html', sidebarLogout);
  setupLanguageToggle();
}
