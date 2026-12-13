import * as actions from '../../actions.js';
import { $ } from '../dom.js';
import { closeModal } from '../feedback.js';
import { finish } from '../refresh.js';
import { showCard } from '../card-modal.js';

export function bindModal() {
  $('modal').addEventListener('click', e => {
    if (e.target.id === 'modal' || e.target.closest('.modal-close')) return closeModal();

    const btn = e.target.closest('[data-action="upgrade"]');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    finish(actions.upgradeOne(id));
    showCard(id);                    // окно остаётся открытым и показывает новые значения
  });
}
