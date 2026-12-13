import { formatNumber } from '../core/format.js';
import { income, upgradeCost, isLocked } from '../core/economy.js';
import { isUniverse, doublings } from '../core/universe.js';
import { RARITIES } from '../config/game.js';
import { COIN, escapeHTML } from './dom.js';
import { universeArt } from './art.js';

export const rarityLabel = {
  ...Object.fromEntries(RARITIES.map(r => [r.name, r.label])),
  universe: 'Universe',
};

/** Картинка карточки: эмодзи или нарисованная иллюстрация. */
export const cardArt = card => (isUniverse(card) ? universeArt() : card.emoji);

/**
 * Разметка карточки.
 * mini — компактный вид для экрана открытия пака (без выбора, уровня и кнопок).
 */
export function cardHTML(card, { mini = false, selected = false } = {}) {
  const name = escapeHTML(card.name);
  const locked = isLocked(card);
  const count = card.count > 1 ? `<span class="card-count">×${card.count}</span>` : '';

  const check = mini || locked ? '' : `
    <label class="card-check" aria-label="Выбрать ${name}">
      <input type="checkbox" data-id="${card.id}" ${selected ? 'checked' : ''}>
    </label>`;

  const second = isUniverse(card)
    ? `<div><dt>Удвоений</dt><dd>${formatNumber(doublings(card))}</dd></div>`
    : `<div><dt>Уровень</dt><dd>${formatNumber(card.level)}</dd></div>`;
  const level = mini ? '' : second;

  let footer = '';
  if (!mini && locked) {
    footer = '<p class="card-cost card-note">Не улучшается и не продаётся</p>';
  } else if (!mini) {
    footer = `
    <p class="card-cost">Улучшение ${COIN} ${formatNumber(upgradeCost(card))}</p>
    <div class="card-actions">
      <button class="btn btn-primary btn-sm" data-action="upgrade" data-id="${card.id}">Улучшить</button>
      <button class="btn btn-danger btn-sm" data-action="sell" data-id="${card.id}">Продать</button>
    </div>`;
  }

  return `
    <article class="card${selected ? ' is-selected' : ''}" data-id="${card.id}" data-rarity="${card.rarity}"${card.special ? ` data-special="${card.special}"` : ''}>
      ${check}${count}
      <div class="card-emoji${card.special ? ' is-art' : ''}" aria-hidden="true">${cardArt(card)}</div>
      <h3 class="card-name">${name}</h3>
      <dl class="card-stats${mini ? ' is-single' : ''}">
        <div><dt>Доход</dt><dd>${formatNumber(income(card))}</dd></div>
        ${level}
      </dl>
      <p class="card-rarity">${rarityLabel[card.rarity] ?? card.rarity}</p>
      ${footer}
    </article>`;
}
