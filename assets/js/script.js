/**
 * Portfolio entry point
 */

import { mountApp } from './app.js';
import { initTheme } from './modules/theme.js';
import { initNavigation } from './modules/navigation.js';
import { initScroll } from './modules/scroll.js';
import { initReveal } from './modules/reveal.js';
import { initTyping } from './modules/typing.js';
import { initForm } from './modules/form.js';
import { initEffects } from './modules/effects.js';
import { initTestimonials } from './modules/testimonials.js';
import { hideLoader } from './modules/loader.js';

mountApp();

initTheme();
initNavigation();
initScroll();
initReveal();
initTyping();
initForm();
initEffects();
initTestimonials();
hideLoader();
