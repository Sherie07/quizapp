const quizData = [
  { question: "What does `DOM` stand for?", options: ["Document Object Model", "Data Object Model", "Digital Ordered Map"], answer: "Document Object Model" },
    { question: "Which keyword declares a constant variable in JavaScript?", options: ["var", "let", "const"], answer: "const" },
    { question: "What does `JSON` stand for?", options: ["JavaScript Object Notation", "Java Standard Output Notation", "Java Source Object Name"], answer: "JavaScript Object Notation" }
  
];
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
const questionElement = document.getElementById("question");
const optionElement = document.getElementById("options");
const progressElement = document.getElementById("progress");
const nextButton = document.getElementById("next-btn");
const reviewConatiner = document.getElementById("review-container");
const reviewList = document.getElementById("review-list");
const leaderboardContainer = document.getElementById("leaderboard-container");
function loadQuestion() {
    const current = quizData[currentQuestion]
}