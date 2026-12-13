import { renderCoins, renderClicker, renderHome, renderPacks, renderNft } from './render.js';
import { renderCollection } from './collection-view.js';
import { toast } from './feedback.js';

export { renderHome };

/** Обновляет всё, что зависит от монет и коллекции. NFT перерисовываются отдельно — только когда нужно. */
export function refreshAll() {
  renderCoins();
  renderClicker();
  renderHome();
  renderCollection();
}

export function renderAll() {
  refreshAll();
  renderPacks();
  renderNft();
}

/** Показывает сообщение действия (если есть) и обновляет интерфейс. */
export function finish(message) {
  if (message) toast(message);
  refreshAll();
}
