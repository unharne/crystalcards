export const LIMITS = { maxUniqueCards: 30 };
export const SELL_RATE = 0.7;
export const CLICK_REWARD = 5;
export const MAX_COINS = 1e306;        // потолок монет: дальше число переполнилось бы в Infinity

// Особая карта «Вселенная»: не входит в каталог, выпадает только из пака Вселенной и по промокоду.
// Её доход считается в core/universe.js (удваивается каждую минуту).
export const UNIVERSE_ID = 1_000_000;
export const UNIVERSE_CHANCE = 0.01;
export const UNIVERSE_CARD = {
  id: UNIVERSE_ID, name: 'Вселенная', type: 'cosmos', emoji: '🌌',
  rarity: 'universe', special: 'universe', moneyPerSecond: 1, level: 1, count: 1,
};
const percent = chance => `${Math.round(chance * 1000) / 10}%`;

// weight — отдельный шанс; суммируется по порядку. common — остаток.
// bonus — прибавка к доходу карты
export const RARITIES = [
  { name: 'exotic',    label: 'Exotic',    emoji: '🌠', weight: 0.001, bonus: 250 },
  { name: 'divine',    label: 'Divine',    emoji: '🌌', weight: 0.003, bonus: 120 },
  { name: 'ultra',     label: 'Ultra',     emoji: '💎', weight: 0.008, bonus: 60 },
  { name: 'mythic',    label: 'Mythic',    emoji: '🟨', weight: 0.028, bonus: 30 },
  { name: 'legendary', label: 'Legendary', emoji: '🟧', weight: 0.03,  bonus: 15 },
  { name: 'epic',      label: 'Epic',      emoji: '🟪', weight: 0.05,  bonus: 7 },
  { name: 'rare',      label: 'Rare',      emoji: '🟦', weight: 0.10,  bonus: 3 },
  { name: 'common',    label: 'Common',    emoji: '⚪', weight: 0,     bonus: 0 },
];

export const TYPE_BONUS = { finance: 2, tech: 3 };

export const PACKS = {
  basic:     { title: 'Базовый пак',        emoji: '📦', desc: '5 случайных карт',                       count: 5,  price: 100 },
  premium:   { title: 'Премиум пак',        emoji: '🎁', desc: '30 случайных карт',                      count: 30, price: 600 },
  crystal:   { title: 'Кристальный пак',    emoji: '🔷', desc: '1 ультра-редкая карта',                  count: 1,  guarantee: 'ultra',  price: 100_000 },
  divine:    { title: 'Божественный пак',   emoji: '👼', desc: '1 божественная карта',                   count: 1,  guarantee: 'divine', price: 250_000 },
  exotic:    { title: 'Экзотический пак',   emoji: '🌠', desc: '1 экзотическая карта',                   count: 1,  guarantee: 'exotic', price: 500_000 },
  galaxy:    { title: 'Галактический пак',  emoji: '🌌', desc: '30 экзотических карт',                   count: 30, guarantee: 'exotic', price: 15_000_000 },
  duplicate: { title: 'Дубликат-пак',       emoji: '♻️', desc: '1 карта — всегда дубликат из коллекции', count: 1,  duplicate: true, price: 100_000_000_000 },
  universe:  {
    title: 'Пак Вселенной', emoji: '🌌', desc: '1 карта: экзотическая или «Вселенная»',
    count: 1, guarantee: 'exotic', price: 100_000_000_000_000,
    jackpot: { chance: UNIVERSE_CHANCE },
    odds: [
      { label: 'Экзотическая карта', chance: percent(1 - UNIVERSE_CHANCE) },
      { label: 'Вселенная',          chance: percent(UNIVERSE_CHANCE), rare: true },
    ],
  },
};

export const PROMO_CODES = [
  { code: 'MESTOKLADA',  reward: { universe: true },    message: 'Вы получили карту «Вселенная»!' },
  { code: 'RICHSTART',   reward: { coins: 250_000 },           message: 'Вы получили 250 000 монет!' },
  { code: 'CRINE',       reward: { coins: 1_000_000_000_000 }, message: 'Вы получили 1T монет!' },
  { code: 'RESETME',     reward: { reset: true },              message: 'Ваш счёт обнулён!' },
  { code: 'RESETALL',    reward: { resetAll: true },           message: 'Весь прогресс сброшен!' },
  { code: 'ALTERNATIVA', reward: { nft: 15 },                  message: 'Вы получили NFT ALTERNATIVA!' },
];
