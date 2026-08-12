
(() => {
  const layer = document.getElementById('mobileLayer');
  const panel = document.getElementById('mobilePanel');
  const toggle = document.getElementById('menuToggle');
  const close = document.getElementById('menuClose');
  const backdrop = document.getElementById('menuBackdrop');
  if (!layer || !toggle) return;

  const setOpen = (open) => {
    layer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    layer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    if (open) {
      const first = panel?.querySelector('a');
      setTimeout(() => first?.focus(), 30);
    } else {
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => setOpen(!layer.classList.contains('open')));
  close?.addEventListener('click', () => setOpen(false));
  backdrop?.addEventListener('click', () => setOpen(false));
  layer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && layer.classList.contains('open')) setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && layer.classList.contains('open')) setOpen(false);
  });
})();
