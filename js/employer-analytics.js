if (requireRolePage('employer')) {
  renderNav('../');

  const feedback = document.getElementById('analytics-feedback');
  const chart = document.getElementById('applications-chart');
  let months = [];

  function drawChart() {
    const context = chart.getContext('2d');
    if (!context) return;
    const bounds = chart.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    chart.width = Math.max(1, Math.floor(bounds.width * ratio));
    chart.height = Math.max(1, Math.floor(bounds.height * ratio));
    context.scale(ratio, ratio);
    const width = bounds.width;
    const height = bounds.height;
    const padding = { top: 16, right: 12, bottom: 34, left: 30 };
    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;
    const maximum = Math.max(1, ...months.map((month) => month.count));
    context.clearRect(0, 0, width, height);
    context.font = '12px sans-serif';
    context.textAlign = 'center';
    months.forEach((month, index) => {
      const slot = plotWidth / months.length;
      const barWidth = Math.min(42, slot * 0.58);
      const barHeight = month.count ? Math.max(2, (month.count / maximum) * plotHeight) : 0;
      const x = padding.left + slot * index + (slot - barWidth) / 2;
      const y = padding.top + plotHeight - barHeight;
      context.fillStyle = '#1E3A5F';
      context.fillRect(x, y, barWidth, barHeight);
      context.fillStyle = '#64748B';
      context.fillText(month.label, x + barWidth / 2, height - 10);
      if (month.count) {
        context.fillStyle = '#111827';
        context.fillText(String(month.count), x + barWidth / 2, y - 6);
      }
    });
    context.strokeStyle = '#E5E7EB';
    context.beginPath();
    context.moveTo(padding.left, padding.top + plotHeight);
    context.lineTo(width - padding.right, padding.top + plotHeight);
    context.stroke();
  }

  function renderPipeline(statuses) {
    const counts = Object.fromEntries(statuses.map((item) => [item.status, Number(item.count)]));
    const steps = [
      ['Pending', counts.pending || 0],
      ['Under review', counts.reviewed || 0],
      ['Shortlisted', counts.shortlisted || 0],
      ['Interview', counts.interview || 0],
      ['Accepted', (counts.accepted || 0) + (counts.hired || 0)],
      ['Rejected', counts.rejected || 0],
      ['Withdrawn', counts.withdrawn || 0],
    ];
    document.getElementById('pipeline-list').innerHTML = steps.map(([label, count]) => `
      <li class="flex items-center justify-between border-b border-slate-100 pb-2">
        <span class="text-sm font-semibold text-slate-700">${label}</span>
        <span class="font-mono text-sm font-bold text-slate-900">${count}</span>
      </li>`).join('');
  }

  async function loadAnalytics() {
    try {
      const result = await api('/dashboard');
      if (!result.advancedAnalyticsAvailable) {
        months = [];
        drawChart();
        document.getElementById('monthly-summary').innerHTML = '';
        document.getElementById('pipeline-list').innerHTML =
          '<li class="text-sm text-slate-600">Recruitment analytics are available with Employer Premium.</li>';
        feedback.innerHTML = '<p class="rounded border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">Upgrade to Employer Premium to view monthly application trends and pipeline analytics. <a class="font-bold underline" href="plans.html">View plans</a>.</p>';
        return;
      }
      const counts = new Map(result.applicationsByMonth.map((item) => [item.month, Number(item.count)]));
      const now = new Date();
      months = Array.from({ length: 6 }, (_, index) => {
        const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        return {
          key,
          label: date.toLocaleDateString(currentLanguage() === 'km' ? 'km-KH' : 'en', { month: 'short' }),
          count: counts.get(key) || 0,
        };
      });
      document.getElementById('monthly-summary').innerHTML = `
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <caption class="sr-only">Application counts per month</caption>
            <thead><tr class="border-b border-slate-200 text-slate-500"><th class="py-2 pr-4">Month</th><th class="py-2">Applications</th></tr></thead>
            <tbody>${months.map((month) => `<tr class="border-b border-slate-100"><th class="py-2 pr-4 font-medium">${esc(month.label)}</th><td class="py-2 font-mono">${month.count}</td></tr>`).join('')}</tbody>
          </table>
        </div>`;
      renderPipeline(result.applicationsByStatus);
      drawChart();
    } catch (error) {
      feedback.innerHTML = `<p class="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">${esc(error.message)}. Please try again.</p>`;
    }
  }

  window.addEventListener('resize', drawChart);
  document.addEventListener('jobhub:languagechange', loadAnalytics);
  loadAnalytics();
}
