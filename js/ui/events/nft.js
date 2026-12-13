import * as actions from '../../actions.js';
import { $ } from '../dom.js';
import { toast } from '../feedback.js';
import { renderCoins, renderNft } from '../render.js';

export function bindNft() {
  $('nft-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-nft]');
    if (!btn) return;

    const result = actions.buyNft(Number(btn.dataset.nft));
    if (!result.ok) return result.message && toast(result.message);

    renderNft();
    renderCoins();
  });
}
