/* ============================================
   GALLERY — Lightbox with keyboard navigation
   ============================================ */

(function () {
  'use strict';

  var images = [];
  var currentIndex = 0;
  var dialog = null;
  var dialogImg = null;

  // Build lightbox dialog
  function createLightbox() {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Image lightbox');
    dialog.innerHTML =
      '<div class="lightbox-backdrop"></div>' +
      '<button class="lightbox-close" aria-label="Close">&times;</button>' +
      '<button class="lightbox-prev" aria-label="Previous image">&#8249;</button>' +
      '<button class="lightbox-next" aria-label="Next image">&#8250;</button>' +
      '<img class="lightbox-img" alt="">';

    // Lightbox styles (injected once)
    var style = document.createElement('style');
    style.textContent =
      '.lightbox { position: fixed; inset: 0; border: none; background: none; width: 100%; height: 100%; max-width: 100%; max-height: 100%; z-index: 200; display: flex; align-items: center; justify-content: center; padding: 2rem; }' +
      '.lightbox::backdrop { background: rgba(0,0,0,0.9); }' +
      '.lightbox-backdrop { position: absolute; inset: 0; }' +
      '.lightbox-img { position: relative; max-width: 100%; max-height: 85vh; object-fit: contain; border-radius: 0.5rem; z-index: 1; }' +
      '.lightbox-close { position: absolute; top: 1rem; right: 1.5rem; font-size: 2.5rem; color: #fff; z-index: 2; background: none; border: none; cursor: pointer; line-height: 1; }' +
      '.lightbox-prev, .lightbox-next { position: absolute; top: 50%; transform: translateY(-50%); font-size: 3rem; color: #fff; z-index: 2; background: none; border: none; cursor: pointer; padding: 1rem; }' +
      '.lightbox-prev { left: 0.5rem; }' +
      '.lightbox-next { right: 0.5rem; }';
    document.head.appendChild(style);

    document.body.appendChild(dialog);
    dialogImg = dialog.querySelector('.lightbox-img');

    dialog.querySelector('.lightbox-close').addEventListener('click', close);
    dialog.querySelector('.lightbox-backdrop').addEventListener('click', close);
    dialog.querySelector('.lightbox-prev').addEventListener('click', function () { navigate(-1); });
    dialog.querySelector('.lightbox-next').addEventListener('click', function () { navigate(1); });

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });
  }

  function open(index) {
    if (!dialog) createLightbox();
    currentIndex = index;
    dialogImg.src = images[currentIndex].src;
    dialogImg.alt = images[currentIndex].alt || '';
    dialog.showModal();
  }

  function close() {
    if (dialog && dialog.open) dialog.close();
  }

  function navigate(dir) {
    currentIndex = (currentIndex + dir + images.length) % images.length;
    dialogImg.src = images[currentIndex].src;
    dialogImg.alt = images[currentIndex].alt || '';
  }

  // Attach to gallery images
  var galleryGrid = document.querySelector('.gallery-grid');
  if (galleryGrid) {
    images = Array.from(galleryGrid.querySelectorAll('img'));
    images.forEach(function (img, i) {
      img.style.cursor = 'pointer';
      img.addEventListener('click', function () { open(i); });
    });
  }
})();
