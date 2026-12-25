const gameWindow = document.querySelector('#camrps');
const gameStart = gameWindow.querySelector('.game-start');
const gameFrame = gameWindow.querySelector('.game-frame');

gameWindow.querySelector('.start-btn').addEventListener('click', () => {
  gameFrame.src = 'https://camrps.dev';
  gameFrame.hidden = false;
  gameStart.hidden = true;
});

// Unload the game whenever the window closes, which turns the camera off
new MutationObserver(() => {
  if (!gameWindow.hidden) return;

  gameFrame.removeAttribute('src');
  gameFrame.hidden = true;
  gameStart.hidden = false;
}).observe(gameWindow, { attributeFilter: ['hidden'] });