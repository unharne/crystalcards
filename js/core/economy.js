import { SELL_RATE } from '../config/game.js';
import { isUniverse, universeRate } from './universe.js';

/** Доход одной копии в секунду (у «Вселенной» растёт со временем). */
export const rate = c => (isUniverse(c) ? universeRate(c) : c.moneyPerSecond);

// Две и более копии дают двойной бонус (как в исходной игре)
export const income = c => rate(c) * c.count * (c.count > 1 ? 2 : 1);
export const totalIncome = list => list.reduce((sum, c) => sum + income(c), 0);

/** Особые карты нельзя ни продавать, ни улучшать. */
export const isLocked = isUniverse;

export const sellValue = c => (isLocked(c) ? 0 : Math.floor(c.moneyPerSecond * SELL_RATE));
export const upgradeCost = c => Math.floor(5 * c.moneyPerSecond * c.level);

// Каждый 5-й уровень даёт меньший прирост; но улучшение всегда даёт минимум +1,
// иначе у слабых карт доход переставал расти, а цена улучшения — нет.
export function upgrade(c) {
  c.level += 1;
  const grown = Math.floor(c.moneyPerSecond * (c.level % 5 === 0 ? 1.1 : 1.5));
  c.moneyPerSecond = Math.max(c.moneyPerSecond + 1, grown);
}
