(() => {
  const triggers = document.querySelectorAll('a[data-screenshot]');
  if (!triggers.length || !window.HTMLDialogElement?.prototype.showModal) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'screenshot-viewer';
  dialog.setAttribute('aria-label', 'Screenshot preview');
  dialog.innerHTML = `
    <div class="screenshot-viewer-content">
      <form method="dialog"><button type="submit" autofocus>Close</button></form>
      <img alt="">
    </div>`;
  document.body.append(dialog);

  const preview = dialog.querySelector('img');
  let trigger;

  function updatePreview() {
    const image = trigger.querySelector('img');
    preview.alt = image.alt;
    preview.src = trigger.hasAttribute('data-theme-image')
      ? trigger.href
      : image.currentSrc || trigger.href;
  }

  for (const link of triggers) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      updatePreview();
      dialog.showModal();
    });
  }

  document.addEventListener('notepad-theme-change', () => {
    if (dialog.open) updatePreview();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    preview.removeAttribute('src');
    trigger?.focus({ preventScroll: true });
  });
})();
