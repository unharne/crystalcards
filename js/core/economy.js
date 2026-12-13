import { SELL_RATE } from '../config/game.js';

// Доход одной карточки: две и более копии дают двойной бонус (как в исходной игре)
export const income = c => c.moneyPerSecond * c.count * (c.count > 1 ? 2 : 1);
export const totalIncome = list => list.reduce((sum, c) => sum + income(c), 0);

export const sellValue = c => Math.floor(c.moneyPerSecond * SELL_RATE);
export const upgradeCost = c => Math.floor(5 * c.moneyPerSecond * c.level);

// Каждый 5-й уровень даёт меньший прирост; но улучшение всегда даёт минимум +1,
// иначе у слабых карт доход переставал расти, а цена улучшения — нет.
export function upgrade(c) {
  c.level += 1;
  const grown = Math.floor(c.moneyPerSecond * (c.level % 5 === 0 ? 1.1 : 1.5));
  c.moneyPerSecond = Math.max(c.moneyPerSecond + 1, grown);
}
