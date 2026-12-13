import { $ } from './dom.js';

const toastEl = $('toast');
const modal = $('modal');
const modalBody = $('modal-body');

let toastTimer;
export function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

let lastFocus = null;

export function openModal(markup) {
  if (modal.hidden) lastFocus = document.activeElement;
  modalBody.innerHTML = markup;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
}

export function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  lastFocus?.focus?.({ preventScroll: true });
  lastFocus = null;
}

export const isModalOpen = () => !modal.hidden;
