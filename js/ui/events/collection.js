import { find } from '../../core/collection.js';
import * as actions from '../../actions.js';
import { $ } from '../dom.js';
import { selected } from '../selection.js';
import { animateOut } from '../motion.js';
import { renderSelection } from '../render.js';
import { renderCollection } from '../collection-view.js';
import { finish } from '../refresh.js';
import { showCard } from '../card-modal.js';

const grid = $('collection-grid');
const cardEl = id => grid.querySelector(`.card[data-id="${id}"]`);
const visibleIds = () => [...grid.querySelectorAll('.card:not([data-special])')].map(el => Number(el.dataset.id));

// Карточку с несколькими копиями не «уносим» анимацией — продаётся только одна копия
function sell(id) {
  const card = find(id);
  const el = cardEl(id);
  const run = () => finish(actions.sellOne(id));
  if (card && card.count <= 1 && el) animateOut([el], run);
  else run();
}

function onGridClick(e) {
  const btn = e.target.closest('[data-action]');
  if (btn) {
    const id = Number(btn.dataset.id);
    if (btn.dataset.action === 'sell') sell(id);
    else finish(actions.upgradeOne(id));
    return;
  }
  const card = e.target.closest('.card');
  if (card && !e.target.closest('.card-check')) showCard(Number(card.dataset.id));
}

function onGridChange(e) {
  const box = e.target;
  if (!box.matches('.card-check input')) return;
  const id = Number(box.dataset.id);
  if (box.checked) selected.add(id);
  else selected.delete(id);
  box.closest('.card').classList.toggle('is-selected', box.checked);
  renderSelection();
}

export function bindCollection() {
  $('rarity-filter').addEventListener('change', renderCollection);
  grid.addEventListener('click', onGridClick);
  grid.addEventListener('change', onGridChange);

  $('mass-select-all').addEventListener('click', () => {
    visibleIds().forEach(id => selected.add(id));
    renderCollection();
  });

  $('mass-deselect-all').addEventListener('click', () => {
    selected.clear();
    renderCollection();
  });

  $('upgrade-selected-btn').addEventListener('click', () => {
    finish(actions.upgradeMany([...selected]));
  });

  $('sell-selected-btn').addEventListener('click', () => {
    const ids = [...selected];
    animateOut(ids.map(cardEl).filter(Boolean), () => {
      selected.clear();
      finish(actions.sellMany(ids));
    });
  });

  $('mass-sell-all').addEventListener('click', () => {
    if (!confirm('Продать все карточки?')) return;
    animateOut([...grid.querySelectorAll('.card:not([data-special])')], () => {
      selected.clear();
      finish(actions.sellAll());
    });
  });
}
