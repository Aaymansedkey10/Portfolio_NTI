/**
 * Testimonials — premium glass slider with auto-play
 */

import { TESTIMONIALS } from '../data/site-data.js';
import { ICONS } from '../utils/icons.js';

function stars(count) {
  return '★'.repeat(count) + '<span class="sr-only">' + count + ' out of 5 stars</span>';
}

export function renderTestimonials() {
  const slides = TESTIMONIALS.map(
    (t, i) => `
      <article class="testimonial-card glass-premium tilt-card" data-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${TESTIMONIALS.length}">
        <div class="testimonial-stars" aria-hidden="true">${stars(t.rating)}</div>
        <blockquote class="testimonial-text">"${t.text}"</blockquote>
        <footer class="testimonial-author">
          <img src="${t.avatar}" alt="" class="testimonial-avatar" width="56" height="56" loading="lazy" decoding="async" />
          <div>
            <cite class="testimonial-name not-italic">${t.name}</cite>
            <p class="testimonial-role">${t.role}</p>
          </div>
        </footer>
      </article>
    `
  ).join('');

  const dots = TESTIMONIALS.map(
    (_, i) =>
      `<button type="button" class="testimonial-dot${i === 0 ? ' is-active' : ''}" data-dot="${i}" aria-label="Go to testimonial ${i + 1}"></button>`
  ).join('');

  return `
    <section id="testimonials" class="premium-section relative py-24 sm:py-32" aria-labelledby="testimonials-heading">
      <div class="section-divider" aria-hidden="true"></div>
      <div class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">Clients</span>
          <h2 id="testimonials-heading" class="section-title-lg">Client Testimonials</h2>
          <p class="section-subtitle-lg">What collaborators say about working together</p>
        </header>

        <div class="testimonial-slider reveal" data-testimonial-slider>
          <button type="button" class="testimonial-nav testimonial-prev" aria-label="Previous testimonial">
            ${ICONS.chevronLeft}
          </button>

          <div class="testimonial-track-wrap">
            <div class="testimonial-track" data-testimonial-track>
              ${slides}
            </div>
          </div>

          <button type="button" class="testimonial-nav testimonial-next" aria-label="Next testimonial">
            ${ICONS.chevronRight}
          </button>
        </div>

        <div class="testimonial-dots" role="tablist" aria-label="Testimonial pagination">
          ${dots}
        </div>
      </div>
    </section>
  `;
}
