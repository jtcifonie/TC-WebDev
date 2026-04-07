/* ============================================
   LocalSite Co — Main JavaScript
   ============================================ */

/* Nav */
(function () {
  'use strict';

  var nav = document.querySelector('.site-nav');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.nav-menu');
  var overlay = document.querySelector('.nav-overlay');

  if (!nav || !toggle || !menu) return;

  toggle.addEventListener('click', function () {
    var isOpen = toggle.classList.toggle('is-open');
    menu.classList.toggle('is-open', isOpen);
    if (overlay) overlay.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  if (overlay) overlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  function closeMenu() {
    toggle.classList.remove('is-open');
    menu.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  var scrolled = false;
  window.addEventListener('scroll', function () {
    var shouldBe = window.scrollY > 50;
    if (shouldBe !== scrolled) {
      scrolled = shouldBe;
      nav.classList.toggle('scrolled', scrolled);
    }
  }, { passive: true });
})();

/* Scroll animations */
(function () {
  'use strict';

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
    observer.observe(el);
  });
})();

/* Forms */
(function () {
  'use strict';

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      form.querySelectorAll('.form-error').forEach(function (el) { el.remove(); });
      form.querySelectorAll('.form-control.error').forEach(function (el) { el.classList.remove('error'); });

      var errors = [];
      form.querySelectorAll('[required]').forEach(function (field) {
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
        var first = form.querySelector('.form-control.error');
        if (first) first.focus();
        return;
      }

      var btn = form.querySelector('[type="submit"]');
      var originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending...';

      fetch(form.getAttribute('action'), {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          var el = document.createElement('div');
          el.className = 'form-success';
          el.textContent = 'Message sent! We\'ll be in touch within 24 hours.';
          form.prepend(el);
          setTimeout(function () { el.remove(); }, 5000);
        } else {
          throw new Error('fail');
        }
      })
      .catch(function () {
        var el = document.createElement('div');
        el.className = 'form-error';
        el.style.textAlign = 'center';
        el.style.marginBottom = '1rem';
        el.textContent = 'Something went wrong. Please try again or call us directly.';
        form.prepend(el);
        setTimeout(function () { el.remove(); }, 5000);
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = originalText;
      });
    });
  });
})();

/* FAQ toggle */
document.querySelectorAll('.faq-question').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var item = this.closest('.faq-item');
    var wasOpen = item.classList.contains('is-open');
    document.querySelectorAll('.faq-item.is-open').forEach(function (i) { i.classList.remove('is-open'); });
    if (!wasOpen) item.classList.add('is-open');
  });
});

/* Utils */
(function () {
  'use strict';

  // Auto year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Back to top
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('is-visible', window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
