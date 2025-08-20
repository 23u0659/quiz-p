// ====== Quiz Data ======
const quizData = [
  {
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Jupiter", "Saturn", "Mars"],
    answer: "Jupiter",
  },
  {
    question: "Who developed the theory of relativity?",
    options: ["Isaac Newton", "Nikola Tesla", "Albert Einstein", "Galileo"],
    answer: "Albert Einstein",
  },
  {
    question: "What is the capital of Japan?",
    options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
    answer: "Tokyo",
  },
  {
    question: "Which language is used to build Android apps?",
    options: ["Python", "Java", "C++", "Swift"],
    answer: "Java",
  },
];

// ====== Elements ======
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const counterEl = document.getElementById("counter");

let current = 0;
let score = 0;
let selected = null;

// Render one question
function renderQuestion() {
  const q = quizData[current];

  // header helpers
  counterEl.textContent = `Question ${current + 1} / ${quizData.length}`;
  progressBar.style.width = `${((current) / quizData.length) * 100}%`;

  // body
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  selected = null;
  nextBtn.disabled = true;
  nextBtn.textContent = current === quizData.length - 1 ? "Submit" : "Next";

  q.options.forEach((opt) => {
    const li = document.createElement("li");
    li.className = "option";
    li.textContent = opt;
    li.setAttribute("tabindex", "0");

    li.onclick = () => selectOption(li, opt);
    li.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectOption(li, opt);
      }
    };

    optionsEl.appendChild(li);
  });
}

function selectOption(element, value) {
  document.querySelectorAll(".option").forEach((el) => el.classList.remove("selected"));
  element.classList.add("selected");
  selected = value;
  nextBtn.disabled = false;
}

nextBtn.onclick = () => {
  if (selected === null) return;

  // check and show immediate feedback
  const correctAnswer = quizData[current].answer;
  document.querySelectorAll(".option").forEach((el) => {
    const isCorrect = el.textContent === correctAnswer;
    const isChosen = el.classList.contains("selected");
    el.classList.remove("selected");
    if (isChosen && isCorrect) score++;
    el.classList.add(isCorrect ? "correct" : (isChosen ? "wrong" : ""));
  });

  // brief delay then move on
  nextBtn.disabled = true;
  setTimeout(() => {
    current++;
    if (current < quizData.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 600);
};

function showResult() {
  progressBar.style.width = "100%";
  const total = quizData.length;

  const html = `
    <div class="result">
      <h2>🎉 Quiz Completed</h2>
      <p class="score-badge">Score: ${score} / ${total}</p>
      <p>${score === total ? "Perfect! 🏆" :
          score >= Math.ceil(total * 0.6) ? "Great job! 👍" :
          "Keep practicing! 📚"}</p>
      <div class="actions">
        <button class="secondary" id="reviewBtn">Review Questions</button>
        <button id="restartBtn">Restart</button>
      </div>
    </div>
  `;

  const card = document.querySelector(".quiz-card");
  card.innerHTML = `
    <header class="quiz-header">
      <h1>Quiz Game</h1>
      <div class="progress"><div class="progress-bar" style="width:100%"></div></div>
      <div class="counter">Finished</div>
    </header>
    ${html}
  `;

  document.getElementById("restartBtn").onclick = () => location.reload();
  document.getElementById("reviewBtn").onclick = showReview;
}

function showReview() {
  const card = document.querySelector(".quiz-card");
  let list = "";
  quizData.forEach((q, i) => {
    list += `
      <li class="option ${q.answer ? "correct" : ""}">
        <strong>Q${i + 1}:</strong> ${q.question}<br/>
        <em>Answer:</em> ${q.answer}
      </li>`;
  });

  card.innerHTML = `
    <header class="quiz-header">
      <h1>Quiz Game</h1>
      <div class="progress"><div class="progress-bar" style="width:100%"></div></div>
      <div class="counter">Review</div>
    </header>
    <section class="quiz-body">
      <ul class="options" style="margin-top:8px">${list}</ul>
    </section>
    <footer class="quiz-footer">
      <button id="restartBtn">Restart</button>
    </footer>
  `;

  document.getElementById("restartBtn").onclick = () => location.reload();
}

// Init
renderQuestion();
