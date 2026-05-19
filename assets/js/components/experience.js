/**
 * Experience section — premium timeline
 */

import { EXPERIENCE } from '../data/site-data.js';

const D = 'div';

export function renderExperience() {
  const items = EXPERIENCE.map(
    (exp, index) => `
      <article class="reveal group relative pl-10" style="transition-delay: ${index * 150}ms">
        <span class="timeline-dot group-hover:scale-125 transition-transform" aria-hidden="true"></span>
        <${D} class="premium-card tilt-card p-6 sm:p-8 experience-card-accent">
          <${D} class="flex flex-wrap items-start justify-between gap-2">
            <h3 class="text-xl font-bold sm:text-2xl">${exp.title}</h3>
            <time class="badge-premium whitespace-nowrap" datetime="${exp.duration}">${exp.duration}</time>
          </${D}>
          <p class="mt-1 text-sm font-semibold accent-text">${exp.company}</p>
          <p class="mt-4 leading-relaxed muted-text">${exp.description}</p>
        </${D}>
      </article>
    `
  ).join('');

  return `
    <section id="experience" class="section-premium relative py-24 sm:py-32" aria-labelledby="experience-heading">
      <${D} class="section-glow section-glow--right" aria-hidden="true"></${D}>
      <${D} class="section-divider" aria-hidden="true"></${D}>
      <${D} class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">Career</span>
          <h2 id="experience-heading" class="section-title">Experience</h2>
          <p class="section-subtitle">Professional journey in front-end development</p>
        </header>
        <${D} class="relative mx-auto max-w-3xl">
          <${D} class="timeline-line" aria-hidden="true"></${D}>
          <${D} class="space-y-10">${items}</${D}>
        </${D}>
      </${D}>
    </section>
  `;
}
