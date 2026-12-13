import { formatNumber } from '../core/format.js';
import { income, upgradeCost } from '../core/economy.js';
import { RARITIES } from '../config/game.js';
import { COIN, escapeHTML } from './dom.js';

export const rarityLabel = Object.fromEntries(RARITIES.map(r => [r.name, r.label]));

/**
 * Разметка карточки.
 * mini — компактный вид для экрана открытия пака (без выбора, уровня и кнопок).
 */
export function cardHTML(card, { mini = false, selected = false } = {}) {
  const name = escapeHTML(card.name);
  const count = card.count > 1 ? `<span class="card-count">×${card.count}</span>` : '';

  const check = mini ? '' : `
    <label class="card-check" aria-label="Выбрать ${name}">
      <input type="checkbox" data-id="${card.id}" ${selected ? 'checked' : ''}>
    </label>`;

  const level = mini ? '' : `<div><dt>Уровень</dt><dd>${formatNumber(card.level)}</dd></div>`;

  const footer = mini ? '' : `
    <p class="card-cost">Улучшение ${COIN} ${formatNumber(upgradeCost(card))}</p>
    <div class="card-actions">
      <button class="btn btn-primary btn-sm" data-action="upgrade" data-id="${card.id}">Улучшить</button>
      <button class="btn btn-danger btn-sm" data-action="sell" data-id="${card.id}">Продать</button>
    </div>`;

  return `
    <article class="card${selected ? ' is-selected' : ''}" data-id="${card.id}" data-rarity="${card.rarity}">
      ${check}${count}
      <div class="card-emoji" aria-hidden="true">${card.emoji}</div>
      <h3 class="card-name">${name}</h3>
      <dl class="card-stats${mini ? ' is-single' : ''}">
        <div><dt>Доход</dt><dd>${formatNumber(income(card))}</dd></div>
        ${level}
      </dl>
      <p class="card-rarity">${rarityLabel[card.rarity] ?? card.rarity}</p>
      ${footer}
    </article>`;
}
