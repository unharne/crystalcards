// Простые отрисовщики небольших частей интерфейса
import { state } from '../core/state.js';
import { formatNumber } from '../core/format.js';
import { totalIncome, sellValue } from '../core/economy.js';
import { find } from '../core/collection.js';
import { PACKS } from '../config/game.js';
import { NFT_CARDS } from '../config/nft.js';
import { $, COIN, escapeHTML } from './dom.js';
import { boxSVG } from './art.js';
import { selected } from './selection.js';

export function renderCoins() {
  $('coins').textContent = formatNumber(state.coins);
}

export function renderClicker() {
  $('clicker-count').textContent = `Кликов: ${formatNumber(state.clickerClicks)}`;
  $('clicker-earned').textContent = `Заработано: ${formatNumber(state.clickerEarned)}`;
}

export function renderHome() {
  $('collection-count').textContent = formatNumber(state.collection.length);
  $('total-mps').textContent = formatNumber(totalIncome(state.collection));
}

export function renderSelection() {
  let coins = 0;
  for (const id of selected) {
    const c = find(id);
    if (c) coins += c.count * sellValue(c);
  }
  const total = state.collection.length;
  $('mass-selected-info').textContent = selected.size
    ? `Выбрано ${selected.size} из ${total} · продажа за ${formatNumber(coins)}`
    : `Карточек в коллекции: ${total}`;

  const none = selected.size === 0;
  $('sell-selected-btn').disabled = none;
  $('upgrade-selected-btn').disabled = none;
  $('mass-sell-all').disabled = total === 0;
}

export function renderPacks() {
  $('packs-grid').innerHTML = Object.entries(PACKS).map(([key, p]) => `
    <article class="pack card-box">
      <div class="pack-box">${boxSVG(key)}</div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <p class="price">${COIN}${formatNumber(p.price)}</p>
      <button class="btn btn-primary" data-pack="${key}">Купить</button>
    </article>`).join('');
}

export function renderNft() {
  $('nft-grid').innerHTML = NFT_CARDS.map(n => {
    const owned = state.nftOwned.includes(n.id);
    return `
      <article class="card nft-card${owned ? ' is-owned' : ''}">
        <div class="card-emoji" aria-hidden="true">${n.emoji}</div>
        <h3 class="card-name">${escapeHTML(n.name)}</h3>
        <p class="nft-price">${COIN}${formatNumber(n.price)}</p>
        <button class="btn btn-primary" data-nft="${n.id}" ${owned ? 'disabled' : ''}>${owned ? 'Куплено' : 'Купить'}</button>
      </article>`;
  }).join('');
}
