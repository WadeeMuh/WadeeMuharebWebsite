const openers = document.querySelectorAll('[data-window]');
const windows = document.querySelectorAll('.window');
let lastOpener;

function closeWindows() {
  windows.forEach(win => win.hidden = true);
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

function closeAndReturn() {
  closeWindows();
  if (lastOpener) lastOpener.focus();
}

document.querySelectorAll('.close-btn').forEach(button => {
  button.addEventListener('click', closeAndReturn);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeAndReturn();
});