import { state, save } from './core/state.js';
import { find, canAdd, addCards, removeCopies } from './core/collection.js';
import { generatePack } from './core/generator.js';
import { sellValue, upgradeCost, upgrade, isLocked } from './core/economy.js';
import { formatNumber } from './core/format.js';
import { PACKS, CLICK_REWARD, LIMITS } from './config/game.js';
import { NFT_CARDS } from './config/nft.js';

export function click() {
  state.clickerClicks += 1;
  state.clickerEarned += CLICK_REWARD;
  state.coins += CLICK_REWARD;
  save();
}

// Возвращает текст сообщения или null
export function sellOne(id) {
  const c = find(id);
  if (!c) return null;
  if (isLocked(c)) return 'Эту карту нельзя продать';
  const value = sellValue(c);
  state.coins += value;
  removeCopies(id, false);
  save();
  return `Продано за ${formatNumber(value)} монет`;
}

export function sellMany(ids) {
  let total = 0;
  let sold = 0;
  for (const id of ids) {
    const c = find(id);
    if (!c || isLocked(c)) continue;
    total += c.count * sellValue(c);
    sold++;
    removeCopies(id, true);
  }
  if (!total) return null;
  state.coins += total;
  save();
  return `Продано ${sold} карт, получено ${formatNumber(total)} монет!`;
}

export const sellAll = () => sellMany(state.collection.map(c => c.id));

export function upgradeOne(id) {
  const c = find(id);
  if (!c) return null;
  if (isLocked(c)) return 'Эту карту нельзя улучшать';
  const cost = upgradeCost(c);
  if (state.coins < cost) return 'Недостаточно монет для прокачки!';
  state.coins -= cost;
  upgrade(c);
  save();
  return `Прокачано! Новый уровень: ${c.level}`;
}

export function upgradeMany(ids) {
  const list = ids.map(find).filter(c => c && !isLocked(c)).sort((a, b) => upgradeCost(a) - upgradeCost(b));
  let cards = 0;
  let levels = 0;
  for (const c of list) {
    const cost = upgradeCost(c);
    if (state.coins >= cost) {
      state.coins -= cost;
      upgrade(c);
      cards++;
      levels++;
    }
  }
  if (!cards) return 'Недостаточно монет для прокачки!';
  save();
  return `Прокачано: ${cards} карт, всего уровней: ${levels}`;
}

export function buyPack(key) {
  const pack = PACKS[key];
  const cards = generatePack(key, state.collection);   // генерируем один раз
  if (!canAdd(cards)) {
    return { ok: false, message: `Лимит: максимум ${LIMITS.maxUniqueCards} уникальных карточек в инвентаре!` };
  }
  if (state.coins < pack.price) return { ok: false, message: 'Недостаточно монет!' };
  state.coins -= pack.price;
  addCards(cards);
  save();
  return { ok: true, cards };
}

export function buyNft(id) {
  const nft = NFT_CARDS.find(n => n.id === id);
  if (!nft || state.nftOwned.includes(id)) return { ok: false };
  if (state.coins < nft.price) return { ok: false, message: 'Недостаточно монет!' };
  state.coins -= nft.price;
  state.nftOwned.push(id);
  save();
  return { ok: true };
}
