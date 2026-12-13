import { state } from './state.js';
import { UNIVERSE_CARD } from '../config/game.js';

// «Вселенная»: доход в секунду удваивается каждую минуту владения.
// Считается по времени получения (obtainedAt), поэтому не зависит от открытой вкладки.
export const DOUBLING_MS = 60_000;
export const MAX_DOUBLINGS = 1000;      // 2^1000 ≈ 1e301 — дальше число переполнилось бы в Infinity

export const isUniverse = c => c?.special === 'universe';
export const findUniverse = () => state.collection.find(isUniverse);
export const makeUniverse = () => ({ ...UNIVERSE_CARD, obtainedAt: Date.now() });

export function doublings(card, now = Date.now()) {
  const n = Math.floor((now - card.obtainedAt) / DOUBLING_MS);
  return Number.isFinite(n) ? Math.min(MAX_DOUBLINGS, Math.max(0, n)) : 0;
}

/** Доход в секунду: 1, 2, 4, 8 … */
export const universeRate = (card, now) => 2 ** doublings(card, now);

/** Номер текущего удвоения (или -1, если карты нет) — чтобы интерфейс знал, когда обновляться. */
export function universeStep() {
  const u = findUniverse();
  return u ? doublings(u) : -1;
}
