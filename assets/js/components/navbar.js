/**
 * Navbar — glass sticky header with optional profile avatar
 */

import { SITE, NAV_LINKS, PROFILE_IMAGE } from '../data/site-data.js';
import { ICONS } from '../utils/icons.js';

export function renderNavbar() {
  const navItems = NAV_LINKS.map(
    (link) =>
      `<li><a href="${link.href}" class="nav-link" data-nav="${link.href.slice(1)}">${link.label}</a></li>`
  ).join('');

  const mobileNavItems = NAV_LINKS.map(
    (link) =>
      `<a href="${link.href}" class="mobile-nav-link nav-link text-lg font-semibold" data-nav="${link.href.slice(1)}">${link.label}</a>`
  ).join('');

  return [
    '<header class="site-header fixed shadow-md shadow-yellow-400 bg-gray-500/85 backdrop-blur-md top-0 left-0 right-0 z-50 " id="site-header" role="banner">',
    '  <div id="nav-backdrop" class="nav-backdrop" aria-hidden="true"></div>',
    '  <nav class="section-container" aria-label="Main navigation">',
    '    <div class="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">',
    `      <a href="#home" class="nav-brand group flex items-center gap-3" aria-label="${SITE.name} — Home">`,
  `        <img src="${PROFILE_IMAGE}" alt="" class="nav-avatar hidden sm:block" width="40" height="40" loading="eager" decoding="async" />`,
    '        <span class="text-lg font-bold tracking-tight sm:text-xl">',
    `          <span class="text-gradient">${SITE.name.split(' ')[0]}</span><span class="opacity-80">.dev</span>`,
    '        </span>',
    '      </a>',
    '      <ul class="hidden items-center gap-6 xl:gap-8 lg:flex" role="list">',
    navItems,
    '      </ul>',
    '      <div class="flex items-center gap-2 sm:gap-3">',
    '        <button type="button" id="theme-toggle" class="nav-icon-btn" aria-label="Toggle dark or light mode" aria-pressed="false">',
    '          <span id="theme-icon-dark" class="hidden">' + ICONS.moon + '</span>',
    '          <span id="theme-icon-light">' + ICONS.sun + '</span>',
    '        </button>',
    '        <button type="button" id="menu-toggle" class="nav-icon-btn lg:hidden" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-menu">',
    '          <span id="menu-icon-open">' + ICONS.menu + '</span>',
    '          <span id="menu-icon-close" class="hidden">' + ICONS.close + '</span>',
    '        </button>',
    '      </div>',
    '    </div>',
    '  </nav>',
    '</header>',
    '<div id="mobile-menu" class="mobile-menu-premium" role="dialog" aria-modal="true" aria-label="Mobile navigation" hidden>',
    mobileNavItems,
    '</div>',
  ]
    .join('\n')
    
}
