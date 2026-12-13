import { PROMO_CODES, LIMITS } from '../config/game.js';
import { state, save, wipe } from './state.js';
import { canAdd, addCards } from './collection.js';
import { makeUniverse } from './universe.js';

export function redeem(input) {
  const code = PROMO_CODES.find(p => p.code.toLowerCase() === input.trim().toLowerCase());
  if (!code) return { ok: false, message: 'Промокод не найден!' };

  const r = code.reward;
  if (r.resetAll) {
    wipe();
    return { ok: true, message: code.message, reload: true };
  }

  const oneTime = !r.reset;           // сбрасывающие промокоды можно вводить повторно
  if (oneTime && state.usedPromos.includes(code.code)) {
    return { ok: false, message: 'Промокод уже был использован.' };
  }

  // Карту выдаём только если есть место — иначе промокод остаётся неиспользованным
  const gift = r.universe ? makeUniverse() : null;
  if (gift && !canAdd([gift])) {
    return { ok: false, message: `Нет места: максимум ${LIMITS.maxUniqueCards} уникальных карточек.` };
  }

  if (r.coins) state.coins += r.coins;
  if (r.reset) state.coins = 0;
  if (r.nft && !state.nftOwned.includes(r.nft)) state.nftOwned.push(r.nft);
  if (gift) addCards([gift]);
  if (oneTime) state.usedPromos.push(code.code);

  save();
  return { ok: true, message: code.message };
}
