const TOTAL_TIME = 15;

const timerText = document.getElementById('timerText');
const timerBarFill = document.getElementById('timerBarFill');
const questionText = document.getElementById('questionText');
const answersGrid = document.getElementById('answersGrid');
const submitBtn = document.getElementById('submitBtn');
const bannerPlayerName = document.getElementById('bannerPlayerName');
const answerBtns = answersGrid.querySelectorAll('.answer-btn');

const quizQuestions = ssGetJSON('quizQuestions', []);
const currentTurnIndex = ssGetInt('currentTurnIndex', 0);
const scores = ssGetJSON('scores', {});
const playerAnswers = ssGetJSON('playerAnswers', []);

const turn = quizQuestions[currentTurnIndex];
const playerIndex = turn.playerIndex;

// Set banner
bannerPlayerName.textContent = 'Player ' + (playerIndex + 1);
bannerPlayerName.className = 'player-color--' + playerIndex;

// Set question and answers
questionText.textContent = turn.question;
answerBtns.forEach((btn, i) => {
  btn.textContent = turn.answers[i];
});

let selectedAnswer = null;
let timeLeft = TOTAL_TIME;

// Timer
const timerInterval = setInterval(() => {
  timeLeft--;
  timerText.textContent = timeLeft;
  timerBarFill.style.width = (timeLeft / TOTAL_TIME * 100) + '%';

  if (timeLeft <= 5) {
    timerBarFill.classList.remove('timer-warning');
    timerBarFill.classList.add('timer-urgent');
  } else if (timeLeft <= 10) {
    timerBarFill.classList.add('timer-warning');
  }

  if (timeLeft <= 0) {
    clearInterval(timerInterval);
    submitAnswer();
  }
}, 1000);

// Answer selection
answerBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    answerBtns.forEach(b => {
      b.className = 'answer-btn';
    });
    btn.classList.add('answer-selected--p' + playerIndex);
    selectedAnswer = btn.textContent;
    submitBtn.disabled = false;
  });
});

// Submit
submitBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  submitAnswer();
});

function submitAnswer() {
  submitBtn.disabled = true;
  answerBtns.forEach(b => b.disabled = true);

  const wasCorrect = selectedAnswer !== null && selectedAnswer === turn.correctAnswer;

  if (wasCorrect) {
    scores[String(playerIndex)] = (scores[String(playerIndex)] || 0) + 10;
  }

  playerAnswers.push({
    turnIndex: currentTurnIndex,
    playerIndex,
    selectedAnswer,
    correctAnswer: turn.correctAnswer,
    wasCorrect
  });

  const nextTurnIndex = currentTurnIndex + 1;

  sessionStorage.setItem('scores', JSON.stringify(scores));
  sessionStorage.setItem('playerAnswers', JSON.stringify(playerAnswers));
  sessionStorage.setItem('currentTurnIndex', String(nextTurnIndex));

  if (nextTurnIndex >= quizQuestions.length) {
    document.location = 'results.html';
  } else {
    const nextPlayerIndex = quizQuestions[nextTurnIndex].playerIndex;
    sessionStorage.setItem('currentReadyPlayer', String(nextPlayerIndex));
    document.location = 'readiness.html';
  }
}
