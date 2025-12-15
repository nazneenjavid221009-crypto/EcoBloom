const app = document.getElementById("app");
if (step < questions.length) showQuestion();
else showTreeScreen();
}


function showTreeScreen() {
const finalScore = Math.min(100, score);
let treeClass = "low";
let treeEmoji = "🌱";


if (finalScore > 35) { treeClass = "medium"; treeEmoji = "🌿"; }
if (finalScore > 70) { treeClass = "high"; treeEmoji = "🌳"; }


app.innerHTML = `
<div class="screen">
<div id="tree" class="${treeClass}">${treeEmoji}</div>
<h2>Eco Score: ${finalScore}/100</h2>
${finalScore < 70 ? "<p>Try reusable or recyclable alternatives.</p>" : "<p>Excellent eco choice!</p>"}
<button onclick="quizPrompt()">Continue</button>
</div>`;
}


function quizPrompt() {
app.innerHTML = `
<div class="screen">
<h2>Want a quick eco quiz?</h2>
<button onclick="startQuiz()">Yes</button>
<button onclick="endMessage()">No</button>
</div>`;
}


function startQuiz() {
quizIndex = 0;
quizScore = 0;
showQuizQuestion();
}


function showQuizQuestion() {
if (quizIndex >= 5) return showResults();


const q = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
let time = 8;


app.innerHTML = `
<div class="screen">
<div class="timer">${time}</div>
<h2>${q.q}</h2>
${q.options.map(o => `<button onclick="checkAnswer('${o}','${q.a}')">${o}</button>`).join("")}
</div>`;


timer = setInterval(() => {
time--;
document.querySelector('.timer').textContent = time;
if (time === 0) {
clearInterval(timer);
quizIndex++;
showQuizQuestion();
}
}, 1000);
}


function checkAnswer(selected, correct) {
clearInterval(timer);
if (selected === correct) quizScore++;
quizIndex++;
showQuizQuestion();
}


function showResults() {
app.innerHTML = `
<div class="screen">
<h2>Your Score: ${quizScore}/5</h2>
<p>${quizScore >= 4 ? "Planet Hero 🌍" : "Eco Learner 🌱"}</p>
<h3>Thank you for growing a greener future!</h3>
</div>`;
}


function endMessage() {
app.innerHTML = `
<div class="screen">
<h2>Small choices grow big forests 🌳</h2>
</div>`;
}


showQuestion();