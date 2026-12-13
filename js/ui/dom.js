// Мелкие помощники для работы с DOM

export const $ = id => document.getElementById(id);

export const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ESCAPES[ch]);

/** Превращает строку разметки в готовый элемент. */
export function htmlToElement(markup) {
  const tpl = document.createElement('template');
  tpl.innerHTML = markup.trim();
  return tpl.content.firstElementChild;
}

export const COIN = '<i class="coin" aria-hidden="true"></i>';
