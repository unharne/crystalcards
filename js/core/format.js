const UNITS = [
  [1e33, 'Dc'], [1e30, 'No'], [1e27, 'Oc'], [1e24, 'Sp'], [1e21, 'Sx'],
  [1e18, 'Qi'], [1e15, 'Q'], [1e12, 'T'], [1e9, 'B'], [1e6, 'M'],
];
const ru = new Intl.NumberFormat('ru-RU');

export function formatNumber(value) {
  const n = Number(value) || 0;
  if (n === Infinity) return '∞';
  if (n < 1e6) return ru.format(n);
  if (n >= 1e36) return n.toExponential(2).replace('e+', 'e');   // «Вселенная» уходит за суффиксы
  for (const [v, symbol] of UNITS) {
    if (n >= v) return (Math.floor((n / v) * 100) / 100).toFixed(2).replace(/\.00$/, '') + symbol;
  }
  return ru.format(n);
}
