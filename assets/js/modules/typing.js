/**
 * Typing animation for hero job title
 */

import { SITE } from '../data/site-data.js';

export function initTyping() {
  const el = document.getElementById('typing-title');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const text = SITE.title;
  el.textContent = '';
  el.classList.add('typing-cursor');

  let index = 0;
  const speed = 80;

  function type() {
    if (index < text.length) {
      el.textContent += text.charAt(index);
      index += 1;
      setTimeout(type, speed);
    } else {
      setTimeout(() => el.classList.remove('typing-cursor'), 2000);
    }
  }

  setTimeout(type, 600);
}
