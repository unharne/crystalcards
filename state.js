const KEY = 'cardCollectorGame';          // тот же ключ — старые сохранения работают
const LEGACY_PROMO_KEY = 'usedPromoCodes';

const defaults = () => ({
  coins: 0,
  collection: [],
  clickerClicks: 0,
  clickerEarned: 0,
  nftOwned: [],
  usedPromos: [],
});

function load() {
  let data = {};
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* битое сохранение — начинаем заново */ }
  const s = { ...defaults(), ...data };
  delete s.lite;                    // поле удалённого переключателя из старых сохранений

  // миграция старого отдельного ключа промокодов
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_PROMO_KEY));
    if (Array.isArray(legacy)) {
      s.usedPromos = [...new Set([...s.usedPromos, ...legacy])];
      localStorage.removeItem(LEGACY_PROMO_KEY);
    }
  } catch { /* ignore */ }

  return s;
}

export const state = load();

let wiped = false;

export function save() {
  if (wiped) return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

// Сброс: запрещаем последующие сохранения, чтобы не записать прогресс обратно перед перезагрузкой
export function wipe() {
  wiped = true;
  localStorage.removeItem(KEY);
  localStorage.removeItem(LEGACY_PROMO_KEY);
}
