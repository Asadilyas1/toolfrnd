(function () {
  const STORAGE_KEY = 'toolfrnd-theme';

  function getPreferredTheme() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY);

      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch (error) {
      // Use the system preference if localStorage is unavailable.
    }

    return window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme, savePreference) {
    document.documentElement.setAttribute('data-theme', theme);

    if (savePreference) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (error) {
        // The theme still works for the current page.
      }
    }

    const toggle = document.querySelector('.theme-toggle');

    if (toggle) {
      toggle.textContent = theme === 'dark' ? '☀' : '☾';
      toggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      toggle.title = theme === 'dark' ? 'Light mode' : 'Dark mode';
    }
  }

  // Apply the theme immediately to prevent a flash on page load.
  let currentTheme = getPreferredTheme();
  applyTheme(currentTheme, false);

  document.addEventListener('DOMContentLoaded', function () {
    const headerInner = document.querySelector('.header-inner');
    const nav = headerInner && headerInner.querySelector('.main-nav');

    if (!nav || headerInner.querySelector('.theme-toggle')) return;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'theme-toggle';
    toggle.textContent = currentTheme === 'dark' ? '☀' : '☾';

    nav.insertAdjacentElement('afterend', toggle);
    applyTheme(currentTheme, false);

    toggle.addEventListener('click', function () {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(currentTheme, true);
    });
  });
})();
