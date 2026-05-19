/**
 * Services section — premium glass cards
 */

import { SERVICES } from '../data/site-data.js';
import { ICONS } from '../utils/icons.js';

const D = 'div';

export function renderServices() {
  const cards = SERVICES.map(
    (service, index) => `
      <article class="service-premium tilt-card reveal" style="transition-delay: ${index * 80}ms">
        <${D} class="service-icon">${ICONS[service.icon] || ICONS.code}</${D}>
        <h3 class="text-lg font-bold sm:text-xl">${service.title}</h3>
        <p class="mt-3 text-sm leading-relaxed muted-text">${service.description}</p>
      </article>
    `
  ).join('');

  return `
    <section id="services" class="section-premium relative py-24 sm:py-32" aria-labelledby="services-heading">
      <${D} class="section-glow section-glow--center" aria-hidden="true"></${D}>
      <${D} class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">Services</span>
          <h2 id="services-heading" class="section-title">What I Offer</h2>
          <p class="section-subtitle">Premium front-end solutions tailored to your goals</p>
        </header>
        <${D} class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${cards}</${D}>
      </${D}>
    </section>
  `;
}
