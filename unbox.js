import { cardHTML } from './render.js';
import { boxSVG } from './art.js';
import { RARITIES } from '../config/data.js';

const $ = id => document.getElementById(id);
const root = $('unbox');
const box = $('unbox-box');
const list = $('unbox-cards');
const closeBtn = $('unbox-close');

const wait = ms => new Promise(r => setTimeout(r, ms));
const rank = Object.fromEntries(RARITIES.map((r, i) => [r.name, i]));   // меньше = реже
let token = 0;                                                          // отменяет устаревшую анимацию

export const isUnboxOpen = () => !root.hidden;

export function closeUnbox() {
  token++;
  root.hidden = true;
  list.className = 'unbox-cards';
  list.innerHTML = '';
  document.body.classList.remove('no-scroll');
}

closeBtn.addEventListener('click', closeUnbox);

export async function playUnbox(key, cards) {
  const run = ++token;
  const alive = () => run === token;

  root.dataset.best = cards.reduce((best, c) => (rank[c.rarity] < rank[best] ? c.rarity : best), 'common');
  root.hidden = false;
  root.scrollTop = 0;
  document.body.classList.add('no-scroll');
  list.className = 'unbox-cards';
  list.innerHTML = '';
  closeBtn.hidden = true;
  box.innerHTML = boxSVG(key);

  box.className = 'unbox-box is-entering';
  await wait(650);   if (!alive()) return;
  box.className = 'unbox-box is-shaking';
  await wait(900);   if (!alive()) return;
  box.className = 'unbox-box is-open';
  await wait(250);   if (!alive()) return;

  // Сначала раскладываем карты (прозрачные), меряем, откуда им лететь, и только потом запускаем анимацию
  list.innerHTML = cards.map(c => cardHTML(c, { mini: true })).join('');
  const b = box.getBoundingClientRect();
  const bx = b.left + b.width / 2;
  const by = b.top + b.height / 2;
  const step = Math.min(90, 1800 / cards.length);

  [...list.children].forEach((el, i) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--dx', `${bx - (r.left + r.width / 2)}px`);
    el.style.setProperty('--dy', `${by - (r.top + r.height / 2)}px`);
    el.style.setProperty('--delay', `${i * step}ms`);
  });
  list.classList.add('is-flying');
  closeBtn.hidden = false;

  await wait(cards.length * step + 900);
  if (alive()) box.classList.add('is-done');
}
