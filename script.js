const questions = [
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language","High Text Machine Language","Hyperlinks and Text Markup Language","Home Tool Markup Language"], answer: 0 },
  { q: "Which CSS property changes the text colour?", options: ["font-style","text-color","color","background"], answer: 2 },
  { q: "Which keyword declares a block-scoped variable in JavaScript?", options: ["var","let","define","int"], answer: 1 },
  { q: "Which method adds an element to the end of an array?", options: ["push()","pop()","shift()","unshift()"], answer: 0 },
  { q: "What does DOM stand for?", options: ["Data Object Model","Document Object Model","Digital Order Mapping","Display Object Method"], answer: 1 },
  { q: "Which Git command uploads commits to GitHub?", options: ["git clone","git commit","git push","git init"], answer: 2 },
  { q: "Which AWS service is used to host a static website?", options: ["Amazon S3","Amazon RDS","AWS Lambda","Amazon VPC"], answer: 0 },
  { q: "Which AWS service provides virtual servers?", options: ["Amazon S3","Amazon EC2","Amazon SNS","Amazon IAM"], answer: 1 },
  { q: "Which operator checks equal value AND type in JavaScript?", options: ["==","=","===","!="], answer: 2 },
  { q: "Which AWS service is a managed relational database?", options: ["DynamoDB","CloudFront","Route 53","RDS"], answer: 3 }
];

let current = 0, score = 0;
const answers = new Array(questions.length).fill(null); // stores chosen option index

const $ = id => document.getElementById(id);
const startScreen = $("start-screen"), quizScreen = $("quiz-screen"), resultScreen = $("result-screen");

function show(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.hidden = s !== screen);
}

function render() {
  const item = questions[current];
  $("progress-text").textContent = `Question ${current + 1} of ${questions.length}`;
  $("score-live").textContent = `Score: ${score}`;
  $("bar-fill").style.width = `${(current / questions.length) * 100}%`;
  $("question").textContent = item.q;
  $("options").innerHTML = "";
  item.options.forEach((text, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.textContent = text;
    btn.addEventListener("click", () => choose(i));
    li.appendChild(btn);
    $("options").appendChild(li);
  });
  if (answers[current] !== null) showFeedback(answers[current]);
  else { $("feedback").textContent = ""; $("feedback").className = "feedback"; }
  $("prev-btn").disabled = current === 0;
  $("next-btn").disabled = answers[current] === null;
  $("next-btn").textContent = current === questions.length - 1 ? "Finish" : "Next";
}

function choose(i) {
  if (answers[current] !== null) return;
  answers[current] = i;
  if (i === questions[current].answer) score++;
  $("score-live").textContent = `Score: ${score}`;
  showFeedback(i);
  $("next-btn").disabled = false;
}

function showFeedback(chosen) {
  const correct = questions[current].answer;
  document.querySelectorAll(".opt").forEach((b, i) => {
    b.disabled = true;
    if (i === correct) b.classList.add("correct");
    else if (i === chosen) b.classList.add("wrong");
  });
  const fb = $("feedback");
  if (chosen === correct) { fb.textContent = "✔ Correct!"; fb.className = "feedback ok"; }
  else { fb.textContent = "✘ Incorrect. Correct answer: " + questions[current].options[correct]; fb.className = "feedback bad"; }
}

function finish() {
  $("final-score").textContent = `${score} / ${questions.length}`;
  const pct = score / questions.length;
  $("result-msg").textContent = pct >= 0.8 ? "Excellent work!" : pct >= 0.5 ? "Good job, keep practising!" : "Keep learning and try again!";
  show(resultScreen);
}

function restart() {
  current = 0; score = 0; answers.fill(null);
  show(quizScreen); render();
}

$("start-btn").addEventListener("click", restart);
$("restart-btn").addEventListener("click", restart);
$("prev-btn").addEventListener("click", () => { if (current > 0) { current--; render(); } });
$("next-btn").addEventListener("click", () => {
  if (current < questions.length - 1) { current++; render(); } else finish();
});
