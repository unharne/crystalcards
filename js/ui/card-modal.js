import { find } from '../core/collection.js';
import { income, sellValue, upgradeCost, isLocked } from '../core/economy.js';
import { isUniverse, doublings } from '../core/universe.js';
import { formatNumber } from '../core/format.js';
import { escapeHTML } from './dom.js';
import { rarityLabel, cardArt } from './card.js';
import { openModal, closeModal, isModalOpen } from './feedback.js';

let openId = null;

function statsHTML(c) {
  if (isUniverse(c)) {
    const now = income(c);
    return `
      <div><dt>Доход</dt><dd>${formatNumber(now)}</dd></div>
      <div><dt>Через минуту</dt><dd>${formatNumber(now * 2)}</dd></div>
      <div><dt>Удвоений</dt><dd>${formatNumber(doublings(c))}</dd></div>
      <div><dt>За минуту</dt><dd>${formatNumber(now * 60)}</dd></div>`;
  }
  return `
      <div><dt>Доход</dt><dd>${formatNumber(income(c))}</dd></div>
      <div><dt>Уровень</dt><dd>${formatNumber(c.level)}</dd></div>
      <div><dt>Улучшение</dt><dd>${formatNumber(upgradeCost(c))}</dd></div>
      <div><dt>Продажа</dt><dd>${formatNumber(sellValue(c))}</dd></div>`;
}

const actionHTML = c => isLocked(c)
  ? '<p class="modal-note">Доход удваивается каждую минуту. Карту нельзя улучшать и продавать.</p>'
  : `<button class="btn btn-primary btn-block" data-action="upgrade" data-id="${c.id}">Улучшить</button>`;

/** Показывает (или обновляет) окно с подробностями карточки. */
export function showCard(id) {
  const c = find(id);
  if (!c) { openId = null; return closeModal(); }
  openId = id;

  openModal(`
    <div class="modal-card" data-rarity="${c.rarity}">
      <div class="modal-emoji" aria-hidden="true">${cardArt(c)}</div>
      <h2>${escapeHTML(c.name)}</h2>
      <p class="card-rarity">${rarityLabel[c.rarity] ?? c.rarity}</p>
      <dl class="modal-stats">${statsHTML(c)}</dl>
      ${actionHTML(c)}
    </div>`);
}

/** Обновляет открытое окно (например, когда у «Вселенной» наступило новое удвоение). */
export function refreshOpenCard() {
  if (isModalOpen() && openId != null) showCard(openId);
}
