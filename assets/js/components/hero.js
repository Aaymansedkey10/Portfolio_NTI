/**
 * Hero — premium layout with blobs, particles, profile frame, magnetic CTAs
 */

import { SITE, PROFILE_IMAGE } from '../data/site-data.js';
import { ICONS } from '../utils/icons.js';

export function renderHero() {
  const first = SITE.name.split(' ')[0];
  const last = SITE.name.split(' ').slice(1).join(' ');

  return [
    '<section id="home" class="hero-section relative min-h-screen flex items-center overflow-hidden pt-24" aria-labelledby="hero-heading">',
    '  <div class="hero-bg" aria-hidden="true">',
    '    <div class="hero-blob hero-blob-1"></div>',
    '    <div class="hero-blob hero-blob-2"></div>',
    '    <div class="hero-blob hero-blob-3"></div>',
    '    <div class="hero-glow"></div>',
    '    <canvas id="hero-particles" class="hero-particles" aria-hidden="true"></canvas>',
    '  </div>',
    '  <div class="section-container relative z-10 py-12 lg:py-20">',
    '    <div class="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">',
    '      <article class="reveal hero-content order-2 lg:order-1">',
    '        <p class="hero-eyebrow text-reveal"><span class="hero-eyebrow-dot" aria-hidden="true"></span>Available for work</p>',
    '        <p class="mb-3 text-sm font-medium uppercase tracking-[0.25em] sm:text-base" style="color: var(--color-accent)">Hello, I\'m</p>',
    `        <h1 id="hero-heading" class="hero-title text-reveal"><span class="block">${first}</span><span class="block text-gradient">${last}</span></h1>`,
    `        <p class="hero-role mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl" id="typing-title" aria-live="polite"><span class="text-gradient">${SITE.title}</span></p>`,
    `        <p class="hero-tagline mt-6 max-w-xl text-base leading-relaxed sm:text-lg text-reveal" style="color: var(--color-text-muted)">${SITE.tagline}</p>`,
    '        <div class="mt-10 flex flex-wrap gap-4 text-reveal">',
    `          <a href="${SITE.cvUrl}" class="btn-glass magnetic-btn" download aria-label="Download CV"><span>Download CV</span></a>`,
    '          <a href="#projects" class="btn-glass btn-glass-outline magnetic-btn" aria-label="View projects"><span>View Projects</span></a>',
    '        </div>',
    '        <div class="mt-12 flex items-center gap-4 text-reveal" role="list" aria-label="Social media links">',
    `          <a href="${SITE.social.linkedin}" class="social-orbit" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${ICONS.linkedin}</a>`,
    `          <a href="${SITE.social.github}" class="social-orbit" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${ICONS.github}</a>`,
    `          <a href="${SITE.social.email}" class="social-orbit" aria-label="Email">${ICONS.email}</a>`,
    '        </div>',
    '      </article>',
    '      <div class="reveal hero-visual order-1 flex justify-center lg:order-2" style="transition-delay:200ms">',
    '        <div class="profile-frame" data-parallax="0.06">',
    `          <img src="${PROFILE_IMAGE}" alt="Portrait of ${SITE.name}, Front End Developer" class="profile-image" full loading="eager" fetchpriority="high" decoding="async" />`,
    '          <div class="profile-badge glass-premium tilt-card"><span class="text-2xl font-bold text-gradient">2+</span><span class="text-xs font-medium" style="color:var(--color-text-muted)">Years Exp.</span></div>',
    '        </div>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</section>',
  ]
    .join('\n')
}