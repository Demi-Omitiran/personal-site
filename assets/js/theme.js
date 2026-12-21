// Theme switch: "auto" follows the device's light/dark setting (and changes
// live when the device switches, e.g. at sunset); "light" and "dark" are
// remembered in localStorage.
(function () {
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var buttons = document.querySelectorAll('[data-theme-choice]');

  function stored() {
    try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; }
  }

  function apply(pref) {
    var dark = pref === 'dark' || (pref === 'auto' && media.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.themePref = pref;
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.themeChoice === pref));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var pref = b.dataset.themeChoice;
      try {
        if (pref === 'auto') localStorage.removeItem('theme');
        else localStorage.setItem('theme', pref);
      } catch (e) {}
      apply(pref);
    });
  });

  media.addEventListener('change', function () {
    if (stored() === 'auto') apply('auto');
  });

  apply(stored());
})();
