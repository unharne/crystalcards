import { state } from '../core/state.js';
import { formatNumber } from '../core/format.js';
import { income, sellValue, upgradeCost, totalIncome } from '../core/economy.js';
import { find } from '../core/collection.js';
import { RARITIES, PACKS, NFT_CARDS } from '../config/data.js';

// Выбранные карты живут здесь, а не в DOM
export const selected = new Set();

const $ = id => document.getElementById(id);
const rarityLabel = Object.fromEntries(RARITIES.map(r => [r.name, r.label]));

export function renderCoins() {
  $('coins').textContent = formatNumber(state.coins);
}

export function renderClicker() {
  $('clicker-count').textContent = `Кликов: ${formatNumber(state.clickerClicks)}`;
  $('clicker-earned').textContent = `Заработано монет: ${formatNumber(state.clickerEarned)}`;
}

export function renderHome() {
  $('collection-count').textContent = formatNumber(state.collection.length);
  $('total-mps').textContent = formatNumber(totalIncome(state.collection));
}

export function cardHTML(card, { mini = false, isSelected = false } = {}) {
  const inc = income(card);
  const check = mini ? '' : `
    <label class="card-check" aria-label="Выбрать ${card.name}">
      <input type="checkbox" data-id="${card.id}" ${isSelected ? 'checked' : ''}>
    </label>`;
  const count = card.count > 1 ? `<span class="card-count">x${card.count}</span>` : '';
  const level = mini ? '' : `<div><dt>🏆 Уровень</dt><dd>${card.level}</dd></div>`;
  const footer = mini ? '' : `
    <p class="card-cost">📈 ${formatNumber(upgradeCost(card))}</p>
    <div class="card-actions">
      <button class="btn btn-upgrade" data-action="upgrade" data-id="${card.id}">Улучшить</button>
      <button class="btn btn-sell" data-action="sell" data-id="${card.id}">Продать</button>
    </div>`;

  return `
    <article class="card ${isSelected ? 'is-selected' : ''}" data-id="${card.id}" data-rarity="${card.rarity}">
      ${check}${count}
      <div class="card-emoji" aria-hidden="true">${card.emoji}</div>
      <h3 class="card-name">${card.name}</h3>
      <dl class="card-stats">
        <div><dt>💰 Доход</dt><dd>${formatNumber(inc)}</dd></div>
        ${level}
      </dl>
      <p class="card-rarity">${rarityLabel[card.rarity]}</p>
      ${footer}
    </article>`;
}

export function renderCollection() {
  for (const id of [...selected]) if (!find(id)) selected.delete(id);

  const rarity = $('rarity-filter').value;
  const list = state.collection
    .filter(c => !rarity || c.rarity === rarity)
    .sort((a, b) => income(b) - income(a));

  $('collection-grid').innerHTML = list.length
    ? list.map(c => cardHTML(c, { isSelected: selected.has(c.id) })).join('')
    : '<p class="empty">Коллекция пуста — открой пак в разделе «Анпакинг»</p>';

  renderSelection();
}

export function renderSelection() {
  const ids = [...selected];
  const coins = ids.reduce((sum, id) => {
    const c = find(id);
    return sum + (c ? c.count * sellValue(c) : 0);
  }, 0);
  $('mass-selected-info').textContent =
    `Выбрано: ${ids.length} из ${state.collection.length} карт, ${formatNumber(coins)} монет`;
  $('sell-selected-btn').disabled = ids.length === 0;
  $('upgrade-selected-btn').disabled = ids.length === 0;
}

export function renderPacks() {
  $('packs-grid').innerHTML = Object.entries(PACKS).map(([key, p]) => `
    <article class="pack card-box">
      <div class="pack-emoji" aria-hidden="true">${p.emoji}</div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <p class="price">💰 ${formatNumber(p.price)}</p>
      <button class="btn btn-primary" data-pack="${key}">Купить</button>
    </article>`).join('');
}

export function renderNft() {
  $('nft-grid').innerHTML = NFT_CARDS.map(n => {
    const owned = state.nftOwned.includes(n.id);
    return `
      <article class="card nft-card ${owned ? 'is-owned' : ''}">
        <div class="card-emoji" aria-hidden="true">${n.emoji}</div>
        <h3 class="card-name">${n.name}</h3>
        <p class="nft-price">💰 ${formatNumber(n.price)}</p>
        <button class="btn btn-primary" data-nft="${n.id}" ${owned ? 'disabled' : ''}>
          ${owned ? 'Куплено' : 'Купить'}
        </button>
      </article>`;
  }).join('');
}

export function revealCards(cards) {
  $('revealed-cards').innerHTML = cards.map(c => cardHTML(c, { mini: true })).join('');
  $('cards-reveal').hidden = false;
}

export function renderAll() {
  renderCoins();
  renderClicker();
  renderHome();
  renderPacks();
  renderCollection();
  renderNft();
}
