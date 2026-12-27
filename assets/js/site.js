// Remember a choice for the next page. Private windows may refuse to store it.
const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };
const root = document.documentElement;

// Day and night button. Until it is used, the site follows the device setting.
document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme', root.dataset.theme);
});

// Notch: closes and reopens the About panel.
const notch = document.querySelector('[data-about-toggle]');
const labelNotch = () => {
  const open = root.dataset.about !== 'closed';
  notch.setAttribute('aria-expanded', open);
  notch.setAttribute('aria-label', open ? 'Close About panel' : 'Open About panel');
};
labelNotch();
notch.addEventListener('click', () => {
  root.dataset.about = root.dataset.about === 'closed' ? 'open' : 'closed';
  save('about', root.dataset.about);
  labelNotch();
});

// Resume: "Save as PDF" opens the browser's print window.
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());

// Notes and publications: draw equations.
if (window.renderMathInElement) {
  renderMathInElement(document.getElementById('main'), {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false },
      { left: '$$', right: '$$', display: false },
    ],
  });
}

// Gallery: open photos in a viewer, with arrow keys to move between them.
const viewer = document.querySelector('.viewer');
if (viewer) {
  const photos = [...document.querySelectorAll('[data-photo]')];
  let current = 0;
  const show = (i) => {
    current = (i + photos.length) % photos.length;
    const link = photos[current];
    const img = viewer.querySelector('img');
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    viewer.querySelector('p').textContent = link.dataset.caption;
  };
  photos.forEach((link, i) => link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer || e.target.closest('[data-close]')) viewer.close();
    const step = e.target.closest('[data-step]');
    if (step) show(current + Number(step.dataset.step));
  });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}
