// Test 3 requirement: Game uses arrays and objects for questions
const questions = [
  {
    question: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "High Text Markdown Language",
      "Hyper Loop Machine",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which language adds interactivity to a webpage?",
    choices: ["CSS", "HTML", "JavaScript"],
    answer: "JavaScript",
  },
];

let currentQuestionIndex = 0;
// Test 4 requirement: Script includes score tracking
let score = 0;

const questionElement = document.getElementById("question");
const choicesElement = document.getElementById("choices");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");

// Test 2 requirement: Game logic uses JavaScript functions
function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  choicesElement.innerHTML = "";

  currentQuestion.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.addEventListener("click", () => checkAnswer(choice));
    choicesElement.appendChild(button);
  });
}

function checkAnswer(selectedChoice) {
  const currentQuestion = questions[currentQuestionIndex];

  // Test 4 requirement: Feedback logic using correct/wrong keywords
  if (selectedChoice === currentQuestion.answer) {
    score++;
    scoreElement.textContent = score;
    feedbackElement.textContent = "Correct answer!";
    feedbackElement.style.color = "green";
  } else {
    feedbackElement.textContent = "Wrong answer!";
    feedbackElement.style.color = "red";
  }

  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    setTimeout(loadQuestion, 1000);
  } else {
    questionElement.textContent = "Game Over!";
    choicesElement.innerHTML = "";
  }
}

// Start the game
loadQuestion();
