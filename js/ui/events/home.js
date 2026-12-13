import { wipe } from '../../core/state.js';
import { redeem } from '../../core/promo.js';
import * as actions from '../../actions.js';
import { $ } from '../dom.js';
import { renderCoins, renderClicker, renderNft } from '../render.js';
import { refreshAll } from '../refresh.js';

function bindClicker() {
  $('clicker-main-btn').addEventListener('click', () => {
    actions.click();
    renderClicker();
    renderCoins();
  });
}

function bindTools() {
  const toggle = $('tools-toggle-btn');
  const menu = $('main-tools-menu');

  const setOpen = open => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', e => {
    e.stopPropagation();
    setOpen(menu.hidden);
  });
  document.addEventListener('click', e => {
    if (!menu.hidden && !menu.contains(e.target)) setOpen(false);
  });

  $('reset-all-btn').addEventListener('click', () => {
    if (!confirm('Сбросить весь прогресс? Это действие необратимо.')) return;
    wipe();
    location.reload();
  });
}

function bindPromo() {
  const input = $('promo-input');
  const message = $('promo-message');

  $('promo-form').addEventListener('submit', e => {
    e.preventDefault();
    if (!input.value.trim()) return;

    const result = redeem(input.value);
    message.textContent = result.message;
    message.dataset.state = result.ok ? 'ok' : 'err';
    if (result.reload) return location.reload();

    if (result.ok) input.value = '';
    refreshAll();
    renderNft();
  });
}

export function bindHome() {
  bindClicker();
  bindTools();
  bindPromo();
}
