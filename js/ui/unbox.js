import { RARITIES } from '../config/game.js';
import { $, wait } from './dom.js';
import { boxSVG } from './art.js';
import { cardHTML } from './card.js';

const root = $('unbox');
const box = $('unbox-box');
const list = $('unbox-cards');
const closeBtn = $('unbox-close');

const rank = { universe: -1, ...Object.fromEntries(RARITIES.map((r, i) => [r.name, i])) };   // меньше = реже
let run = 0;                                                            // номер текущей анимации

export const isUnboxOpen = () => !root.hidden;

export function closeUnbox() {
  run++;                          // отменяет незавершённую анимацию
  root.hidden = true;
  list.className = 'unbox-cards';
  list.innerHTML = '';
  document.body.classList.remove('no-scroll');
}

closeBtn.addEventListener('click', closeUnbox);

const bestRarity = cards =>
  cards.reduce((best, c) => (rank[c.rarity] < rank[best] ? c.rarity : best), 'common');

/** Коробка падает → трясётся → открывается → карты вылетают в сетку. */
export async function playUnbox(key, cards) {
  const mine = ++run;
  const alive = () => mine === run;

  root.dataset.best = bestRarity(cards);
  root.hidden = false;
  root.scrollTop = 0;
  document.body.classList.add('no-scroll');
  list.className = 'unbox-cards';
  list.innerHTML = '';
  closeBtn.hidden = true;
  box.innerHTML = boxSVG(key);

  box.className = 'unbox-box is-entering';
  await wait(600);  if (!alive()) return;
  box.className = 'unbox-box is-shaking';
  await wait(root.dataset.best === 'universe' ? 1400 : 850);  if (!alive()) return;
  box.className = 'unbox-box is-open';
  await wait(250);  if (!alive()) return;

  // Сначала раскладываем карты (пока прозрачные), считаем, откуда им лететь, и только потом запускаем анимацию
  list.innerHTML = cards.map(c => cardHTML(c, { mini: true })).join('');
  const b = box.getBoundingClientRect();
  const originX = b.left + b.width / 2;
  const originY = b.top + b.height / 2;
  const step = Math.min(90, 1800 / cards.length);

  [...list.children].forEach((el, i) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--dx', `${originX - (r.left + r.width / 2)}px`);
    el.style.setProperty('--dy', `${originY - (r.top + r.height / 2)}px`);
    el.style.setProperty('--delay', `${i * step}ms`);
  });
  list.classList.add('is-flying');
  closeBtn.hidden = false;

  await wait(cards.length * step + 900);
  if (alive()) box.classList.add('is-done');
}
