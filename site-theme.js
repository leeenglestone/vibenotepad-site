(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = location.hostname.split('.')[0].replace('notepad', '-notepad') + '-theme';
  let choice = 'system';
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') choice = saved;
  } catch {}
  function update() {
    const theme = choice === 'system' ? (system.matches ? 'dark' : 'light') : choice;
    root.dataset.theme = theme;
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
    const control = document.querySelector('.site-theme');
    const picker = control.querySelector('select');
    picker.value = choice;
    picker.addEventListener('change', () => {
      choice = picker.value;
      try {
        if (choice === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, choice);
      } catch {}
      update();
    });
    control.hidden = false;
    update();
  });
})();
