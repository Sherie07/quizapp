
const quizData = [
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Model", "Digital Ordered Map"],
        answer: "Document Object Model"
    },
    {
        question: "Which keyword declares a constant variable?",
        options: ["var", "let", "const"],
        answer: "const"
    },
    {
        question: "What does JSON stand for?",
        options: ["JavaScript Object Notation", "Java Standard Output Notation", "Java Source Object Name"],
        answer: "JavaScript Object Notation"
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google"],
        answer: "Netscape"
    },
    {
        question: "Which symbol is used for single-line comments?",
        options: ["<!-- -->", "//", "/* */"],
        answer: "//"
    },
    {
        question: "Which method prints output in the browser console?",
        options: ["console.log()", "print()", "document.write()"],
        answer: "console.log()"
    },
    {
        question: "Which of these is NOT a primitive data type?",
        options: ["String", "Boolean", "Object"],
        answer: "Object"
    },
    {
        question: "What is the result of typeof 'Hello'?",
        options: ["text", "string", "character"],
        answer: "string"
    },
    {
        question: "Which operator checks both value and data type?",
        options: ["==", "===", "="],
        answer: "==="
    },
    {
        question: "What is the output of 5 + '5'?",
        options: ["10", "55", "Error"],
        answer: "55"
    },
    {
        question: "Which loop executes at least once?",
        options: ["for", "while", "do...while"],
        answer: "do...while"
    },
    {
        question: "Which keyword is used to define a function?",
        options: ["function", "define", "func"],
        answer: "function"
    },
    {
        question: "What does NaN stand for?",
        options: ["Not a Number", "New and Null", "Negative Number"],
        answer: "Not a Number"
    },
    {
        question: "Which method converts a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()"],
        answer: "JSON.parse()"
    },
    {
        question: "Which method converts a JavaScript object into a JSON string?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.object()"],
        answer: "JSON.stringify()"
    },
    {
        question: "What is the index of the first element in an array?",
        options: ["0", "1", "-1"],
        answer: "0"
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["pop()", "push()", "shift()"],
        answer: "push()"
    },
    {
        question: "Which method removes the last element of an array?",
        options: ["pop()", "push()", "unshift()"],
        answer: "pop()"
    },
    {
        question: "Which method adds an element to the beginning of an array?",
        options: ["push()", "pop()", "unshift()"],
        answer: "unshift()"
    },
    {
        question: "Which method creates a new array by transforming elements?",
        options: ["map()", "filter()", "forEach()"],
        answer: "map()"
    },
    {
        question: "Which method returns elements that match a condition?",
        options: ["map()", "filter()", "reduce()"],
        answer: "filter()"
    },
    {
        question: "Which method executes a function for each array element?",
        options: ["forEach()", "find()", "join()"],
        answer: "forEach()"
    },
    {
        question: "What does the spread operator look like?",
        options: ["...", "***", "&&"],
        answer: "..."
    },
    {
        question: "Which keyword handles errors in JavaScript?",
        options: ["try...catch", "if...else", "switch"],
        answer: "try...catch"
    },
    {
        question: "What is an arrow function?",
        options: ["A function using =>", "A function using ->", "A function using =="],
        answer: "A function using =>"
    },
    {
        question: "What does addEventListener() do?",
        options: ["Adds CSS", "Attaches an event handler", "Creates an HTML element"],
        answer: "Attaches an event handler"
    },
    {
        question: "Which method selects an element using its ID?",
        options: ["getElementById()", "querySelectorAll()", "getElementsByClassName()"],
        answer: "getElementById()"
    },
    {
        question: "What does setTimeout() do?",
        options: ["Repeats code forever", "Executes code after a delay", "Stops JavaScript"],
        answer: "Executes code after a delay"
    },
    {
        question: "What is a Promise used for?",
        options: ["Handling asynchronous operations", "Styling HTML", "Declaring variables"],
        answer: "Handling asynchronous operations"
    },
    {
        question: "Which keyword is used to wait for a Promise?",
        options: ["wait", "async", "await"],
        answer: "await"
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
