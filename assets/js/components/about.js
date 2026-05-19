/**
 * About — story layout with premium profile frame
 */

import { SITE, STATS, PROFILE_IMAGE } from '../data/site-data.js';

export function renderAbout() {
  const statCards = STATS.map(
    (stat, i) => `
      <article class="stat-premium tilt-card reveal" style="transition-delay: ${i * 80}ms">
        <p class="stat-premium-value text-gradient">${stat.value}</p>
        <h3 class="stat-premium-label">${stat.label}</h3>
      </article>
    `
  ).join('');

  return `
    <section id="about" class="premium-section relative py-24 sm:py-32" aria-labelledby="about-heading">
      <div class="section-divider" aria-hidden="true" />
      <div class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">About</span>
          <h2 id="about-heading" class="section-title-lg">About Me</h2>
          <p class="section-subtitle-lg">The story behind the craft</p>
        </header>

        <div class="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <article class="reveal order-2 lg:order-1">
            <h3 class="mb-6 text-2xl font-bold sm:text-3xl">My Story</h3>
            <p class="mb-5 text-base leading-relaxed sm:text-lg" style="color: var(--color-text-muted)">
              My journey started with learning web development and building interfaces. I focus on creating responsive and user-friendly experiences while continuously improving my skills in front-end technologies.
            </p>
            <p class="text-base leading-relaxed sm:text-lg" style="color: var(--color-text-muted)">
              From semantic HTML to performant JavaScript, I craft digital products that balance aesthetics with accessibility. I'm passionate about clean code, modern design systems, and delivering projects that exceed client expectations.
            </p>
          </article>

          <div class="reveal order-1 flex justify-center lg:order-2">
            <div class="profile-frame profile-frame-about" data-parallax="0.04">
              <div class="profile-frame-glow" aria-hidden="true"></div>
              <div class="profile-frame-ring" aria-hidden="true"></div>
              <img
                src="${PROFILE_IMAGE}"
                alt="${SITE.name} — front-end developer portrait"
                class="profile-image profile-image-about"
                full
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <div class="mt-20 grid gap-6 sm:grid-cols-3" role="list" aria-label="Career statistics">
          ${statCards}
        </div>
      </div>
    </section>
  `;
}
