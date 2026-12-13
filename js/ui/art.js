// Нарисованные в коде SVG: без внешних файлов, чёткие на любом экране
const THEMES = {
  basic:     ['#6aa9ff', '#2f6fd6'],
  premium:   ['#c58bff', '#7a3fd1'],
  crystal:   ['#6fe3ff', '#1a8fd1'],
  divine:    ['#fff1a8', '#e0a82e'],
  exotic:    ['#ff7ab8', '#c2306f'],
  galaxy:    ['#7b6bff', '#1b1550'],
  duplicate: ['#5ee6b8', '#1a9a74'],
  universe:  ['#7c5cff', '#160c40', '#ffd98a'],     // третий цвет — лента
};

const BOX_STARS = [[56, 116, 1.6], [76, 152, 1.2], [128, 122, 1.8], [146, 164, 1.2], [60, 166, 1.4], [120, 104, 1.1], [104, 170, 1.2]];

let uid = 0;                          // уникальные id: градиенты не ломаются между копиями SVG

export function boxSVG(key) {
  const [a, b, ribbon = '#fff'] = THEMES[key] ?? THEMES.basic;
  const id = `bx${++uid}`;
  const stars = key === 'universe'
    ? `<g fill="#fff" opacity=".85">${BOX_STARS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`
    : '';
  return `
  <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="186" rx="64" ry="9" fill="#000" opacity=".3"/>
    <g class="box-body">
      <rect x="40" y="92" width="120" height="90" rx="9" fill="url(#${id})"/>
      <rect x="40" y="92" width="120" height="14" fill="#000" opacity=".15"/>
      ${stars}
      <rect x="92" y="92" width="16" height="90" fill="${ribbon}" opacity=".88"/>
      <path d="M100 124l9 11-9 11-9-11z" fill="${ribbon}"/>
    </g>
    <g class="box-lid">
      <rect x="31" y="64" width="138" height="32" rx="9" fill="url(#${id})"/>
      <rect x="31" y="64" width="138" height="12" rx="6" fill="#fff" opacity=".18"/>
      <rect x="92" y="64" width="16" height="32" fill="${ribbon}" opacity=".88"/>
      <path d="M100 64C80 34 52 52 82 64zM100 64c20-30 48-12 18 0z" fill="${ribbon}"/>
    </g>
  </svg>`;
}

const UNI_ARM = 'M50 50C56 42 68 40 76 46C84 52 84 64 76 72';
const UNI_STARS = [[22, 30, 1.1], [30, 72, .8], [18, 52, .7], [70, 18, .9], [80, 30, .7], [84, 60, 1.1],
  [66, 82, .8], [40, 86, 1], [56, 14, .7], [12, 66, .6], [88, 46, .7], [44, 20, .6]];
const UNI_STAR_COLORS = ['#ffd98a', '#8ad8ff', '#ffffff'];

/** Иллюстрация карты «Вселенная»: спиральная галактика с ярким ядром и звёздами. */
export function universeArt() {
  const id = `un${++uid}`;
  const arms = [0, 90, 180, 270].map(deg => `<path d="${UNI_ARM}" transform="rotate(${deg} 50 50)"/>`).join('');
  const stars = UNI_STARS
    .map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${UNI_STAR_COLORS[i % 3]}"/>`)
    .join('');
  return `
  <svg class="uni-art" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="${id}-bg">
        <stop offset="0" stop-color="#34206f"/><stop offset=".65" stop-color="#0e0a26"/><stop offset="1" stop-color="#05040f"/>
      </radialGradient>
      <radialGradient id="${id}-core">
        <stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#ffe9b0"/>
        <stop offset=".55" stop-color="#b388ff" stop-opacity=".75"/><stop offset="1" stop-color="#7c5cff" stop-opacity="0"/>
      </radialGradient>
      <filter id="${id}-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
      <clipPath id="${id}-clip"><circle cx="50" cy="50" r="46"/></clipPath>
    </defs>
    <circle cx="50" cy="50" r="46" fill="url(#${id}-bg)"/>
    <g clip-path="url(#${id}-clip)">
      <g class="uni-spin">
        <g fill="none" stroke-linecap="round" stroke="#9d7bff" stroke-width="7" opacity=".55" filter="url(#${id}-blur)">${arms}</g>
        <g fill="none" stroke-linecap="round" stroke="#d7c4ff" stroke-width="1.6" opacity=".9">${arms}</g>
        <g fill="none" stroke-linecap="round" stroke="#ff8fc0" stroke-width="1" opacity=".6" transform="rotate(45 50 50)">${arms}</g>
      </g>
      ${stars}
      <circle cx="50" cy="50" r="20" fill="url(#${id}-core)"/>
      <circle cx="50" cy="50" r="3" fill="#fff"/>
    </g>
    <circle cx="50" cy="50" r="46" fill="none" stroke="#b388ff" stroke-opacity=".55" stroke-width="1"/>
  </svg>`;
}
