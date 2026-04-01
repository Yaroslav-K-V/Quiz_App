const topicButtons = document.querySelectorAll('.topic-btn');
const startBtn = document.getElementById('startBtn');

let selectedTopic = sessionStorage.getItem('selectedTopic') || null;


// Restore topic selection
if (selectedTopic !== null) {
  topicButtons.forEach(b => {
    if (b.innerText.trim() === selectedTopic) b.classList.add('active');
  });
  startBtn.disabled = false;
}

topicButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    topicButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedTopic = btn.innerText.trim();
    sessionStorage.setItem('selectedTopic', selectedTopic);
    startBtn.disabled = false;
  });
});

startBtn.addEventListener('click', () => {
  const selectedPlayers = ssGetInt('selectedPlayers');
  const questionsPerPlayer = ssGetInt('questionsPerPlayer', 3);


  const topicMap = {
    'HTML/CSS/JS': [...QUIZ_DATA.HTML, ...QUIZ_DATA.CSS, ...QUIZ_DATA.JavaScript],
    'JS': [...QUIZ_DATA.JavaScript],
    'HTML/CSS': [...QUIZ_DATA.HTML, ...QUIZ_DATA.CSS]
  };

  const pool = shuffle(topicMap[selectedTopic]);
  const totalTurns = selectedPlayers * questionsPerPlayer;
  const quizQuestions = pool.slice(0, totalTurns).map((q, i) => ({
    playerIndex: i % selectedPlayers,
    question: q.Question,
    answers: shuffle([...q.Answers]),
    correctAnswer: q.CorrectAnswer
  }));

  sessionStorage.setItem('quizQuestions', JSON.stringify(quizQuestions));
  sessionStorage.setItem('currentTurnIndex', '0');
  sessionStorage.setItem('scores', JSON.stringify(Object.fromEntries(
    Array.from({ length: selectedPlayers }, (_, i) => [i, 0])
  )));
  sessionStorage.setItem('playerAnswers', JSON.stringify([]));
  sessionStorage.setItem('currentReadyPlayer', '0');
  document.location = 'readiness.html';
});
