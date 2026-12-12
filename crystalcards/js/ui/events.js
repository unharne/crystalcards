import { state, save, wipe } from '../core/state.js';
import { find } from '../core/collection.js';
import { income, upgradeCost } from '../core/economy.js';
import { formatNumber } from '../core/format.js';
import { redeem } from '../core/promo.js';
import * as actions from '../actions.js';
import { selected, renderCoins, renderClicker, renderHome, renderCollection, renderNft, revealCards, renderSelection } from './render.js';
import { toast, openModal, closeModal, isModalOpen } from './feedback.js';

const $ = id => document.getElementById(id);
const grid = $('collection-grid');
const reduceMotion = () =>
  document.documentElement.classList.contains('lite') ||
  matchMedia('(prefers-reduced-motion: reduce)').matches;

export function setLite(on, persist = true) {
  document.documentElement.classList.toggle('lite', on);
  const btn = $('lite-toggle');
  btn.setAttribute('aria-pressed', String(on));
  btn.textContent = on ? '🌙' : '⚡';
  if (persist) { state.lite = on; save(); }
}

function refreshAll() {
  renderCoins();
  renderClicker();
  renderHome();
  renderCollection();
  renderNft();
}

function finish(message) {
  if (message) toast(message);
  refreshAll();
}

// Проигрываем анимацию ухода карточек, затем выполняем действие
function animateOut(elements, fn) {
  if (!elements.length || reduceMotion()) return fn();
  elements.forEach(el => el.classList.add('is-sold'));
  setTimeout(fn, 550);
}

const cardEl = id => grid.querySelector(`.card[data-id="${id}"]`);

function cardAction(type, id) {
  const run = () => finish(type === 'sell' ? actions.sellOne(id) : actions.upgradeOne(id));
  if (type === 'sell' && cardEl(id)) animateOut([cardEl(id)], run);
  else run();
}

function openCardModal(id) {
  const c = find(id);
  if (!c) return;
  openModal(`
    <div class="modal-emoji" aria-hidden="true">${c.emoji}</div>
    <h2>${c.name}</h2>
    <div class="modal-stats">
      <div>💰 Доход: ${formatNumber(income(c))}</div>
      <div>🏆 Уровень: ${formatNumber(c.level)}</div>
      <div>⭐ Редкость: ${c.rarity}</div>
      <div>📈 Прокачка: ${formatNumber(upgradeCost(c))}</div>
    </div>
    <button class="btn btn-upgrade" data-action="upgrade" data-id="${c.id}">Улучшить</button>`);
}

export function bindEvents() {
  // Навигация
  document.querySelector('.nav').addEventListener('click', e => {
    const btn = e.target.closest('[data-section]');
    if (!btn) return;
    document.querySelectorAll('.nav-btn[data-section]').forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
    });
    document.querySelectorAll('.section').forEach(s => s.classList.toggle('is-active', s.id === btn.dataset.section));
    if (btn.dataset.section === 'nft') renderNft();
  });

  $('lite-toggle').addEventListener('click', () => setLite(!document.documentElement.classList.contains('lite')));

  // Кликер
  $('clicker-main-btn').addEventListener('click', () => {
    actions.click();
    renderClicker();
    renderCoins();
  });

  // Коллекция: делегирование событий
  $('rarity-filter').addEventListener('change', renderCollection);

  grid.addEventListener('change', e => {
    const cb = e.target;
    if (!cb.matches('.card-check input')) return;
    const id = Number(cb.dataset.id);
    cb.checked ? selected.add(id) : selected.delete(id);
    cb.closest('.card').classList.toggle('is-selected', cb.checked);
    renderSelection();
  });

  grid.addEventListener('click', e => {
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      cardAction(actionBtn.dataset.action, Number(actionBtn.dataset.id));
      return;
    }
    const card = e.target.closest('.card');
    if (!card || e.target.closest('.card-check')) return;
    openCardModal(Number(card.dataset.id));
  });

  // Массовые действия
  $('mass-sell-all').addEventListener('click', () =>
    animateOut([...grid.querySelectorAll('.card')], () => { selected.clear(); finish(actions.sellAll()); }));

  $('sell-selected-btn').addEventListener('click', () => {
    const ids = [...selected];
    animateOut(ids.map(cardEl).filter(Boolean), () => {
      selected.clear();
      finish(actions.sellMany(ids));
    });
  });

  $('upgrade-selected-btn').addEventListener('click', () => {
    finish(actions.upgradeMany([...selected]));
  });

  $('mass-select-all').addEventListener('click', () => {
    grid.querySelectorAll('.card').forEach(el => selected.add(Number(el.dataset.id)));
    renderCollection();
  });

  $('mass-deselect-all').addEventListener('click', () => {
    selected.clear();
    renderCollection();
  });

  // Паки
  $('packs-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-pack]');
    if (!btn) return;
    const result = actions.buyPack(btn.dataset.pack);
    if (!result.ok) return toast(result.message);
    revealCards(result.cards);
    refreshAll();
  });

  $('close-reveal').addEventListener('click', () => { $('cards-reveal').hidden = true; });

  // NFT
  $('nft-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-nft]');
    if (!btn) return;
    const result = actions.buyNft(Number(btn.dataset.nft));
    if (!result.ok) { if (result.message) toast(result.message); return; }
    renderNft();
    renderCoins();
  });

  // Инструменты
  const toolsBtn = $('tools-toggle-btn');
  const menu = $('main-tools-menu');
  toolsBtn.addEventListener('click', e => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    toolsBtn.setAttribute('aria-expanded', String(!menu.hidden));
  });
  document.addEventListener('click', e => {
    if (!menu.hidden && !menu.contains(e.target)) {
      menu.hidden = true;
      toolsBtn.setAttribute('aria-expanded', 'false');
    }
  });

  $('reset-all-btn').addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите сбросить весь прогресс? Это действие необратимо!')) {
      wipe();
      location.reload();
    }
  });

  const promoForm = $('promo-form');
  const promoInput = $('promo-input');
  const promoMsg = $('promo-message');
  promoForm.addEventListener('submit', e => {
    e.preventDefault();
    const r = redeem(promoInput.value);
    promoMsg.textContent = r.message;
    promoMsg.dataset.state = r.ok ? 'ok' : 'err';
    if (r.reload) return location.reload();
    if (r.ok) promoInput.value = '';
    refreshAll();
  });

  // Модалка
  $('modal').addEventListener('click', e => {
    if (e.target.id === 'modal' || e.target.closest('.modal-close')) return closeModal();
    const btn = e.target.closest('[data-action]');
    if (btn) {
      cardAction(btn.dataset.action, Number(btn.dataset.id));
      closeModal();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isModalOpen()) closeModal();
  });
}
