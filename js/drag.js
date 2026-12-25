const desktop = window.matchMedia('(min-width: 601px)');

function makeDraggable(box, handle) {
  let x = 0;
  let y = 0;

  handle.addEventListener('pointerdown', event => {
    // Let links and buttons work normally
    if (!desktop.matches || document.documentElement.classList.contains('reader') || event.button !== 0 || event.target.closest('a, button')) return;
    event.preventDefault();

    const rect = box.getBoundingClientRect();
    const topBar = document.querySelector('.top-bar').offsetHeight;
    const startX = event.clientX;
    const startY = event.clientY;
    const originX = x;
    const originY = y;

    handle.setPointerCapture(event.pointerId);

    function move(e) {
      // Keep the box on screen and below the top bar
      const dx = Math.max(-rect.left, Math.min(e.clientX - startX, window.innerWidth - rect.right));
      const dy = Math.max(topBar - rect.top, Math.min(e.clientY - startY, window.innerHeight - 50 - rect.top));

      x = originX + dx;
      y = originY + dy;
      box.style.translate = `${x}px ${y}px`;
    }

    function stop() {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('lostpointercapture', stop);
    }

    handle.addEventListener('pointermove', move);
    handle.addEventListener('lostpointercapture', stop);
  });
}

const infoCard = document.querySelector('.info-card');
makeDraggable(infoCard, infoCard);

document.querySelectorAll('.window').forEach(win => {
  makeDraggable(win, win.querySelector('.window-bar'));
});