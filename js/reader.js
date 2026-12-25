const readerButton = document.querySelector('.reader-btn');
const readerSections = ['projects', 'career', 'homelab'];
const phone = window.matchMedia('(max-width: 600px)');

function setReader(reading) {
  document.documentElement.classList.toggle('reader', reading);
  readerButton.setAttribute('aria-pressed', reading);

  // closeWindows comes from windows.js
  closeWindows();

  if (reading) {
    readerSections.forEach(id => document.getElementById(id).hidden = false);
  }

  window.scrollTo(0, 0);
}

readerButton.addEventListener('click', () => {
  setReader(!document.documentElement.classList.contains('reader'));
});

// Phones always get Reader View
if (phone.matches) setReader(true);
phone.addEventListener('change', () => setReader(phone.matches));