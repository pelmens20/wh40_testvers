/**
 * Vite / ES module entry (foundation).
 * Does not replace classic script loading yet — keeps offline launcher working.
 * Future: move systems here and import them from this file.
 */
export const BUILD = {
  release: '2.11',
  moduleFoundation: true,
  note: 'Classic load-order scripts remain the runtime until gradual migration finishes.'
};

export function moduleFoundationReady() {
  return true;
}

if (typeof window !== 'undefined') {
  window.__WH40K_MODULE_FOUNDATION__ = BUILD;
}
