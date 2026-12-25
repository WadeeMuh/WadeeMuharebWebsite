const openers = document.querySelectorAll('[data-window]');
const windows = document.querySelectorAll('.window');
const lastOpeners = new Map();

// Layer order, the last one in the list is on top
let layers = [document.querySelector('.info-card'), ...windows];
let placed = 0;

function bringToFront(box) {
  layers = layers.filter(item => item !== box);
  layers.push(box);
  layers.forEach((item, i) => item.style.zIndex = 10 + i);
}

// Used by reader.js
function closeWindows() {
  windows.forEach(win => win.hidden = true);
}

function closeWindow(win) {
  win.hidden = true;
  const opener = lastOpeners.get(win);
  if (opener) opener.focus();
}

function openWindow(win, opener) {
  lastOpeners.set(win, opener);

  // Stagger new windows so they don't hide each other
  if (!win.style.getPropertyValue('--offset')) {
    win.style.setProperty('--offset', `${placed++ * 28}px`);
  }

  win.hidden = false;
  bringToFront(win);
  win.querySelector('.close-btn').focus({ preventScroll: true });
}

openers.forEach(button => {
  button.addEventListener('click', () => {
    openWindow(document.getElementById(button.dataset.window), button);
  });
});

layers.forEach(box => {
  box.addEventListener('pointerdown', () => bringToFront(box), true);
  box.addEventListener('focusin', () => bringToFront(box));
});

// Clicks inside the game's iframe don't reach this page, so watch for focus leaving
window.addEventListener('blur', () => {
  setTimeout(() => {
    if (document.activeElement.tagName === 'IFRAME') {
      bringToFront(document.activeElement.closest('.window'));
    }
  });
});

windows.forEach(win => {
  win.querySelector('.close-btn').addEventListener('click', () => closeWindow(win));
});

// Escape closes only the top window
document.addEventListener('keydown', event => {
  const reading = document.documentElement.classList.contains('reader');
  if (event.key !== 'Escape' || reading) return;

  const top = layers.findLast(box => box.classList.contains('window') && !box.hidden);
  if (top) closeWindow(top);
});