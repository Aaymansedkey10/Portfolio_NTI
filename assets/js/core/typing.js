/**
 * Typing animation for hero job title
 */

import { SITE } from '../data/site-data.js';

export function initTypingAnimation() {
  const el = document.getElementById('typing-title');
  if (!el) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    el.textContent = SITE.title;
    return;
  }

  const text = SITE.title;
  let index = 0;
  el.textContent = '';
  el.classList.add('typing-cursor');

  const type = () => {
    if (index < text.length) {
      el.textContent += text.charAt(index);
      index += 1;
      setTimeout(type, 80);
    } else {
      setTimeout(() => el.classList.remove('typing-cursor'), 2000);
    }
  };

  setTimeout(type, 600);
}
