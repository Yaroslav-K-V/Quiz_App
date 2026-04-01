const winnerAnnouncement = document.getElementById('winnerAnnouncement');
const leaderboardEl = document.getElementById('leaderboard');
const newGameBtn = document.getElementById('newGameBtn');
const reviewBtn = document.getElementById('reviewBtn');
const reviewPanel = document.getElementById('reviewPanel');

const scores = ssGetJSON('scores', {});
const quizQuestions = ssGetJSON('quizQuestions', []);
const playerAnswers = ssGetJSON('playerAnswers', []);
const selectedPlayers = ssGetInt('selectedPlayers', 1);

// Build sorted leaderboard
const entries = Array.from({ length: selectedPlayers }, (_, i) => ({
  playerIndex: i,
  score: scores[String(i)] || 0
})).sort((a, b) => b.score - a.score);


const maxScore = entries[0].score;
const winners = entries.filter(e => e.score === maxScore);

// Winner announcement
winnerAnnouncement.innerHTML = winners.length === 1
  ? playerTag(winners[0].playerIndex) + ' wins!'
  : 'Tie! ' + winners.map(w => playerTag(w.playerIndex)).join(' & ') + ' win!';

// Leaderboard
const medals = ['🥇', '🥈', '🥉'];
entries.forEach((entry, rank) => {
  const li = document.createElement('li');
  li.innerHTML =
    `<span>${medals[rank] ?? (rank + 1) + '.'} ${playerTag(entry.playerIndex)}</span>` +
    `<span>${entry.score} pts</span>`;
  leaderboardEl.appendChild(li);
});

// New Game
newGameBtn.addEventListener('click', () => {
  sessionStorage.clear();
  document.location = 'index.html';
});


// Review toggle
reviewBtn.addEventListener('click', () => {
  if (reviewPanel.hidden) {
    buildReview();
    reviewPanel.hidden = false;
    reviewBtn.textContent = 'Hide Review';
  } else {
    reviewPanel.hidden = true;
    reviewBtn.textContent = 'Review';
  }
});


function buildReview() {
  reviewPanel.innerHTML = '';

  quizQuestions.forEach((turn, i) => {
    const record = playerAnswers.find(a => a.turnIndex === i);
    const playerChoice = record ? record.selectedAnswer : null;
    const wasCorrect = record ? record.wasCorrect : false;

    const item = document.createElement('div');
    item.className = 'review-item';

    const qLabel = document.createElement('div');
    qLabel.className = 'review-question-text';
    qLabel.textContent = 'Q' + (i + 1) + ' (Player ' + (turn.playerIndex + 1) + '): ' + turn.question;
    item.appendChild(qLabel);

    const grid = document.createElement('div');
    grid.className = 'review-answers-grid';

    turn.answers.forEach(answer => {
      const btn = document.createElement('div');
      btn.className = 'review-answer-btn';
      btn.textContent = answer;


      const isCorrect = answer === turn.correctAnswer;
      const isChosen = answer === playerChoice;

      if (isCorrect) {
        btn.classList.add('review-correct');
      } else if (isChosen && !wasCorrect) {
        btn.classList.add('review-choice--p' + turn.playerIndex);
      }

      grid.appendChild(btn);
    });

    item.appendChild(grid);

    
    const meta = document.createElement('div');
    meta.className = 'review-meta';
    meta.innerHTML = playerChoice === null
      ? `${playerTag(turn.playerIndex)} did not answer`
      : `${playerTag(turn.playerIndex)} answered: "${playerChoice}" — ${wasCorrect ? '✓ Correct' : '✗ Wrong'}`;
    item.appendChild(meta);

    reviewPanel.appendChild(item);
  });
}
