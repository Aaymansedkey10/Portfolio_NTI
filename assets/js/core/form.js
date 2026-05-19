/**
 * Contact form validation
 */

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    const success = document.getElementById('form-success');

    const validName = validateField(name, 'name-error', (v) => v.trim().length >= 2, 'Please enter your name (min 2 characters).');
    const validEmail = validateField(email, 'email-error', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.');
    const validMessage = validateField(message, 'message-error', (v) => v.trim().length >= 10, 'Message must be at least 10 characters.');

    if (!validName || !validEmail || !validMessage) return;

    if (success) {
      success.textContent = 'Thank you! Your message has been sent successfully.';
      success.classList.remove('hidden');
    }

    form.reset();
    setTimeout(() => success?.classList.add('hidden'), 5000);
  });

  form.querySelectorAll('.form-input').forEach((input) => {
    input.addEventListener('input', () => {
      const errorId = `${input.id}-error`;
      hideError(errorId);
    });
  });
}

function validateField(input, errorId, rule, message) {
  const value = input.value;
  const valid = rule(value);

  if (!valid) showError(errorId, message);
  else hideError(errorId);

  input.setAttribute('aria-invalid', String(!valid));
  return valid;
}

function showError(id, message) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
}

function hideError(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
}
