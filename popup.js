// ── Time of day config ────────────────────────────────────────────────────────
const TIME_PERIODS = {
  morning:   { emoji: '☀️',  label: 'Good morning',   sub: 'lovely to see you ✨' },
  afternoon: { emoji: '🌤️', label: 'Good afternoon',  sub: 'hope your day is going well 🌷' },
  evening:   { emoji: '🌆',  label: 'Good evening',   sub: 'you made it through the day 🌸' },
  night:     { emoji: '🌙',  label: 'Good night',     sub: 'rest up, you deserve it 💤' },
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function getTimePeriod() {
  const h = new Date().getHours();
  if (h >= 5  && h < 12) return 'morning';
  if (h >= 12 && h < 17) return 'afternoon';
  if (h >= 17 && h < 21) return 'evening';
  return 'night';
}

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── Update UI ─────────────────────────────────────────────────────────────────
function updateGreeting(name) {
  const period = TIME_PERIODS[getTimePeriod()];
  document.getElementById('greet').textContent    = name || 'friend';
  document.getElementById('subtext').textContent  = period.sub;
  document.getElementById('todEmoji').textContent = period.emoji;
  document.getElementById('todLabel').textContent = period.label;
}

function updateClock() {
  document.getElementById('clock').textContent = formatTime();
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateClock();
  setInterval(updateClock, 10000);

  // Load saved name
  chrome.storage.local.get('userName', ({ userName }) => {
    updateGreeting(userName);
    if (userName) document.getElementById('nameInput').value = userName;
  });

  // Save on button click
  document.getElementById('saveBtn').addEventListener('click', () => {
    const name = document.getElementById('nameInput').value.trim();
    chrome.storage.local.set({ userName: name }, () => updateGreeting(name));
  });

  // Save on Enter key
  document.getElementById('nameInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('saveBtn').click();
  });

  // Live preview while typing
  document.getElementById('nameInput').addEventListener('input', (e) => {
    document.getElementById('greet').textContent = e.target.value.trim() || 'friend';
  });
});