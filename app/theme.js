// Sets the theme before first paint so there is no flash of the wrong one.
      (function () {
        var t = 'auto';
        try { t = localStorage.getItem('ritmica-theme') || 'auto'; } catch (e) {}
        var dark = t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        document.querySelector('meta[name=theme-color]').setAttribute('content', dark ? '#0a0a0c' : '#e9e9ec');
        document.querySelector('meta[name=color-scheme]').setAttribute('content', dark ? 'dark' : 'only light');
      })();

// GitHub Pages cannot send frame-ancestors, so refuse to run inside another site's frame.
if (window.top !== window.self) {
  try { window.top.location = window.self.location.href } catch (e) { document.documentElement.style.display = 'none' }
}
