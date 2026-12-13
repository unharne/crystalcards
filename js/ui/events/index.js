import { isModalOpen, closeModal } from '../feedback.js';
import { isUnboxOpen, closeUnbox } from '../unbox.js';
import { bindNav } from './nav.js';
import { bindHome } from './home.js';
import { bindCollection } from './collection.js';
import { bindPacks } from './packs.js';
import { bindNft } from './nft.js';
import { bindModal } from './modal.js';

export function bindEvents() {
  bindNav();
  bindHome();
  bindCollection();
  bindPacks();
  bindNft();
  bindModal();

  // Esc закрывает верхнее окно
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (isUnboxOpen()) closeUnbox();
    else if (isModalOpen()) closeModal();
  });
}
