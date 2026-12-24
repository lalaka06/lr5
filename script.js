// =======================
// Задание 1: активность пользователя
// =======================
const idleBanner = document.getElementById('idleBanner');
const yesBtn = document.getElementById('yesBtn');
const clickCounterEl = document.getElementById('clickCounter');
let clickCount = 0;
let idleTimer;

function showIdleBanner() {
  idleBanner.classList.remove('hidden');
  logEvent('idle', '15 сек без действий');
}

function resetIdleTimer() {
  clearTimeout(idleTimer);
  idleBanner.classList.add('hidden');
  idleTimer = setTimeout(showIdleBanner, 15000);
}

// Счётчик кликов + сброс таймера
document.addEventListener('mousemove', resetIdleTimer);
document.addEventListener('click', () => {
  clickCount++;
  clickCounterEl.textContent = clickCount;
  resetIdleTimer();
});

yesBtn.addEventListener('click', () => {
  idleBanner.classList.add('hidden');
  resetIdleTimer();
});

resetIdleTimer();

// =======================
// Задание 2: бургер-меню
// =======================
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('open');
});

// =======================
// Задание 3: тема по времени суток
// =======================
function setThemeByTime() {
  const hour = new Date().getHours();
  if (hour >= 21 || hour < 7) {
    document.body.classList.add('night');
  } else {
    document.body.classList.remove('night');
  }
}
setThemeByTime();

// =======================
// Задание 4: кнопка "Мне нравится"
// =======================
const likeBtn = document.getElementById('likeBtn');
const likeMessage = document.getElementById('likeMessage');
let likeCount = 0;
let likeResetTimer;

likeBtn.addEventListener('click', () => {
  likeCount++;
  logEvent('click', 'likeBtn');
  clearTimeout(likeResetTimer);

  if (likeCount >= 3) {
    likeMessage.classList.remove('hidden');
  }

  // сброс через 5 секунд без нажатий
  likeResetTimer = setTimeout(() => {
    likeCount = 0;
    likeMessage.classList.add('hidden');
  }, 5000);
});

// =======================
// Задание 5: таблица событий
// =======================
const eventTableBody = document.querySelector('#eventTable tbody');

function logEvent(eventType, info) {
  const now = new Date();
  const time = now.toLocaleTimeString('ru-RU', {
    hour: '2-digit', minute: '2-digit'
  });

  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${time}</td>
    <td>${eventType}</td>
    <td>${info || ''}</td>
  `;
  eventTableBody.appendChild(row);
}