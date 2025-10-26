const quizQuestions = [
  {question: "The simplest hydrocarbon is _____.", options: ["Methane", "Ethane", "Propane", "Butane"], answer: "Methane"},
  {question: "Hydrocarbons containing only single bonds are called _____.", options: ["Alkenes", "Alkynes", "Alkanes", "Aromatics"], answer: "Alkanes"},
  {question: "The molecular formula of ethane is _____.", options: ["CH4", "C2H6", "C2H4", "C3H8"], answer: "C2H6"},
  {question: "Hydrocarbons with a triple bond are called _____.", options: ["Alkanes", "Alkenes", "Alkynes", "Aromatics"], answer: "Alkynes"},
  {question: "Which of the following is an unsaturated hydrocarbon?", options: ["Methane", "Ethane", "Ethene", "Propane"], answer: "Ethene"}
];

const guessData = [
  {structure: "   H\n   |\nH–C–H\n   |\n   H", answer: "methane"},
  {structure: "H   H\n|   |\nC–C\n|   |\nH   H", answer: "ethane"},
  {structure: "H   H\n|   |\nC=C\n|   |\nH   H", answer: "ethene"},
  {structure: "H–C≡C–H", answer: "ethyne"},
  {structure: "H   H   H\n|   |   |\nC–C–C\n|   |   |\nH   H   H", answer: "propane"}
];

let quizIndex = 0, guessIndex = 0, score = 0;

function showMenu() {
  document.querySelectorAll('.menu, .quiz, .guess, .result').forEach(el => el.style.display = 'none');
  document.querySelector('.menu').style.display = 'block';
}

function startQuiz() {
  score = 0;
  quizIndex = 0;
  shuffleArray(quizQuestions);
  document.querySelectorAll('.menu, .guess, .result').forEach(el => el.style.display = 'none');
  document.querySelector('.quiz').style.display = 'block';
  loadQuizQuestion();
}

function loadQuizQuestion() {
  if (quizIndex < quizQuestions.length) {
    const q = quizQuestions[quizIndex];
    document.querySelector('.question').innerText = q.question;
    const optionsDiv = document.querySelector('.options');
    optionsDiv.innerHTML = "";
    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.onclick = () => checkQuiz(opt);
      optionsDiv.appendChild(btn);
    });
    document.querySelector('.score').innerText = `Score: ${score}`;
  } else {
    showResult();
  }
}

function checkQuiz(choice) {
  if (choice === quizQuestions[quizIndex].answer) {
    alert("✅ Correct!");
    score++;
  } else {
    alert("❌ Wrong! Correct: " + quizQuestions[quizIndex].answer);
  }
  quizIndex++;
  loadQuizQuestion();
}

function startGuess() {
  score = 0;
  guessIndex = 0;
  shuffleArray(guessData);
  document.querySelectorAll('.menu, .quiz, .result').forEach(el => el.style.display = 'none');
  document.querySelector('.guess').style.display = 'block';
  loadGuess();
}

function loadGuess() {
  if (guessIndex < guessData.length) {
    const h = guessData[guessIndex];
    document.querySelector('.structure').innerHTML = `<pre>${h.structure}</pre>`;
    document.querySelector('#guessInput').value = "";
    document.querySelector('.score').innerText = `Score: ${score}`;
  } else {
    showResult();
  }
}

function checkGuess() {
  const input = document.querySelector('#guessInput').value.toLowerCase().trim();
  if (input === guessData[guessIndex].answer) {
    alert("✅ Correct!");
    score++;
  } else {
    alert("❌ Wrong! It was " + guessData[guessIndex].answer);
  }
  guessIndex++;
  loadGuess();
}

function showResult() {
  document.querySelectorAll('.menu, .quiz, .guess').forEach(el => el.style.display = 'none');
  document.querySelector('.result').style.display = 'block';
  document.querySelector('.finalScore').innerText = `Your Final Score: ${score}`;
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

showMenu();
