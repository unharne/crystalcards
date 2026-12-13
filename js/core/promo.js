import { PROMO_CODES } from '../config/game.js';
import { state, save, wipe } from './state.js';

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

  if (r.coins) state.coins += r.coins;
  if (r.reset) state.coins = 0;
  if (r.nft && !state.nftOwned.includes(r.nft)) state.nftOwned.push(r.nft);
  if (oneTime) state.usedPromos.push(code.code);

  save();
  return { ok: true, message: code.message };
}
