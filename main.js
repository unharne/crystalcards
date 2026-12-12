import { state, save } from './core/state.js';
import { totalIncome } from './core/economy.js';
import { renderAll, renderCoins, renderHome } from './ui/render.js';
import { bindEvents } from './ui/events.js';

renderAll();
bindEvents();

// Пассивный доход считаем по реально прошедшему времени:
// в фоновой вкладке браузер замедляет таймеры, и доход не должен из-за этого теряться.
const MAX_CATCHUP_SEC = 3600;
let last = performance.now();
let carry = 0;

setInterval(() => {
  const now = performance.now();
  carry += now - last;
  last = now;
  const sec = Math.min(Math.floor(carry / 1000), MAX_CATCHUP_SEC);
  if (!sec) return;
  carry = 0;
  state.coins += totalIncome(state.collection) * sec;
  renderCoins();
}, 500);

// Сохранение: периодически и при уходе со страницы
setInterval(save, 10_000);
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save();
  else renderHome();
});
