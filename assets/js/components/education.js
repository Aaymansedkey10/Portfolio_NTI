/**
 * Education section — premium timeline
 */

import { EDUCATION } from '../data/site-data.js';

const D = 'div';

export function renderEducation() {
  const items = EDUCATION.map(
    (edu, index) => `
      <article class="reveal relative pl-10" style="transition-delay: ${index * 150}ms">
        <span class="timeline-dot" aria-hidden="true"></span>
        <${D} class="premium-card tilt-card p-6 sm:p-8">
          <time class="text-sm font-semibold accent-text" datetime="${edu.period.replace(' – ', '/')}">${edu.period}</time>
          <h3 class="mt-2 text-xl font-bold sm:text-2xl">${edu.degree}</h3>
          <p class="mt-2 font-medium muted-text">${edu.university}</p>
          <p class="mt-3"><span class="badge-premium">GPA: ${edu.gpa}</span></p>
        </${D}>
      </article>
    `
  ).join('');

  return `
    <section id="education" class="section-premium relative py-24 sm:py-32" aria-labelledby="education-heading">
      <${D} class="section-glow section-glow--left" aria-hidden="true"></${D}>
      <${D} class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">Education</span>
          <h2 id="education-heading" class="section-title">Education</h2>
          <p class="section-subtitle">My academic background and achievements</p>
        </header>
        <${D} class="relative mx-auto max-w-2xl">
          <${D} class="timeline-line" aria-hidden="true"></${D}>
          <${D} class="space-y-10">${items}</${D}>
        </${D}>
      </${D}>
    </section>
  `;
}
