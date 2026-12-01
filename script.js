const button = document.getElementById("openButton");
const letter = document.getElementById("letter");

button.addEventListener("click", function() {

    letter.classList.toggle("hidden");

    if (letter.classList.contains("hidden")) {
        button.textContent = "Открыть моё послание ❤️ ";
    } else {
        button.textContent = "Закрыть послание ❤️ ";
    }

});
const startButton = document.getElementById("startSiteButton");
const welcomeScreen = document.getElementById("welcomeScreen");
const music = document.getElementById("bgMusic");

startButton.addEventListener("click", function() {

    music.play();

    welcomeScreen.classList.add("hide");

});
function updateLoveCounter() {

    const startDate = new Date(2025, 6, 16);
    const now = new Date();

    let difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        difference / (1000 * 60 * 60) % 24
    );

    const minutes = Math.floor(
        difference / (1000 * 60) % 60
    );

    const seconds = Math.floor(
        difference / 1000 % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateLoveCounter();

setInterval(updateLoveCounter, 1000);
const questions = [
    {
        question: "Когда мы начали встречаться?",
        answers: [
            "16 июля 2025 года",
            "16 августа 2025 года",
            "1 июля 2025 года"
        ],
        correct: 0
    },
    {
        question: "Как зовут мою вторую половинку?",
        answers: [
            "Артём",
            "Матвей",
            "Максим"
        ],
        correct: 1
    },
    {
        question: "В каком году мы начали нашу историю?",
        answers: [
            "2024",
            "2026",
            "2025"
        ],
        correct: 2
    },
    {
        question: "Сколько времени мы уже вместе?",
        answers: [
            "Несколько месяцев",
            "Больше года",
            "Пару недель"
        ],
        correct: 1
    },
    {
        question: "Что делает нашу историю особенной?",
        answers: [
            "Наши общие воспоминания",
            "Только подарки",
            "Только переписки"
        ],
        correct: 0
    },
    {
        question: "Что я хочу делать с тобой в будущем?",
        answers: [
            "Создавать ещё больше воспоминаний",
            "Никогда никуда не ходить",
            "Перестать общаться"
        ],
        correct: 0
    },
    {
        question: "Как сильно я тебя люблю?",
        answers: [
            "Очень сильно",
            "Сильнее, чем можно описать",
            "Немного"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
    const question = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Вопрос ${currentQuestion + 1} из ${questions.length}`;

    document.getElementById("question").textContent =
        question.question;

    const answersBlock = document.getElementById("answers");
    answersBlock.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-button";

        button.addEventListener("click", function() {
            if (index === question.correct) {
                score++;
            }

            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        });

        answersBlock.appendChild(button);
    });
}

function showResult() {
    document.getElementById("questionNumber").textContent =
        "Игра окончена ❤️ ";

    document.getElementById("question").textContent =
        "Твой результат:";

    document.getElementById("answers").innerHTML = "";

    document.getElementById("quizResult").textContent =
        `${score} из ${questions.length} правильных ответов! ❤️ `;

    document.getElementById("quizResult").textContent +=
        " Но главный ответ ты уже знаешь: я тебя люблю!";
}

showQuestion();
