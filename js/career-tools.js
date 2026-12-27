(function () {
  if (!requireRolePage('student')) return;
  renderNav('../');

  const roleSkills = {
    'Junior Web Developer': ['html', 'css', 'javascript', 'git', 'react'],
    'Digital Marketing Assistant': ['communication', 'social media', 'analytics', 'content', 'seo'],
    'IT Support Officer': ['networking', 'troubleshooting', 'windows', 'communication', 'customer service'],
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
  };
  const questions = [
    ['Behavioral', 'Tell me about a challenge you solved and what you learned.', 'Use the STAR method: describe the Situation, Task, Action, and Result.'],
    ['Technical', 'How would you explain this role’s most important skills to a teammate?', 'Include the concept, a practical example, and how you would verify the result.'],
    ['Motivation', 'Why are you interested in this role and organization?', 'Connect your skills and goals to the organization and role.'],
  ];
  let questionIndex = 0;

  let currentSkills = [];

  async function loadProfileSkills() {
    const profile = await api('/profile');
    return String(profile.skills || '').split(/[,;\n]/).map((skill) => skill.trim().toLowerCase()).filter(Boolean);
  }

  function renderSkillGap(skills) {
    const role = document.getElementById('target-job').value;
    const required = roleSkills[role] || [];
    const missing = required.filter((skill) => !skills.includes(skill));
    const matched = required.filter((skill) => skills.includes(skill));
    const percentage = required.length ? Math.round(matched.length / required.length * 100) : 0;
    document.getElementById('skill-gap').innerHTML = `
      <div class="flex items-center justify-between"><span class="text-sm font-semibold">Skill match</span><strong class="text-xl">${percentage}%</strong></div>
      <div class="mt-2 h-2 rounded-full bg-slate-100"><div class="h-2 rounded-full bg-blue-600" style="width:${percentage}%"></div></div>
      <p class="mt-4 text-sm"><strong>Matched:</strong> ${matched.length ? matched.map(esc).join(', ') : 'None yet'}</p>
      <p class="mt-2 text-sm"><strong>Missing:</strong> ${missing.length ? missing.map(esc).join(', ') : 'No major gaps detected'}</p>`;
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

  document.getElementById('target-job').innerHTML = Object.keys(roleSkills).map((role) => `<option>${esc(role)}</option>`).join('');
  document.getElementById('target-job').addEventListener('change', () => renderSkillGap(currentSkills));
  document.getElementById('next-question').addEventListener('click', () => { questionIndex = (questionIndex + 1) % questions.length; showQuestion(); });
  document.getElementById('review-answer').addEventListener('click', () => {
    const answer = document.getElementById('interview-answer').value.trim();
    const words = answer ? answer.split(/\s+/).length : 0;
    document.getElementById('interview-feedback').innerHTML = answer
      ? `<p class="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">Practice check: ${words} words. ${words < 25 ? 'Add a concrete example and the result.' : 'Good detail. Check whether you clearly explained your action and result.'}</p>`
      : '<p class="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">Write an answer before requesting a review.</p>';
  });

  loadProfileSkills().then((skills) => {
    currentSkills = skills;
    renderSkillGap(currentSkills);
  }).catch((error) => {
    document.getElementById('career-feedback').innerHTML =
      `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">${esc(error.message)}. Update your profile and try again.</p>`;
    renderSkillGap([]);
  });
  showQuestion();
})();
