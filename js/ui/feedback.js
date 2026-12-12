const toastEl = document.getElementById('toast');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');

let timer;
export function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

export function openModal(html) {
  modalBody.innerHTML = html;
  modal.hidden = false;
}

export function closeModal() {
  modal.hidden = true;
}

export const isModalOpen = () => !modal.hidden;
