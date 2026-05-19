/**
 * Testimonials slider — auto-slide, arrows, pagination dots
 */

export function initTestimonials() {
  const root = document.querySelector('[data-testimonial-slider]');
  if (!root) return;

  const track = root.querySelector('[data-testimonial-track]');
  const slides = track?.querySelectorAll('.testimonial-card');
  const prevBtn = root.querySelector('.testimonial-prev');
  const nextBtn = root.querySelector('.testimonial-next');
  const dots = document.querySelectorAll('.testimonial-dot');

  if (!track || !slides?.length) return;

  let index = 0;
  let autoplayId = null;

  function slideWidth() {
    const gap = 24;
    return slides[0].offsetWidth + gap;
  }

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * slideWidth()}px)`;
    dots.forEach((d, j) => {
      d.classList.toggle('is-active', j === index);
      d.setAttribute('aria-selected', j === index ? 'true' : 'false');
    });
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoplayId = window.setInterval(next, 5000);
  }

  function stopAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
  }

  prevBtn?.addEventListener('click', () => {
    prev();
    startAutoplay();
  });
  nextBtn?.addEventListener('click', () => {
    next();
    startAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const i = parseInt(dot.getAttribute('data-dot'), 10);
      if (!Number.isNaN(i)) goTo(i);
      startAutoplay();
    });
  });

  root.addEventListener('mouseenter', stopAutoplay);
  root.addEventListener('mouseleave', startAutoplay);

  window.addEventListener('resize', () => goTo(index), { passive: true });

  goTo(0);
  startAutoplay();
}
