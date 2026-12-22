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
