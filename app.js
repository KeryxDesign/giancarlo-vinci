(function () {
  'use strict';

  /* --- Mobile Navigation --- */
  var toggleBtn = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(isOpen) {
    if (!toggleBtn || !mobileNav) return;
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione');
    mobileNav.hidden = !isOpen;
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener('click', function () {
      var currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  /* --- Copy to Clipboard utility --- */
  var copyButtons = document.querySelectorAll('[data-copy]');

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function showCopiedFeedback(button) {
    var statusEl = button.querySelector('.copy-label');
    if (!statusEl) return;
    var originalText = button.getAttribute('data-original-label') || statusEl.textContent;
    button.setAttribute('data-original-label', originalText);
    statusEl.textContent = 'Copiato';
    button.classList.add('is-copied');

    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(function () {
      statusEl.textContent = originalText;
      button.classList.remove('is-copied');
    }, 1800);
  }

  copyButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-copy');
      if (!value) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(value).then(
          function () {
            showCopiedFeedback(button);
          },
          function () {
            if (fallbackCopy(value)) {
              showCopiedFeedback(button);
            }
          }
        );
      } else if (fallbackCopy(value)) {
        showCopiedFeedback(button);
      }
    });
  });
})();
