import { state } from './state.js';
import { LIMITS } from '../config/data.js';

export const find = id => state.collection.find(c => c.id === id);

function countNewUnique(cards) {
  const ids = new Set(state.collection.map(c => c.id));
  let n = 0;
  for (const c of cards) if (!ids.has(c.id)) { ids.add(c.id); n++; }
  return n;
}

export const canAdd = cards =>
  state.collection.length + countNewUnique(cards) <= LIMITS.maxUniqueCards;

export function addCards(cards) {
  for (const c of cards) {
    const existing = find(c.id);
    if (existing) existing.count += 1;
    else state.collection.push({ ...c, count: 1 });
  }
}

// Удаляет одну копию или все копии карты
export function removeCopies(id, all = false) {
  const c = find(id);
  if (!c) return;
  if (all || c.count <= 1) state.collection = state.collection.filter(x => x.id !== id);
  else c.count -= 1;
}
