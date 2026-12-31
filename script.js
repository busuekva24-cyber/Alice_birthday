// Открытие письма
const letter = document.getElementById('openLetter');
const letterHint = document.getElementById('letterHint');
letter.addEventListener('click', () => {
  const opened = letter.classList.toggle('opened');
  letterHint.innerHTML = opened
    ? 'Пусть сказка начинается <span>✦</span>'
    : 'Нажми на письмо, чтобы открыть <span>↓</span>';
  burstSparkles(18);
});

// Мягкое появление секций при прокрутке
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Золотые искры
const sparkleLayer = document.getElementById('sparkles');
function makeSparkle() {
  const s = document.createElement('span');
  s.className = 'sparkle';
  s.textContent = Math.random() > 0.5 ? '✦' : '✧';
  s.style.left = `${Math.random() * 100}%`;
  s.style.top = `${Math.random() * 100}%`;
  s.style.fontSize = `${8 + Math.random() * 15}px`;
  s.style.animationDuration = `${2 + Math.random() * 2.5}s`;
  sparkleLayer.appendChild(s);
  setTimeout(() => s.remove(), 4800);
}
function burstSparkles(amount = 12) {
  for (let i = 0; i < amount; i++) setTimeout(makeSparkle, i * 55);
}
setInterval(() => { if (Math.random() > 0.25) makeSparkle(); }, 420);

// Падающие лепестки
const petalLayer = document.getElementById('petals');
const petalSymbols = ['✿', '❀', '✧', '✾'];
function makePetal() {
  const p = document.createElement('span');
  p.className = 'petal';
  p.textContent = petalSymbols[Math.floor(Math.random() * petalSymbols.length)];
  p.style.left = `${Math.random() * 100}%`;
  p.style.fontSize = `${10 + Math.random() * 13}px`;
  p.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
  p.style.animationDuration = `${8 + Math.random() * 9}s`;
  petalLayer.appendChild(p);
  setTimeout(() => p.remove(), 18000);
}
setInterval(makePetal, 1250);

// Отсчёт до 14 января 2027 года, 17:00 по времени устройства гостя
const eventDate = new Date(2027, 0, 14, 17, 0, 0);
const pad = n => String(n).padStart(2, '0');
function updateCountdown() {
  const diff = eventDate.getTime() - Date.now();
  const note = document.getElementById('countdownNote');
  if (diff <= 0) {
    document.getElementById('days').textContent = '000';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    note.textContent = 'Сегодня наша сказка оживает! С днём рождения, Алиса! ✨';
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = String(days).padStart(3, '0');
  document.getElementById('hours').textContent = pad(hours);
  document.getElementById('minutes').textContent = pad(minutes);
  document.getElementById('seconds').textContent = pad(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Небольшой блеск при клике по важным элементам
document.querySelectorAll('.event-card, .gold-button').forEach(el => {
  el.addEventListener('click', () => burstSparkles(8));
});
