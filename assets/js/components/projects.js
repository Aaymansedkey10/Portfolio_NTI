/**
 * Projects — alternating showcase layout with image zoom & glass overlay
 */

import { PROJECTS } from '../data/site-data.js';
import { ICONS } from '../utils/icons.js';

export function renderProjects() {
  const items = PROJECTS.map((project, index) => {
    const reverse = index % 2 === 1;
    const badges = project.tech.map((t) => `<span class="badge-glow">${t}</span>`).join('');

    return `
      <article class="project-showcase reveal ${reverse ? 'project-showcase-reverse' : ''}" style="transition-delay: ${index * 120}ms">
        <div class="project-showcase-media tilt-card">
          <div class="project-showcase-image-wrap">
            <img
              src="${project.image}"
              alt="Preview of ${project.title}"
              class="project-showcase-image"
              width="800"
              height="500"
              loading="lazy"
              decoding="async"
            />
            <div class="project-showcase-overlay" aria-hidden="true">
              <span class="project-showcase-tag">Featured</span>
            </div>
          </div>
        </div>
        <div class="project-showcase-content glass-premium">
          <h3 class="project-showcase-title">${project.title}</h3>
          <p class="project-showcase-desc">${project.description}</p>
          <div class="flex flex-wrap gap-2" aria-label="Technologies used">${badges}</div>
          <div class="project-showcase-actions">
            <a href="${project.github}" class="btn-glass btn-glass-sm magnetic-btn" target="_blank" rel="noopener noreferrer" aria-label="GitHub — ${project.title}">
              GitHub ${ICONS.external}
            </a>
            <a href="${project.demo}" class="btn-glass btn-glass-outline btn-glass-sm magnetic-btn" target="_blank" rel="noopener noreferrer" aria-label="Live demo — ${project.title}">
              Live Demo ${ICONS.external}
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `
    <section id="projects" class="premium-section relative py-24 sm:py-32" aria-labelledby="projects-heading">
      <div class="section-divider" aria-hidden="true"></div>
      <div class="section-glow section-glow-left" aria-hidden="true"></div>
      <div class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">Portfolio</span>
          <h2 id="projects-heading" class="section-title-lg">Featured Projects</h2>
          <p class="section-subtitle-lg">Selected work with immersive visuals and production-grade code</p>
        </header>
        <div class="project-showcase-list space-y-16 lg:space-y-24">
          ${items}
        </div>
      </div>
    </section>
  `;
}
