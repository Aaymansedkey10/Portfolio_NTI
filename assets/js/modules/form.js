/**
 * Contact form validation (vanilla JS)
 */

export function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (v) => (v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.'),
    },
  };

  function showError(field, message) {
    field.error.textContent = message;
    field.error.classList.toggle('hidden', !message);
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateField(key) {
    const field = fields[key];
    const message = field.validate(field.input.value);
    showError(field, message);
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener('blur', () => validateField(key));
    fields[key].input.addEventListener('input', () => {
      if (fields[key].input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const success = document.getElementById('form-success');
    success?.classList.add('hidden');

    const valid = Object.keys(fields).every((key) => validateField(key));
    if (!valid) return;

    success.textContent = 'Thank you! Your message has been validated successfully.';
    success.classList.remove('hidden');
    form.reset();
    Object.keys(fields).forEach((key) => showError(fields[key], ''));
  });
}
