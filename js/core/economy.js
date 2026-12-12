import { SELL_RATE } from '../config/data.js';

// Доход одной карточки (с учётом копий: 2 копии дают двойной доход, как раньше)
export const income = c => c.moneyPerSecond * c.count * (c.count > 1 ? 2 : 1);
export const totalIncome = list => list.reduce((sum, c) => sum + income(c), 0);

export const sellValue = c => Math.floor(c.moneyPerSecond * SELL_RATE);
export const upgradeCost = c => Math.floor(5 * c.moneyPerSecond * c.level);

// Каждый 5-й уровень даёт меньший прирост
export function upgrade(c) {
  c.level += 1;
  c.moneyPerSecond = Math.floor(c.moneyPerSecond * (c.level % 5 === 0 ? 1.1 : 1.5));
}
