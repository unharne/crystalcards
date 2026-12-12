// Нарисованные в коде SVG-коробки: без внешних файлов, чёткие на любом экране
const THEMES = {
  basic:     ['#6aa9ff', '#2f6fd6'],
  premium:   ['#c58bff', '#7a3fd1'],
  crystal:   ['#6fe3ff', '#1a8fd1'],
  divine:    ['#fff1a8', '#e0a82e'],
  exotic:    ['#ff7ab8', '#c2306f'],
  galaxy:    ['#7b6bff', '#1b1550'],
  duplicate: ['#5ee6b8', '#1a9a74'],
};

let uid = 0;

export function boxSVG(key) {
  const [a, b] = THEMES[key] ?? THEMES.basic;
  const id = `bx${++uid}`;           // уникальный id: градиент не ломается между копиями SVG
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
      <rect x="92" y="92" width="16" height="90" fill="#fff" opacity=".88"/>
      <path d="M100 124l9 11-9 11-9-11z" fill="#fff"/>
    </g>
    <g class="box-lid">
      <rect x="31" y="64" width="138" height="32" rx="9" fill="url(#${id})"/>
      <rect x="31" y="64" width="138" height="12" rx="6" fill="#fff" opacity=".18"/>
      <rect x="92" y="64" width="16" height="32" fill="#fff" opacity=".88"/>
      <path d="M100 64C80 34 52 52 82 64zM100 64c20-30 48-12 18 0z" fill="#fff"/>
    </g>
  </svg>`;
}
