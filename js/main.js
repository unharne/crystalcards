import { flushSave } from './core/state.js';
import { startIncome } from './core/ticker.js';
import { universeStep } from './core/universe.js';
import { renderCoins } from './ui/render.js';
import { renderAll, refreshAll } from './ui/refresh.js';
import { refreshOpenCard } from './ui/card-modal.js';
import { bindEvents } from './ui/events/index.js';

renderAll();
bindEvents();
startIncome(renderCoins);

// «Вселенная» удваивает доход раз в минуту: обновляем интерфейс ровно в этот момент
let step = universeStep();
function syncUniverse() {
  const now = universeStep();
  if (now === step) return;
  step = now;
  refreshAll();
  refreshOpenCard();
}
setInterval(syncUniverse, 1000);

// Автосохранение: периодически и при уходе со страницы
setInterval(flushSave, 10_000);
addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { flushSave(); return; }
  step = universeStep();
  refreshAll();
  refreshOpenCard();
});
