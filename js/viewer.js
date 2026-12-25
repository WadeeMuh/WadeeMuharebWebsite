const viewer = document.querySelector('#viewer');
const viewerImage = viewer.querySelector('.viewer-img');

document.querySelectorAll('.badge').forEach(link => {
  link.addEventListener('click', event => {
    // Reader View has no windows, so let the link open normally there
    if (document.documentElement.classList.contains('reader')) return;

    event.preventDefault();
    const image = link.querySelector('img');
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;

    // openWindow comes from windows.js
    openWindow(viewer, link);
  });
});