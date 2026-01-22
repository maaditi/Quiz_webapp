const quiz = [
  {
    question: "What does OOP stand for?",
    options: [
      "Object Oriented Programming",
      "Open Object Protocol",
      "Ordered Output Process",
      "Object Operation Program"
    ],
    correct: 0
  },
  {
    question: "Which is NOT an OOP concept?",
    options: [
      "Encapsulation",
      "Inheritance",
      "Compilation",
      "Polymorphism"
    ],
    correct: 2
  },
  {
    question: "Which keyword is used to create object in Java?",
    options: ["class", "new", "this", "static"],
    correct: 1
  },
  {
    question: "Encapsulation means?",
    options: [
      "Binding data and methods",
      "Using many classes",
      "Writing many objects",
      "Hiding all code"
    ],
    correct: 0
  }
];

let index = 0;
let score = 0;

const main = document.querySelector(".main");
const quizBox = document.querySelector(".quiz");
const resultBox = document.querySelector(".result");

const startBtn = document.querySelector(".start");
const question = document.querySelector(".quiz .que");
const optionsBox = document.querySelector(".options-container");

const progressText = document.querySelector(".progress-text");
const progressBar = document.querySelector(".progress-bar");

const marks = document.querySelector(".marksscored");
const grade = document.querySelector(".grade");

startBtn.onclick = function () {
  main.classList.add("hidden");
  quizBox.classList.remove("hidden");
  showQuestion();
};

function showQuestion() {
  if (index === quiz.length) {
    showResult();
    return;
  }

  question.innerText = quiz[index].question;
  optionsBox.innerHTML = "";

  for (let i = 0; i < quiz[index].options.length; i++) {
    let btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = quiz[index].options[i];

    btn.onclick = function () {
      if (i === quiz[index].correct) {
        score++;
      }
      index++;
      updateProgress();
      showQuestion();
    };

    optionsBox.appendChild(btn);
  }
}

function updateProgress() {
  let percent = (index / quiz.length) * 100;
  progressText.innerText = Math.round(percent) + "%";
  progressBar.style.width = percent + "%";
}

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");

  marks.innerText = score + " / " + quiz.length;

  if (score === quiz.length) grade.innerText = "A+";
  else if (score >= 3) grade.innerText = "A";
  else if (score >= 2) grade.innerText = "B";
  else grade.innerText = "F";
}
