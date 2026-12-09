(() => {
  const list = document.getElementById('video-list');
  const controls = document.getElementById('video-controls');
  const [previous, next] = controls.querySelectorAll('button');

  function updateControls() {
    const end = list.scrollWidth - list.clientWidth;
    controls.hidden = end <= 1;
    previous.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft >= end - 1;
  }

  function step(direction) {
    const cards = list.children;
    const distance = cards[1].offsetLeft - cards[0].offsetLeft;
    list.scrollBy({ left: direction * distance });
  }

  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  list.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  updateControls();
})();
