const chatBox = document.getElementById('chatBox');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const contacts = document.querySelectorAll('.contact');
const chatWith = document.getElementById('chatWith');

// Store messages per user
const messageHistories = {
  "John": [],
  "Alice": []
};

let currentUser = "John"; // default selected

function renderMessages(user) {
  chatBox.innerHTML = '';
  messageHistories[user].forEach(msg => {
    const messageEl = document.createElement('div');
    messageEl.classList.add('message', msg.type);
    messageEl.innerHTML = `${msg.text}<span class="time">${msg.time}</span>`;
    chatBox.appendChild(messageEl);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  messageHistories[currentUser].push({ text, time, type: 'sent' });
  renderMessages(currentUser);
  messageInput.value = '';
}

// Send on button click or enter
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMessage();
});

// Handle contact switch
contacts.forEach(contact => {
  contact.addEventListener('click', () => {
    // Remove active class
    contacts.forEach(c => c.classList.remove('active'));
    contact.classList.add('active');

    // Update current user
    currentUser = contact.dataset.user;
    chatWith.textContent = currentUser;
    renderMessages(currentUser);
  });
});

// Initial load
renderMessages(currentUser);