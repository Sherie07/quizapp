
const quizData = [
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Model",
            "Digital Ordered Map"
        ],
        answer: "Document Object Model"
    },
    {
        question: "Which keyword declares a constant variable in JavaScript?",
        options: ["var", "let", "const"],
        answer: "const"
    },
    {
        question: "What does JSON stand for?",
        options: [
            "JavaScript Object Notation",
            "Java Standard Output Notation",
            "Java Source Object Name"
        ],
        answer: "JavaScript Object Notation"
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

const questionElement = document.getElementById("question");
const optionElement = document.getElementById("options");
const progressElement = document.getElementById("progress");
const nextButton = document.getElementById("nxt-btn");

const quizContainer = document.getElementById("quiz-container");
const reviewContainer = document.getElementById("review-container");
const reviewList = document.getElementById("review-list");
const leaderboardContainer = document.getElementById("leaderboard-container");

function loadQuestion() {

    const current = quizData[currentQuestion];

    questionElement.textContent = current.question;

    optionElement.innerHTML = "";

    current.options.forEach(function(option) {

        const li = document.createElement("li");

        li.textContent = option;

        li.addEventListener("click", function() {

            userAnswers[currentQuestion] = option;

            document.querySelectorAll("#options li").forEach(item => {
                item.style.background = "#eee";
            });

            li.style.background = "#a5d6a7";

            nextButton.disabled = false;

        });

        optionElement.appendChild(li);

    });

    progressElement.style.width =
        ((currentQuestion + 1) / quizData.length) * 100 + "%";

    nextButton.disabled = true;
}

nextButton.addEventListener("click", function() {

    if (userAnswers[currentQuestion] === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showReview();
    }

});

function showReview() {

    quizContainer.style.display = "none";
    reviewContainer.style.display = "block";

    quizData.forEach(function(question, index) {

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${question.question}</strong><br>
            Your Answer: ${userAnswers[index] || "Not answered"}<br>
            Correct Answer: ${question.answer}
        `;

        reviewList.appendChild(li);

    });

    const result = document.createElement("h3");
    result.textContent = `Your Score: ${score}/${quizData.length}`;

    reviewContainer.insertBefore(result, reviewList);

}

document.getElementById("restart-btn").addEventListener("click", function() {

    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    reviewList.innerHTML = "";

    const oldResult = reviewContainer.querySelector("h3");

    if (oldResult) {
        oldResult.remove();
    }

    reviewContainer.style.display = "none";
    quizContainer.style.display = "block";

    loadQuestion();

});

loadQuestion();
