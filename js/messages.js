const currentUser = session.user;
const applicationId = new URLSearchParams(location.search).get('application_id');
const messageList = document.getElementById('message-list');
const feedback = document.getElementById('message-feedback');
const form = document.getElementById('message-form');
const contentField = document.getElementById('message-content');

if (!currentUser || !['student', 'employer'].includes(currentUser.role)) {
  location.replace('login.html');
} else {
  renderNav('../');

  document.getElementById('conversation-back').addEventListener('click', () => {
    if (history.length > 1) history.back();
    else location.href = currentUser.role === 'employer' ? 'employer-applicants.html' : 'applications.html';
  });

  function showFeedback(message, isError) {
    feedback.innerHTML = message
      ? `<p class="rounded border ${isError ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-800'} p-3 text-sm" role="${isError ? 'alert' : 'status'}">${esc(message)}</p>`
      : '';
  }

  function renderMessages(messages) {
    messageList.innerHTML = messages.length ? messages.map((message) => {
      const mine = String(message.sender_id) === String(currentUser.id);
      return `<li class="max-w-[90%] rounded-lg ${mine ? 'self-end bg-blue-50' : 'self-start bg-slate-100'} px-4 py-3">
        <p class="text-xs font-bold text-slate-600">${esc(mine ? 'You' : message.sender_name)}</p>
        <p class="mt-1 whitespace-pre-wrap break-words text-sm text-slate-800">${esc(message.content)}</p>
        <time class="mt-2 block text-right text-[11px] text-slate-500">${esc(new Date(message.created_at).toLocaleString())}</time>
      </li>`;
    }).join('') : '<li class="m-auto text-center text-sm text-slate-500">No messages yet. Send a message to start the conversation.</li>';
    messageList.scrollTop = messageList.scrollHeight;
  }

  async function loadMessages() {
    if (!applicationId) {
      showFeedback('This conversation link is missing its application ID.', true);
      messageList.replaceChildren();
      return;
    }
    try {
      const result = await api(`/messages?application_id=${encodeURIComponent(applicationId)}`);
      document.getElementById('conversation-title').textContent = localizedJobTitle(result.application.job_title);
      document.getElementById('conversation-meta').textContent = `${localizedCompanyName(result.application.company)} · ${result.application.status}`;
      renderMessages(result.messages);
      showFeedback('', false);
    } catch (error) {
      showFeedback(error.message, true);
    }
  }

  document.getElementById('refresh-messages').addEventListener('click', loadMessages);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const content = contentField.value.trim();
    if (!content) return;
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      await api('/messages', {
        method: 'POST',
        body: { application_id: applicationId, content },
      });
      contentField.value = '';
      await loadMessages();
    } catch (error) {
      showFeedback(error.message, true);
    } finally {
      button.disabled = false;
    }
  });

  loadMessages();
}
