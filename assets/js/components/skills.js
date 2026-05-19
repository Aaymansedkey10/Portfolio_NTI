/**
 * Skills — premium categorized glass cards with official logos
 */

import { SKILL_CATEGORIES } from '../data/site-data.js';

function renderSkillCard(skill, index) {
  return `
    <article class="skill-premium tilt-card reveal" style="transition-delay: ${(index % 5) * 60}ms">
      <div class="skill-premium-icon-wrap">
        <img
          src="${skill.icon}"
          alt="${skill.name} logo"
          class="skill-premium-icon"
          width="48"
          height="48"
          loading="lazy"
          decoding="async"
        />
      </div>
      <h3 class="skill-premium-name">${skill.name}</h3>
    </article>
  `;
}

export function renderSkills() {
  const categories = SKILL_CATEGORIES.map((cat, catIndex) => {
    const cards = cat.skills.map((skill, i) => renderSkillCard(skill, catIndex * 5 + i)).join('');

    return `
      <div class="skill-category reveal" style="transition-delay: ${catIndex * 100}ms">
        <div class="skill-category-header">
          <span class="skill-category-line" aria-hidden="true"></span>
          <h3 class="skill-category-title">${cat.title}</h3>
          <span class="skill-category-line" aria-hidden="true"></span>
        </div>
        <div class="skill-premium-grid" role="list" aria-label="${cat.title} skills">
          ${cards}
        </div>
      </div>
    `;
  }).join('');

  return `
    <section id="skills" class="premium-section relative py-24 sm:py-32" aria-labelledby="skills-heading">
      <div class="section-glow section-glow-right" aria-hidden="true"></div>
      <div class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">Expertise</span>
          <h2 id="skills-heading" class="section-title-lg">Skills &amp; Technologies</h2>
          <p class="section-subtitle-lg">Crafting premium interfaces with a modern, battle-tested stack</p>
        </header>
        <div class="space-y-16">
          ${categories}
        </div>
      </div>
    </section>
  `;
}
