// DOM Elements
const startScreen = document.getElementById("startScreen");
const categoryScreen = document.getElementById("categoryScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");
const categoryBtns = document.querySelectorAll(".category-btn");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const homeBtn = document.getElementById("homeBtn");
const questionNumber = document.getElementById("questionNumber");
const question = document.getElementById("question");
const optionsContainer = document.getElementById("optionsContainer");
const scoreValue = document.getElementById("scoreValue");
const scorePercentage = document.getElementById("scorePercentage");
const resultMessage = document.getElementById("resultMessage");

// Quiz State
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;
let quizQuestions = [];
let selectedCategory = "";

// Start Quiz
startBtn.addEventListener("click", startQuiz);

function startQuiz() {
    startScreen.classList.add("hidden");
    categoryScreen.classList.remove("hidden");
}

// Category Selection
categoryBtns.forEach(btn => {
    btn.addEventListener("click", selectCategory);
});

function selectCategory(e) {
    const category = e.currentTarget.dataset.category;
    selectedCategory = category;

    // Remove active class from all buttons
    categoryBtns.forEach(btn => btn.classList.remove("active"));
    // Add active class to clicked button
    e.currentTarget.classList.add("active");

    // Set quiz questions based on category
    if (category === "javascript") {
        quizQuestions = javascriptQuestions;
    } else if (category === "css") {
        quizQuestions = cssQuestions;
    } else if (category === "html") {
        quizQuestions = htmlQuestions;
    }

    // Reset and start quiz
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    answered = false;

    setTimeout(() => {
        categoryScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");
        loadQuestion();
    }, 500);
}

// Back to start
backBtn.addEventListener("click", () => {
    categoryScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    categoryBtns.forEach(btn => btn.classList.remove("active"));
});

// Load Question
function loadQuestion() {
    answered = false;
    selectedAnswer = null;
    nextBtn.disabled = true;

    const current = quizQuestions[currentQuestion];
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
    question.textContent = current.question;

    optionsContainer.innerHTML = "";
    current.options.forEach((option, index) => {
        const optionElement = document.createElement("div");
        optionElement.className = "option";
        optionElement.textContent = option;
        optionElement.addEventListener("click", () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
}

// Select Option
function selectOption(index) {
    if (answered) return;

    const options = document.querySelectorAll(".option");
    selectedAnswer = index;

    options.forEach((opt, i) => {
        opt.classList.remove("selected");
        if (i === index) {
            opt.classList.add("selected");
        }
    });

    nextBtn.disabled = false;
}

// Next Question
nextBtn.addEventListener("click", () => {
    if (selectedAnswer === null) return;

    answered = true;

    const current = quizQuestions[currentQuestion];
    const options = document.querySelectorAll(".option");

    // Show correct answer
    options.forEach((opt, i) => {
        opt.style.pointerEvents = "none";
        if (i === current.correct) {
            opt.classList.add("correct");
        } else if (i === selectedAnswer && i !== current.correct) {
            opt.classList.add("incorrect");
        }
    });

    // Update score
    if (selectedAnswer === current.correct) {
        score++;
    }

    nextBtn.textContent = currentQuestion === quizQuestions.length - 1 ? "Finish" : "Next Question";
    nextBtn.disabled = false;

    // Move to next question or finish
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            loadQuestion();
            nextBtn.textContent = "Next Question";
        } else {
            showResults();
        }
    }, 1500);
});

// Show Results
function showResults() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage = Math.round((score / quizQuestions.length) * 100);
    scoreValue.textContent = `${score}/${quizQuestions.length}`;
    scorePercentage.textContent = `${percentage}%`;

    let message = "";
    if (percentage === 100) {
        message = "Perfect! You are a quiz master! 🎉";
    } else if (percentage >= 80) {
        message = "Excellent! Great job! 🌟";
    } else if (percentage >= 60) {
        message = "Good! You did well! 👍";
    } else if (percentage >= 40) {
        message = "Not bad! Keep learning! 📚";
    } else {
        message = "Keep practicing! You'll do better! 💪";
    }

    resultMessage.textContent = message;
}

// Restart Quiz
restartBtn.addEventListener("click", () => {
    resultScreen.classList.add("hidden");
    categoryScreen.classList.remove("hidden");
    categoryBtns.forEach(btn => btn.classList.remove("active"));
});

// Home Button
homeBtn.addEventListener("click", () => {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
});
