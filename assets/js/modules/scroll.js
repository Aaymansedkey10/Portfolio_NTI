/**
 * Scroll module — progress bar, back-to-top visibility
 */

export function initScroll() {
  const progress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');

  let ticking = false;

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progress) {
      progress.style.width = `${percent}%`;
      progress.setAttribute('aria-valuenow', String(Math.round(percent)));
    }

    backToTop?.classList.toggle('is-visible', scrollTop > 400);
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateScrollUI();
}
