const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the color of apple?",
    answers: [
      { text: "Black", correct: false },
      { text: "Brown", correct: false },
      { text: "Red", correct: true },
      { text: "Pink", correct: false },
    ],
  },
  {
    question: "How many alphabets are in English language?",
    answers: [
      { text: 23, correct: false },
      { text: 29, correct: false },
      { text: 26, correct: true },
      { text: 260, correct: false },
    ],
  },
  {
    question: "Which planet is knowns as the red planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false },
    ],
  },
  {
    question: "Taj mahal is located in which city?",
    answers: [
      { text: "Agra", correct: true },
      { text: "Vishakaptnam", correct: false },
      { text: "Mumbai", correct: false },
      { text: "Bengaluru", correct: false },
    ],
  },
  {
    question: "Which is the only country in the world that is both an island and a continent?",
    answers: [
      { text: "Asia", correct: false },
      { text: "Australia", correct: true },
      { text: "India", correct: false },
      { text: "Africa", correct: false },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listener

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
function startQuiz() {
  currentQuestionIndex = 0;
  scoreSpan.textContent = 0;
    score = 0; 
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}
function showQuestion() {
  answerDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    // correct answer dataset : to store custom data . it is a button property we can use with anything not onluy with button
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}
function selectAnswer(event) {
  // if the button is disabled or not
  if (answerDisabled) return;
  answerDisabled = true;
  const selectButton = event.target;
  const isCorrect = selectButton.dataset.correct == "true";
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else {
      button.classList.add("incorrect");
    }
  });
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    // check if there are more questions or the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}
 function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage == 100) {
      resultMessage.textContent = "You are really a great genius!!!!";
    } else if (percentage >= 80) {
      resultMessage.textContent = "Great job! You know your stuff";
    } else if (percentage >= 60) {
      resultMessage.textContent = " Good effort! keep learning";
    } else if (percentage >= 40) {
      resultMessage.textContent = "Not too bad! Try to improve!";
    } else {
      resultMessage.textContent = "Keep learning!";
    }
  }
function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
