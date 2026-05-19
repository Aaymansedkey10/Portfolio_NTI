/**
 * Page loader — hides after app mount
 */

export function hideLoader() {
  const loader = document.getElementById('page-loader');
  requestAnimationFrame(() => {
    loader?.classList.add('hidden-loader');
    loader?.setAttribute('aria-busy', 'false');
  });
}
