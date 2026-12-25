const readerButton = document.querySelector('.reader-btn');
const readerSections = ['projects', 'career', 'homelab'];

readerButton.addEventListener('click', () => {
  const reading = document.documentElement.classList.toggle('reader');
  readerButton.setAttribute('aria-pressed', reading);

  // closeWindows comes from windows.js
  closeWindows();

  if (reading) {
    readerSections.forEach(id => document.getElementById(id).hidden = false);
  }

  window.scrollTo(0, 0);
});