import { find } from '../core/collection.js';

// Выбранные карточки хранятся здесь, а не в DOM
export const selected = new Set();

/** Убирает из выбора карты, которых уже нет в коллекции. */
export function pruneSelection() {
  for (const id of selected) if (!find(id)) selected.delete(id);
}
