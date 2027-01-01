const currentUser = session.user;
let applicationId = new URLSearchParams(location.search).get('application_id');
const messageList = document.getElementById('message-list');
const threadList = document.getElementById('thread-list');
const feedback = document.getElementById('message-feedback');
const form = document.getElementById('message-form');
const contentField = document.getElementById('message-content');
const sendButton = document.getElementById('send-message');
let lastMessageSignature = '';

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

  function renderThreads(threads) {
    if (!threads.length) {
      threadList.innerHTML = '<p class="p-4 text-sm text-slate-500">No conversations yet.</p>';
      return;
    }
    threadList.innerHTML = threads.map((thread) => {
      const isActive = String(thread.application_id) === String(applicationId);
      const preview = thread.last_message
        ? String(thread.last_message).slice(0, 80)
        : 'No messages yet';
      const time = thread.last_message_at
        ? new Date(thread.last_message_at).toLocaleDateString()
        : '';
      return `<a class="block px-4 py-3 text-sm no-underline ${isActive ? 'bg-blue-50' : 'hover:bg-slate-50'}" href="messages.html?application_id=${encodeURIComponent(thread.application_id)}">
        <div class="flex items-center justify-between gap-2">
          <strong class="truncate text-slate-900">${userText(localizedJobTitle(thread.job_title))}</strong>
          <span class="shrink-0 text-[11px] text-slate-400">${esc(time)}</span>
        </div>
        <p class="mt-0.5 truncate text-xs text-slate-600">${userText(thread.other_participant)} · ${userText(localizedCompanyName(thread.company))}</p>
        <p class="mt-1 truncate text-xs text-slate-500">${userText(preview)}</p>
      </a>`;
    }).join('');
  }

  function renderMessages(messages, forceScroll = false) {
    const signature = messages.map((m) => m.id).join(',');
    const changed = signature !== lastMessageSignature;
    lastMessageSignature = signature;
    if (!changed && !forceScroll) return;

    messageList.innerHTML = messages.length ? messages.map((message) => {
      const mine = String(message.sender_id) === String(currentUser.id);
      return `<li class="max-w-[90%] rounded-lg ${mine ? 'self-end bg-blue-50' : 'self-start bg-slate-100'} px-4 py-3">
        <p class="text-xs font-bold text-slate-600">${mine ? esc('You') : userText(message.sender_name)}</p>
        <p class="mt-1 whitespace-pre-wrap break-words text-sm text-slate-800">${userText(message.content)}</p>
        <time class="mt-2 block text-right text-[11px] text-slate-500">${esc(new Date(message.created_at).toLocaleString())}</time>
      </li>`;
    }).join('') : '<li class="m-auto text-center text-sm text-slate-500">No messages yet. Send a message to start the conversation.</li>';
    messageList.scrollTop = messageList.scrollHeight;
  }

  async function loadThreads() {
    try {
      const result = await api('/messages/threads');
      const threads = result.threads || [];
      if (!applicationId && threads.length) {
        applicationId = String(threads[0].application_id);
        history.replaceState(null, '', `messages.html?application_id=${encodeURIComponent(applicationId)}`);
      }
      renderThreads(threads);
    } catch (error) {
      threadList.innerHTML = `<p class="p-4 text-xs text-red-700">${esc(error.message)}</p>`;
    }
  }

  async function loadMessages({ forceScroll = false } = {}) {
    if (!applicationId) {
      document.getElementById('conversation-title').textContent = 'No conversation selected';
      document.getElementById('conversation-meta').textContent = '';
      messageList.innerHTML = '<li class="m-auto text-center text-sm text-slate-500">Choose a conversation from the left panel or apply for a job to start messaging.</li>';
      contentField.disabled = true;
      sendButton.disabled = true;
      return;
    }
    contentField.disabled = false;
    sendButton.disabled = false;
    try {
      const result = await api(`/messages?application_id=${encodeURIComponent(applicationId)}`);
      document.getElementById('conversation-title').innerHTML = userText(localizedJobTitle(result.application.job_title));
      document.getElementById('conversation-meta').innerHTML = `${userText(result.application.other_participant)} · ${userText(localizedCompanyName(result.application.company))} · ${esc(result.application.status)}`;
      renderMessages(result.messages, forceScroll);
      showFeedback('', false);
    } catch (error) {
      showFeedback(error.message, true);
    }
  }

  document.getElementById('refresh-messages').addEventListener('click', () => {
    loadThreads();
    loadMessages({ forceScroll: true });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const content = contentField.value.trim();
    if (!content || !applicationId) return;
    sendButton.disabled = true;
    try {
      await api('/messages', {
        method: 'POST',
        body: { application_id: applicationId, content },
      });
      contentField.value = '';
      await Promise.all([loadThreads(), loadMessages({ forceScroll: true })]);
    } catch (error) {
      showFeedback(error.message, true);
    } finally {
      sendButton.disabled = false;
    }
  });

  const refreshTimer = window.setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    loadThreads();
    if (applicationId) loadMessages();
  }, 10000);
  window.addEventListener('beforeunload', () => window.clearInterval(refreshTimer));

  (async () => {
    await loadThreads();
    await loadMessages({ forceScroll: true });
  })();
}
