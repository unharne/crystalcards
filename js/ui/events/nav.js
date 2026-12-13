import { renderNft } from '../render.js';

export function bindNav() {
  const buttons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.section');

  document.querySelector('.nav').addEventListener('click', e => {
    const btn = e.target.closest('[data-section]');
    if (!btn) return;

    buttons.forEach(b => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      if (active) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    sections.forEach(s => s.classList.toggle('is-active', s.id === btn.dataset.section));

    if (btn.dataset.section === 'nft') renderNft();
  });
}
