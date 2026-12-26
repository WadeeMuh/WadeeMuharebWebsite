const boot = document.querySelector('.boot');

function endBoot() {
  boot.remove();
  document.removeEventListener('keydown', endBoot);
}

// Only play once per visit
let seen = false;
try {
  seen = sessionStorage.getItem('booted');
  sessionStorage.setItem('booted', 'yes');
} catch (error) {
  // Storage can be blocked, so just play it
}

if (seen) {
  endBoot();
} else {
  boot.addEventListener('click', endBoot);
  document.addEventListener('keydown', endBoot);
  setTimeout(endBoot, 1200);
}