/**
 * Navigation module — mobile menu, sticky header, active link highlighting
 */

const SECTION_IDS = ['home', 'about', 'education', 'experience', 'skills', 'projects', 'testimonials', 'services', 'contact'];

function setActiveNav(id) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const isActive = link.getAttribute('data-nav') === id;
    link.classList.toggle('active', isActive);
    if (link.classList.contains('mobile-nav-link')) {
      link.style.color = isActive ? 'var(--color-accent)' : '';
    }
  });
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('menu-toggle');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');

  menu?.classList.remove('is-open');
  menu?.setAttribute('hidden', '');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Open navigation menu');
  openIcon?.classList.remove('hidden');
  closeIcon?.classList.add('hidden');
  document.body.style.overflow = '';
}

function openMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('menu-toggle');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');

  menu?.classList.add('is-open');
  menu?.removeAttribute('hidden');
  toggle?.setAttribute('aria-expanded', 'true');
  toggle?.setAttribute('aria-label', 'Close navigation menu');
  openIcon?.classList.add('hidden');
  closeIcon?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

export function initNavigation() {
  const header = document.getElementById('site-header');
  const backdrop = document.getElementById('nav-backdrop');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  /* Sticky navbar glass effect on scroll */
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrolled = window.scrollY > 24;
        backdrop?.classList.toggle('is-scrolled', scrolled);
        header?.classList.toggle('nav-scrolled', scrolled);
        ticking = false;
      });
    },
    { passive: true }
  );

  /* Mobile menu toggle */
  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileMenu?.classList.contains('is-open');
    if (isOpen) closeMobileMenu();
    else openMobileMenu();
  });

  /* Close menu on link click */
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* Smooth scroll + active state via Intersection Observer */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  SECTION_IDS.forEach((id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });

  /* Anchor click smooth scroll (progressive enhancement) */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMobileMenu();
    });
  });
}
