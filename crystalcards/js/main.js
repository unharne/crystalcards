import { state, save } from './core/state.js';
import { totalIncome } from './core/economy.js';
import { renderAll, renderCoins } from './ui/render.js';
import { bindEvents, setLite } from './ui/events.js';

renderAll();
bindEvents();
setLite(state.lite ?? matchMedia('(prefers-reduced-motion: reduce)').matches, false);

// Пассивный доход каждую секунду
setInterval(() => {
  state.coins += totalIncome(state.collection);
  renderCoins();
}, 1000);

// Сохранение: периодически и при уходе со страницы
setInterval(save, 10_000);
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
