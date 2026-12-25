const openers = document.querySelectorAll('[data-window]');
const windows = document.querySelectorAll('.window');
let lastOpener;

function closeWindows() {
  windows.forEach(win => win.hidden = true);
}

function closeAndReturn() {
  closeWindows();
  if (lastOpener) lastOpener.focus();
}

openers.forEach(button => {
  button.addEventListener('click', () => {
    closeWindows();
    lastOpener = button;
    const win = document.getElementById(button.dataset.window);
    win.hidden = false;
    win.querySelector('.close-btn').focus();
  });
});

document.querySelectorAll('.close-btn').forEach(button => {
  button.addEventListener('click', closeAndReturn);
});

document.addEventListener('keydown', event => {
  const reading = document.documentElement.classList.contains('reader');
  if (event.key === 'Escape' && !reading) closeAndReturn();
});