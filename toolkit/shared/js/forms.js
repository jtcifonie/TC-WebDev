/* ============================================
   FORMS — Validation + Formspree/Netlify submit
   ============================================ */

(function () {
  'use strict';

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', handleSubmit);
  });

  function handleSubmit(e) {
    e.preventDefault();
    var form = e.target;

    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(function (el) { el.remove(); });
    form.querySelectorAll('.form-control.error').forEach(function (el) { el.classList.remove('error'); });

    // Validate
    var errors = validate(form);
    if (errors.length > 0) {
      errors.forEach(function (err) {
        var field = form.querySelector('[name="' + err.field + '"]');
        if (field) {
          field.classList.add('error');
          var msg = document.createElement('div');
          msg.className = 'form-error';
          msg.textContent = err.message;
          field.parentNode.appendChild(msg);
        }
      });
      // Focus first error
      var firstError = form.querySelector('.form-control.error');
      if (firstError) firstError.focus();
      return;
    }

    // Submit
    var btn = form.querySelector('[type="submit"]');
    var originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending...';

    var data = new FormData(form);
    var action = form.getAttribute('action');

    fetch(action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
    .then(function (response) {
      if (response.ok) {
        form.reset();
        showSuccess(form, 'Message sent! We\'ll be in touch soon.');
      } else {
        throw new Error('Submission failed');
      }
    })
    .catch(function () {
      showError(form, 'Something went wrong. Please try again or call us directly.');
    })
    .finally(function () {
      btn.disabled = false;
      btn.textContent = originalText;
    });
  }

  function validate(form) {
    var errors = [];
    var required = form.querySelectorAll('[required]');

    required.forEach(function (field) {
      var value = field.value.trim();
      var name = field.getAttribute('name');

      if (!value) {
        errors.push({ field: name, message: 'This field is required' });
        return;
      }

      if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errors.push({ field: name, message: 'Please enter a valid email' });
      }

      if (field.type === 'tel' && value && !/^[\d\s\-\(\)\+\.]{7,}$/.test(value)) {
        errors.push({ field: name, message: 'Please enter a valid phone number' });
      }
    });

    return errors;
  }

  function showSuccess(form, message) {
    var existing = form.querySelector('.form-success');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.className = 'form-success';
    el.textContent = message;
    form.prepend(el);
    setTimeout(function () { el.remove(); }, 5000);
  }

  function showError(form, message) {
    var el = document.createElement('div');
    el.className = 'form-error';
    el.style.textAlign = 'center';
    el.style.marginBottom = '1rem';
    el.textContent = message;
    form.prepend(el);
    setTimeout(function () { el.remove(); }, 5000);
  }
})();
