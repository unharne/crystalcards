import { RARITIES, PACKS, TYPE_BONUS } from '../config/game.js';
import { CARD_TYPES } from '../config/cards.js';
import { makeUniverse } from './universe.js';

// Детерминированный PRNG: каталог одинаков при каждой загрузке
function mulberry32(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hashString = s => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (((h << 5) - h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
};

const BONUS = Object.fromEntries(RARITIES.map(r => [r.name, r.bonus]));

function buildCatalog() {
  const rnd = mulberry32(20251225);
  const cards = [];
  let id = 1;
  for (const type of CARD_TYPES) {
    for (const name of type.names) {
      for (const r of RARITIES) {
        const base = 1 + Math.floor(rnd() * 5);
        const uniq = 0.85 + (hashString(name + r.name + type.type) % 31) / 100;
        const diversity = 1 + Math.sin(id * 1.7 + BONUS[r.name]) * 0.35 + ((id % 7) - 3) * 0.04;
        const mps = Math.max(1, Math.floor((base + BONUS[r.name] + (TYPE_BONUS[type.type] || 0)) * uniq * diversity));
        cards.push({
          id: id++, name, type: type.type, emoji: type.emoji,
          rarity: r.name, moneyPerSecond: mps, level: 1, count: 1,
        });
      }
    }
  }
  return cards;
}

export const CATALOG = buildCatalog();

const byRarity = Object.fromEntries(
  RARITIES.map(r => [r.name, CATALOG.filter(c => c.rarity === r.name)]),
);

const pick = arr => arr[Math.floor(Math.random() * arr.length)];

// Бросок редкости: накопительные пороги; всё, что выше — common
export function rollRarity(roll = Math.random()) {
  let acc = 0;
  for (const r of RARITIES) {
    acc += r.weight;
    if (roll < acc) return r.name;
  }
  return 'common';
}

export function generatePack(key, owned = []) {
  const pack = PACKS[key];
  if (pack.duplicate) {
    // Особые карты («Вселенная») не дублируются: иначе дешёвый пак обходил бы дорогой
    const pool = owned.filter(c => !c.special);
    const src = pool.length ? pick(pool) : pick(CATALOG);
    return [{ ...src, count: 1 }];
  }
  return Array.from({ length: pack.count }, () => {
    if (pack.jackpot && Math.random() < pack.jackpot.chance) return makeUniverse();
    const rarity = pack.guarantee ?? rollRarity();
    return { ...pick(byRarity[rarity]), count: 1 };
  });
}
