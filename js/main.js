import { flushSave } from './core/state.js';
import { startIncome } from './core/ticker.js';
import { renderCoins } from './ui/render.js';
import { renderAll, renderHome } from './ui/refresh.js';
import { bindEvents } from './ui/events/index.js';

renderAll();
bindEvents();
startIncome(renderCoins);

// Автосохранение: периодически и при уходе со страницы
setInterval(flushSave, 10_000);
addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flushSave();
  else renderHome();
});
