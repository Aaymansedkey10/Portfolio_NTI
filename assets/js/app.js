/**
 * App — mounts reusable section components into DOM roots
 */

import { renderNavbar } from './components/navbar.js';
import { renderHero } from './components/hero.js';
import { renderAbout } from './components/about.js';
import { renderEducation } from './components/education.js';
import { renderExperience } from './components/experience.js';
import { renderSkills } from './components/skills.js';
import { renderProjects } from './components/projects.js';
import { renderServices } from './components/services.js';
import { renderTestimonials } from './components/testimonials.js';
import { renderContact } from './components/contact.js';

/**
 * Compose full page markup (semantic order per spec)
 */
export function mountApp() {
  const navbarRoot = document.getElementById('navbar-root');
  const mainRoot = document.getElementById('main-root');

  if (navbarRoot) {
    navbarRoot.innerHTML = renderNavbar();
  }

  if (mainRoot) {
    mainRoot.innerHTML = [
      renderHero(),
      renderAbout(),
      renderEducation(),
      renderExperience(),
      renderSkills(),
      renderProjects(),
      renderTestimonials(),
      renderServices(),
      renderContact(),
    ].join('\n');
  }
}
