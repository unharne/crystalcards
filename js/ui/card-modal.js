import { find } from '../core/collection.js';
import { income, sellValue, upgradeCost } from '../core/economy.js';
import { formatNumber } from '../core/format.js';
import { escapeHTML } from './dom.js';
import { rarityLabel } from './card.js';
import { openModal, closeModal } from './feedback.js';

/** Показывает (или обновляет) окно с подробностями карточки. */
export function showCard(id) {
  const c = find(id);
  if (!c) return closeModal();

  openModal(`
    <div class="modal-card" data-rarity="${c.rarity}">
      <div class="modal-emoji" aria-hidden="true">${c.emoji}</div>
      <h2>${escapeHTML(c.name)}</h2>
      <p class="card-rarity">${rarityLabel[c.rarity] ?? c.rarity}</p>
      <dl class="modal-stats">
        <div><dt>Доход</dt><dd>${formatNumber(income(c))}</dd></div>
        <div><dt>Уровень</dt><dd>${formatNumber(c.level)}</dd></div>
        <div><dt>Улучшение</dt><dd>${formatNumber(upgradeCost(c))}</dd></div>
        <div><dt>Продажа</dt><dd>${formatNumber(sellValue(c))}</dd></div>
      </dl>
      <button class="btn btn-primary btn-block" data-action="upgrade" data-id="${c.id}">Улучшить</button>
    </div>`);
}
