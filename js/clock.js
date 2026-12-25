const clock = document.querySelector('.clock');

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

updateClock();
setInterval(updateClock, 1000);