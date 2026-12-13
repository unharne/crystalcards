import { state } from '../core/state.js';
import { income } from '../core/economy.js';
import { $, htmlToElement } from './dom.js';
import { cardHTML } from './card.js';
import { selected, pruneSelection } from './selection.js';
import { renderSelection } from './render.js';

const grid = $('collection-grid');
const EMPTY = '<p class="empty">Коллекция пуста. Откройте пак в разделе «Анпакинг».</p>';

// id карточки → { el, sig }. Карточки обновляются на месте, а не пересоздаются:
// так не мигает вся сетка и анимация появления играет только у новых карточек.
const nodes = new Map();

const signature = c => `${c.count}|${c.level}|${c.moneyPerSecond}|${selected.has(c.id)}`;
const build = c => htmlToElement(cardHTML(c, { selected: selected.has(c.id) }));

function createNode(card, index) {
  const el = build(card);
  el.classList.add('is-new');
  el.style.setProperty('--i', Math.min(index, 10));
  el.addEventListener('animationend', () => el.classList.remove('is-new'), { once: true });
  return { el, sig: signature(card) };
}

function patchNode(node, card) {
  const fresh = build(card);
  node.el.innerHTML = fresh.innerHTML;
  node.el.className = fresh.className;
  node.sig = signature(card);
}

export function renderCollection() {
  pruneSelection();

  const rarity = $('rarity-filter').value;
  const list = state.collection
    .filter(c => !rarity || c.rarity === rarity)
    .sort((a, b) => income(b) - income(a));

  const visible = new Set(list.map(c => c.id));
  for (const [id, node] of nodes) {
    if (!visible.has(id)) { node.el.remove(); nodes.delete(id); }
  }

  grid.querySelector('.empty')?.remove();
  if (!list.length) grid.insertAdjacentHTML('beforeend', EMPTY);

  list.forEach((card, i) => {
    let node = nodes.get(card.id);
    if (!node) {
      node = createNode(card, i);
      nodes.set(card.id, node);
    } else if (node.sig !== signature(card)) {
      patchNode(node, card);
    }
    // Двигаем элемент, только если он стоит не на своём месте
    if (grid.children[i] !== node.el) grid.insertBefore(node.el, grid.children[i] ?? null);
  });

  renderSelection();
}
