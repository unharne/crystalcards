const KEY = 'cardCollectorGame';            // тот же ключ — старые сохранения работают
const LEGACY_PROMO_KEY = 'usedPromoCodes';
const SAVE_DELAY_MS = 400;

const toInt = (value, fallback, min = 0) => {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) ? Math.max(min, n) : fallback;
};

// Старые сохранения могли не содержать count/level — приводим карту к актуальному виду
function normalizeCard(c) {
  if (!c || typeof c !== 'object' || !Number.isFinite(Number(c.id))) return null;
  const card = {
    ...c,
    id: Number(c.id),
    count: toInt(c.count, 1, 1),
    level: toInt(c.level, 1, 1),
    moneyPerSecond: toInt(c.moneyPerSecond, 1, 1),
  };
  if (card.special === 'universe') {
    card.obtainedAt = Number.isFinite(Number(c.obtainedAt)) ? Number(c.obtainedAt) : Date.now();
  }
  return card;
}

function load() {
  let data = {};
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* битое сохранение — начинаем заново */ }

  const state = {
    coins: Math.max(0, Number(data.coins) || 0),
    collection: (Array.isArray(data.collection) ? data.collection : []).map(normalizeCard).filter(Boolean),
    clickerClicks: toInt(data.clickerClicks, 0),
    clickerEarned: Number(data.clickerEarned) || 0,
    nftOwned: Array.isArray(data.nftOwned) ? data.nftOwned.map(Number) : [],
    usedPromos: Array.isArray(data.usedPromos) ? data.usedPromos : [],
  };

  // Миграция старого отдельного ключа промокодов
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_PROMO_KEY));
    if (Array.isArray(legacy)) {
      state.usedPromos = [...new Set([...state.usedPromos, ...legacy])];
      localStorage.removeItem(LEGACY_PROMO_KEY);
    }
  } catch { /* ignore */ }

  return state;
}

export const state = load();

let wiped = false;
let timer = null;

/** Записывает состояние сразу. Тихо игнорирует ошибки хранилища (приватный режим, переполнение). */
export function flushSave() {
  clearTimeout(timer);
  timer = null;
  if (wiped) return;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
}

/** Откладывает запись: частые клики не пишут в localStorage каждый раз. */
export function save() {
  if (wiped || timer) return;
  timer = setTimeout(flushSave, SAVE_DELAY_MS);
}

/** Полный сброс. Запрещает дальнейшие сохранения, чтобы прогресс не записался обратно перед перезагрузкой. */
export function wipe() {
  wiped = true;
  clearTimeout(timer);
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(LEGACY_PROMO_KEY);
  } catch { /* ignore */ }
}
