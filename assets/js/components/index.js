/**
 * Component registry — mounts all sections into the DOM
 */

import { renderNavbar } from './navbar.js';
import { renderHero } from './hero.js';
import { renderAbout } from './about.js';
import { renderEducation } from './education.js';
import { renderExperience } from './experience.js';
import { renderSkills } from './skills.js';
import { renderProjects } from './projects.js';
import { renderServices } from './services.js';
import { renderContact } from './contact.js';

/** Mount all portfolio components */
export function mountComponents() {
  const navbarRoot = document.getElementById('navbar-root');
  const mainRoot = document.getElementById('main-root');

  if (navbarRoot) navbarRoot.innerHTML = renderNavbar();

  if (mainRoot) {
    mainRoot.innerHTML = [
      renderHero(),
      renderAbout(),
      renderEducation(),
      renderExperience(),
      renderSkills(),
      renderProjects(),
      renderServices(),
      renderContact(),
    ].join('\n');
  }
}
