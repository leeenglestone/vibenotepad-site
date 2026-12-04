(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = location.hostname.split('.')[0].replace('notepad', '-notepad') + '-theme';
  let choice;
  let control;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') choice = saved;
  } catch {}
  function update() {
    const theme = choice ?? (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    control?.setAttribute('aria-checked', String(theme === 'dark'));
    for (const image of document.querySelectorAll('img[data-dark-src]')) {
      const dark = theme === 'dark';
      const source = image.previousElementSibling;
      source.media = dark ? 'all' : 'not all';
      if (image.dataset.darkAlt) image.alt = dark ? image.dataset.darkAlt : image.dataset.lightAlt;
      const link = image.closest('a[data-theme-image]');
      if (link) link.href = dark ? source.getAttribute('srcset') : image.getAttribute('src');
    }
    document.dispatchEvent(new Event('notepad-theme-change'));
  }
  update();
  system.addEventListener('change', update);
  document.addEventListener('DOMContentLoaded', () => {
    control = document.querySelector('.site-theme');
    if (!control) return;
    control.addEventListener('click', () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, choice); } catch {}
      update();
    });
    control.hidden = false;
    update();
  });
})();
