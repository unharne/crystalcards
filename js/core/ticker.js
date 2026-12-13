import { state } from './state.js';
import { totalIncome } from './economy.js';
import { MAX_COINS } from '../config/game.js';

const TICK_MS = 250;
const MAX_CATCHUP_SEC = 3600;     // сколько секунд дохода максимум начисляем за один «догон»

/**
 * Пассивный доход по реально прошедшему времени: в фоновой вкладке браузер
 * замедляет таймеры, и доход не должен из-за этого теряться.
 */
export function startIncome(onChange) {
  let last = performance.now();
  let carry = 0;

  setInterval(() => {
    const now = performance.now();
    carry += now - last;
    last = now;

    const whole = Math.floor(carry / 1000);
    if (!whole) return;
    carry -= whole * 1000;

    const gain = totalIncome(state.collection) * Math.min(whole, MAX_CATCHUP_SEC);
    if (gain > 0) {
      state.coins = Math.min(state.coins + gain, MAX_COINS);
      onChange();
    }
  }, TICK_MS);
}
