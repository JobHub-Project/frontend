(function () {
  if (!requireRolePage('student')) return;
  renderNav('../');

  const fallbackRoles = {
    'Junior Web Developer': { skills: ['html', 'css', 'javascript', 'git', 'react'], jobId: null },
    'Digital Marketing Assistant': { skills: ['communication', 'social media', 'analytics', 'content', 'seo'], jobId: null },
    'IT Support Officer': { skills: ['networking', 'troubleshooting', 'windows', 'communication', 'customer service'], jobId: null },
  };
  const learning = {
    javascript: ['JavaScript fundamentals', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
    react: ['React introduction', 'https://react.dev/learn'],
    git: ['Git and version control', 'https://git-scm.com/doc'],
    css: ['Responsive CSS', 'https://developer.mozilla.org/en-US/docs/Learn/CSS'],
    html: ['HTML fundamentals', 'https://developer.mozilla.org/en-US/docs/Learn/HTML'],
    networking: ['Networking basics', 'https://www.netacad.com/courses/networking-basics'],
    seo: ['SEO fundamentals', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
    analytics: ['Google Analytics guide', 'https://analytics.google.com/analytics/academy/'],
    sql: ['SQL fundamentals', 'https://www.postgresql.org/docs/current/tutorial.html'],
    postgresql: ['PostgreSQL tutorial', 'https://www.postgresql.org/docs/current/tutorial.html'],
    node: ['Node.js guide', 'https://nodejs.org/en/learn'],
    'node.js': ['Node.js guide', 'https://nodejs.org/en/learn'],
    python: ['Python tutorial', 'https://docs.python.org/3/tutorial/'],
  };
  const questions = [
    ['Behavioral', 'Tell me about a challenge you solved and what you learned.', 'Use the STAR method: describe the Situation, Task, Action, and Result.'],
    ['Technical', 'How would you explain this role’s most important skills to a teammate?', 'Include the concept, a practical example, and how you would verify the result.'],
    ['Motivation', 'Why are you interested in this role and organization?', 'Connect your skills and goals to the organization and role.'],
    ['Teamwork', 'Describe a time you disagreed with a teammate and how you resolved it.', 'Focus on listening, finding common ground, and achieving a shared outcome.'],
    ['Debugging', 'Walk me through how you investigate a problem when you do not know the cause.', 'Explain how you reproduce it, isolate variables, test hypotheses, and confirm the fix.'],
    ['Growth', 'Which skill are you currently improving and how are you practicing it?', 'Name a specific skill, concrete practice steps, and recent progress.'],
  ];

  let roleSkills = { ...fallbackRoles };
  let questionIndex = 0;
  let currentSkills = [];

  function parseSkills(raw) {
    return [...new Set(
      String(raw || '')
        .split(/[,;\n/|]+/)
        .map((skill) => skill.trim().toLowerCase())
        .filter((skill) => skill.length >= 2 && skill.length <= 40),
    )];
  }

  async function loadProfileAndJobs() {
    const [profileResult, jobsResult] = await Promise.allSettled([
      api('/profile'),
      api('/jobs?limit=50'),
    ]);

    if (jobsResult.status === 'fulfilled' && Array.isArray(jobsResult.value?.jobs)) {
      const liveRoles = {};
      for (const job of jobsResult.value.jobs) {
        const parsed = parseSkills(job.required_skills);
        if (!parsed.length) continue;
        const label = `${localizedJobTitle(job.title)} (${job.company})`;
        if (!liveRoles[label]) {
          liveRoles[label] = { skills: parsed, jobId: job.id };
        }
      }
      if (Object.keys(liveRoles).length) {
        roleSkills = liveRoles;
      }
    }

    if (profileResult.status === 'rejected') {
      throw profileResult.reason;
    }
    return parseSkills(profileResult.value?.skills);
  }

  function populateRoles() {
    const select = document.getElementById('target-job');
    select.innerHTML = Object.keys(roleSkills).map((role) => `<option>${esc(role)}</option>`).join('');
  }

  function renderSkillGap(skills) {
    const role = document.getElementById('target-job').value;
    const entry = roleSkills[role] || { skills: [], jobId: null };
    const required = entry.skills;
    const missing = required.filter((skill) => !skills.includes(skill));
    const matched = required.filter((skill) => skills.includes(skill));
    const percentage = required.length ? Math.round(matched.length / required.length * 100) : 0;
    const jobLink = entry.jobId
      ? `<a class="mt-3 inline-block text-sm font-bold text-blue-700 hover:underline" href="job.html?id=${encodeURIComponent(entry.jobId)}">View live job posting →</a>`
      : '';
    document.getElementById('skill-gap').innerHTML = `
      <div class="flex items-center justify-between"><span class="text-sm font-semibold">Skill match</span><strong class="text-xl">${percentage}%</strong></div>
      <div class="mt-2 h-2 rounded-full bg-slate-100"><div class="h-2 rounded-full bg-blue-600" style="width:${percentage}%"></div></div>
      <p class="mt-4 text-sm"><strong>Matched:</strong> ${matched.length ? matched.map(esc).join(', ') : 'None yet'}</p>
      <p class="mt-2 text-sm"><strong>Missing:</strong> ${missing.length ? missing.map(esc).join(', ') : 'No major gaps detected'}</p>
      ${jobLink}`;
    const items = missing.length ? missing : required.slice(0, 3);
    document.getElementById('learning-list').innerHTML = items.map((skill) => {
      const resource = learning[skill];
      if (!resource) return `<article class="rounded border border-slate-200 p-3"><strong>${esc(skill)}</strong><p class="mt-1 text-sm text-slate-500">Practice projects and focused exercises.</p></article>`;
      return `<article class="rounded border border-slate-200 p-3"><strong>${esc(resource[0])}</strong><a class="mt-2 block text-sm font-bold text-blue-700" href="${esc(resource[1])}" target="_blank" rel="noopener noreferrer">Open resource</a></article>`;
    }).join('');
  }

  function showQuestion() {
    const [category, question, guide] = questions[questionIndex];
    document.getElementById('interview-category').textContent = category;
    document.getElementById('interview-question').textContent = question;
    document.getElementById('interview-answer').value = '';
    document.getElementById('interview-feedback').innerHTML = `<p class="text-sm text-slate-500">Guide: ${esc(guide)}</p>`;
  }

  document.getElementById('target-job').addEventListener('change', () => renderSkillGap(currentSkills));
  document.getElementById('next-question').addEventListener('click', () => { questionIndex = (questionIndex + 1) % questions.length; showQuestion(); });
  document.getElementById('review-answer').addEventListener('click', () => {
    const answer = document.getElementById('interview-answer').value.trim();
    const words = answer ? answer.split(/\s+/).length : 0;
    document.getElementById('interview-feedback').innerHTML = answer
      ? `<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">Practice check: ${words} words. ${words < 25 ? 'Add a concrete example and the result.' : 'Good detail. Check whether you clearly explained your action and result.'}</p>`
      : '<p class="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">Write an answer before requesting a review.</p>';
  });

  populateRoles();
  loadProfileAndJobs().then((skills) => {
    currentSkills = skills;
    populateRoles();
    renderSkillGap(currentSkills);
  }).catch((error) => {
    populateRoles();
    document.getElementById('career-feedback').innerHTML =
      `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}. Update your profile and try again.</p>`;
    renderSkillGap([]);
  });
  showQuestion();
})();
