(() => {
  const viewer = document.getElementById('figure-viewer');
  if (typeof viewer.showModal !== 'function') return;

  const title = document.getElementById('figure-title');
  const originalPdf = document.getElementById('figure-pdf');
  const scaleButton = document.getElementById('figure-scale');
  const image = viewer.querySelector('img');
  const viewport = viewer.querySelector('.viewer-image');

  function setActualSize(actual) {
    viewer.classList.toggle('actual-size', actual);
    scaleButton.setAttribute('aria-pressed', String(actual));
    viewport.scrollTo(0, 0);
  }

  document.querySelectorAll('.figure-link').forEach(link => {
    link.title = 'Enlarge figure';
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.figure;
      const preview = link.querySelector('img');
      image.alt = preview.alt;
      image.src = preview.currentSrc || preview.src;
      originalPdf.href = link.href;
      setActualSize(false);
      viewer.showModal();
    });
  });

  scaleButton.addEventListener('click', () => {
    setActualSize(!viewer.classList.contains('actual-size'));
  });
})();
