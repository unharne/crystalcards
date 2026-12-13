import * as actions from '../../actions.js';
import { $ } from '../dom.js';
import { toast } from '../feedback.js';
import { refreshAll } from '../refresh.js';
import { playUnbox } from '../unbox.js';

export function bindPacks() {
  $('packs-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-pack]');
    if (!btn) return;

    const result = actions.buyPack(btn.dataset.pack);
    if (!result.ok) return toast(result.message);

    refreshAll();
    playUnbox(btn.dataset.pack, result.cards);
  });
}
