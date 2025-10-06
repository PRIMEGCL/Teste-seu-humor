const startButton = document.getElementById('start-btn');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn');
const questionContainer = document.getElementById('quiz-container');
const startScreen = document.getElementById('start-screen');
const resultContainer = document.getElementById('result-container');
const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const scoreText = document.getElementById('score');
const currentQuestionEl = document.getElementById('current');

let shuffledQuestions, currentQuestionIndex, score;

const questions = [
  { question: "Como você se sente ao acordar hoje?", answers: [{ text: "Animado", value: 3 }, { text: "Neutro", value: 2 }, { text: "Cansado", value: 1 }, { text: "Triste", value: 0 }] },
  { question: "Qual atividade você prefere agora?", answers: [{ text: "Ouvir música", value: 3 }, { text: "Estudar/Trabalhar", value: 2 }, { text: "Dormir", value: 1 }, { text: "Ficar sozinho e triste", value: 0 }] },
  { question: "Como está sua energia hoje?", answers: [{ text: "Alta", value: 3 }, { text: "Normal", value: 2 }, { text: "Baixa", value: 1 }, { text: "Zero", value: 0 }] },
  { question: "Como você descreveria seu humor?", answers: [{ text: "Feliz", value: 3 }, { text: "Tranquilo", value: 2 }, { text: "Estressado", value: 1 }, { text: "Triste", value: 0 }] },
  { question: "Quer fazer algo social hoje?", answers: [{ text: "Sim, com amigos", value: 3 }, { text: "Talvez sozinho", value: 2 }, { text: "Não, quero ficar sozinho", value: 1 }, { text: "Evitar todo mundo", value: 0 }] },
  { question: "Qual bebida você escolheria agora?", answers: [{ text: "Café", value: 3 }, { text: "Suco", value: 2 }, { text: "Água", value: 1 }, { text: "Nenhuma", value: 0 }] },
  { question: "Como está sua disposição para exercícios?", answers: [{ text: "Malhando com vontade", value: 3 }, { text: "Caminhada leve", value: 2 }, { text: "Ficar no sofá", value: 1 }, { text: "Sem energia nenhuma", value: 0 }] },
  { question: "Qual cor representa seu humor agora?", answers: [{ text: "Amarelo", value: 3 }, { text: "Azul", value: 2 }, { text: "Cinza", value: 1 }, { text: "Preto", value: 0 }] },
  { question: "Se fosse uma música, seria:", answers: [{ text: "Pop animado", value: 3 }, { text: "Lo-fi tranquilo", value: 2 }, { text: "Rock pesado", value: 1 }, { text: "Triste e lenta", value: 0 }] },
  { question: "Se você fosse um animal agora, seria:", answers: [{ text: "Golfinho brincalhão", value: 3 }, { text: "Gato preguiçoso", value: 2 }, { text: "Cavalo estressado", value: 1 }, { text: "Tartaruga triste", value: 0 }] },
];

startButton.addEventListener('click', startQuiz);
nextButton.addEventListener('click', () => {
  currentQuestionIndex++;
  setNextQuestion();
});
restartButton.addEventListener('click', () => {
  resultContainer.classList.add('hide');
  startScreen.classList.remove('hide');
  score = 0;
  document.body.className = '';
});

function startQuiz() {
  startScreen.classList.add('hide');
  questionContainer.classList.remove('hide');
  shuffledQuestions = questions.sort(() => Math.random() - 0.5);
  currentQuestionIndex = 0;
  score = 0;
  setNextQuestion();
}

function setNextQuestion() {
  resetState();
  showQuestion(shuffledQuestions[currentQuestionIndex]);
  currentQuestionEl.innerText = currentQuestionIndex + 1;
  document.getElementById('total').innerText = questions.length;
}

function showQuestion(question) {
  questionElement.innerText = question.question;
  question.answers.forEach(answer => {
    const button = document.createElement('button');
    button.innerText = answer.text;
    button.classList.add('btn');
    button.addEventListener('click', () => selectAnswer(answer.value));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add('hide');
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(value) {
  score += value;
  Array.from(answerButtons.children).forEach(button => button.disabled = true);

  if (currentQuestionIndex < shuffledQuestions.length - 1) {
    nextButton.classList.remove('hide');
  } else {
    showResult();
  }
}

function showResult() {
  questionContainer.classList.add('hide');
  resultContainer.classList.remove('hide');

  let mood = "";
  document.body.className = '';

  if (score >= 25) {
    mood = "Super Animado 😄";
    document.body.classList.add('mood-happy');
  } else if (score >= 18) {
    mood = "Feliz 🙂";
    document.body.classList.add('mood-calm');
  } else if (score >= 10) {
    mood = "Neutro 😐";
    document.body.classList.add('mood-tired');
  } else {
    mood = "Triste 😔";
    document.body.classList.add('mood-sad');
  }

  scoreText.innerText = `Seu humor hoje é: ${mood}`;
}
