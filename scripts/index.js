const playerButtons = document.querySelectorAll('.player-btn');
const startBtn = document.getElementById('startBtn');
const difficultySection = document.getElementById('difficultySection');
const diffButtons = document.querySelectorAll('.diff-btn');

let selectedPlayers = ssGet('selectedPlayers') !== null ? ssGetInt('selectedPlayers') : null;
let questionsPerPlayer = ssGetInt('questionsPerPlayer', 3);

if (selectedPlayers !== null) {
  playerButtons.forEach(b => {
    if (parseInt(b.dataset.count) === selectedPlayers) b.classList.add('active');
  });
  difficultySection.hidden = false;
}

// Restore difficulty selection
diffButtons.forEach(b => {
  if (parseInt(b.dataset.count) === questionsPerPlayer) b.classList.add('active');
});

playerButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    playerButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedPlayers = parseInt(btn.dataset.count);
    sessionStorage.setItem('selectedPlayers', selectedPlayers);
    difficultySection.hidden = false;
  });
});

diffButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    diffButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    questionsPerPlayer = parseInt(btn.dataset.count);
    sessionStorage.setItem('questionsPerPlayer', questionsPerPlayer);
  });
});

startBtn.addEventListener('click', () => {
  if (selectedPlayers === null) {
    alert('Please select the number of players!');
  }
});
