/**
 * Contact section — form, info, footer
 */

import { SITE } from '../data/site-data.js';
import { ICONS } from '../utils/icons.js';

export function renderContact() {
  const year = new Date().getFullYear();

  return `
    <section id="contact" class="section-premium relative py-24 sm:py-32" aria-labelledby="contact-heading">
      <div class="section-glow section-glow--left" aria-hidden="true"></div>
      <div class="section-container relative z-10">
        <header class="section-header reveal">
          <span class="section-label">Contact</span>
          <h2 id="contact-heading" class="section-title">Let's Connect</h2>
          <p class="section-subtitle">Ready to build something exceptional together</p>
        </header>

        <div class="grid gap-12 lg:grid-cols-2">
          <!-- Contact info -->
          <aside class="reveal space-y-6">
            <h3 class="text-xl font-semibold">Get In Touch</h3>
            <ul class="space-y-4" role="list">
              <li>
                <a href="tel:${SITE.phone.replace(/\s/g, '')}" class="flex items-center gap-3 transition-colors hover:text-[var(--color-accent)]" aria-label="Call or WhatsApp ${SITE.phone}">
                  ${ICONS.phone}
                  <span>${SITE.phone}</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/${SITE.phone.replace(/[^0-9]/g, '')}" class="flex items-center gap-3 transition-colors hover:text-[var(--color-accent)]" target="_blank" rel="noopener noreferrer" aria-label="Message on WhatsApp">
                  ${ICONS.whatsapp}
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a href="mailto:${SITE.email}" class="flex items-center gap-3 transition-colors hover:text-[var(--color-accent)]" aria-label="Send email to ${SITE.email}">
                  ${ICONS.email}
                  <span>${SITE.email}</span>
                </a>
              </li>
            </ul>

            <div class="flex gap-4 pt-4" aria-label="Social links">
              <a href="${SITE.social.linkedin}" class="glass-card flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-110" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                ${ICONS.linkedin}
              </a>
              <a href="${SITE.social.github}" class="glass-card flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-110" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                ${ICONS.github}
              </a>
            </div>
          </aside>

          <!-- Contact form -->
          <form id="contact-form" class="reveal premium-card p-6 sm:p-8" novalidate aria-label="Contact form">
            <div class="mb-5">
              <label for="name" class="mb-2 block text-sm font-medium">Name</label>
              <input type="text" id="name" name="name" class="form-input" required autocomplete="name" aria-required="true" placeholder="Your name" />
              <p id="name-error" class="mt-1 hidden text-sm text-red-500" role="alert"></p>
            </div>
            <div class="mb-5">
              <label for="email" class="mb-2 block text-sm font-medium">Email</label>
              <input type="email" id="email" name="email" class="form-input" required autocomplete="email" aria-required="true" placeholder="your@email.com" />
              <p id="email-error" class="mt-1 hidden text-sm text-red-500" role="alert"></p>
            </div>
            <div class="mb-6">
              <label for="message" class="mb-2 block text-sm font-medium">Message</label>
              <textarea id="message" name="message" rows="5" class="form-input resize-none" required aria-required="true" placeholder="Your message..."></textarea>
              <p id="message-error" class="mt-1 hidden text-sm text-red-500" role="alert"></p>
            </div>
            <button type="submit" class="btn-glass magnetic-btn w-full" aria-label="Send message">
              Send Message
            </button>
            <p id="form-success" class="mt-4 hidden text-center text-sm font-medium" style="color: var(--color-accent)" role="status"></p>
          </form>
        </div>
      </div>
    </section>

    <footer class="border-t py-8" style="border-color: var(--color-border)" role="contentinfo">
      <div class="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p class="text-sm" style="color: var(--color-text-muted)">
          &copy; ${year} ${SITE.name}. All rights reserved.
        </p>
        <div class="flex items-center gap-4">
          <a href="${SITE.social.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="transition-colors hover:text-[var(--color-accent)]">${ICONS.linkedin}</a>
          <a href="${SITE.social.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="transition-colors hover:text-[var(--color-accent)]">${ICONS.github}</a>
          <a href="${SITE.social.email}" aria-label="Email" class="transition-colors hover:text-[var(--color-accent)]">${ICONS.email}</a>
        </div>
      </div>
    </footer>
  `
}
