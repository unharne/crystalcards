import { prefersReducedMotion } from './dom.js';

const EXIT_MS = 380;

/** Проигрывает анимацию ухода у элементов и затем вызывает fn. */
export function animateOut(elements, fn) {
  if (!elements.length || prefersReducedMotion()) return fn();
  elements.forEach(el => el.classList.add('is-sold'));
  setTimeout(fn, EXIT_MS);
}
