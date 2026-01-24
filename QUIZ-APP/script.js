var questions = [
  {
    question: "Hyper Text Markup Language Stands For?",
    choices: ["JQuery", "XHTML", "CSS", "HTML"],
    answer: "HTML",
  },
  {
    question: "Cascading Style Sheets Stands For?",
    choices: ["HTML", "JQUERY", "CSS", "XML"],
    answer: "CSS",
  },
  {
    question: "Which is a JavsScript Framework/Library?",
    choices: ["React", "Laravel", "Django", "Sass"],
    answer: "React",
  },
  {
    question: "Which is a backend Language?",
    choices: ["PHP", "HTML", "React", "All"],
    answer: "PHP",
  },
  {
    question: "Which is best for Artificial Intelligence?",
    choices: ["React", "Laravel", "Python", "Sass"],
    answer: "Python",
  },
];

var currentIndex = 0;
var score = 0;
//var seconds = 60;

function displayQuiz() {
  if (currentIndex < questions.length) {
    var disQuestions = questions[currentIndex];
    var questionStructure = document.getElementById("question");
    questionStructure.innerHTML = disQuestions.question;

    for (let i = 0; i < disQuestions.choices.length; i++) {
      let buttonList = document.getElementById("btn" + i);
      buttonList.innerText = disQuestions.choices[i];
      buttonList.onclick = function () {
        showAnswer(questions[currentIndex].choices[i]);
        //seconds = 60;
      };
    }

    var progressed = document.getElementById("progress");
    progressed.innerHTML =
      "question" + (currentIndex + 1) + "of" + questions.length;
  } else {
    var performance = document.createElement("p");
    performance.innerHTML = "you want see your scores";
  }
}
function showAnswer(answer) {
  if (questions[currentIndex].answer == answer) {
    score++;
  }
  currentIndex++;
  console.log(score);
  console.log(currentIndex);
  displayQuiz();
}

var timer = setInterval(() => {
  var countDown = document.getElementById("count-down");
  if (seconds < 0) {
    clearInterval(timer);
  } else {
    countDown.innerHTML = +seconds-- + "seconds";
  }
}, 1000);

displayQuiz();
