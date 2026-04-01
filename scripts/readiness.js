const countdownDisplay = document.getElementById('countdownDisplay');
const playerNumSpan = document.getElementById('playerNum');
const skipBtn = document.getElementById('skipBtn');

const playerIndex = ssGetInt('currentReadyPlayer', 0);

playerNumSpan.textContent = playerIndex + 1;
playerNumSpan.className = 'player-color--' + playerIndex;

let count = 3;
const interval = setInterval(() => {
  count--;
  countdownDisplay.textContent = count;
  if (count <= 0) {
    clearInterval(interval);
    document.location = 'question.html';
  }
}, 1000);


skipBtn.addEventListener('click', () => {
  clearInterval(interval);
  document.location = 'question.html';
});
