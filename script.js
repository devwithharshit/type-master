const words = [
    "The quick brown fox jumps over the lazy dog",
    "Practice makes a person better every day",
    "I am learning to type without looking at the keys",
    "The easiest sentence to type is short and simple",
    "Pack my box with five dozen liquor jugs before noon",
    "Bright mornings make focused work feel much lighter"
];

let allLetters = document.querySelectorAll('.letter');
let inputField = document.querySelector('#input-field');
const timerElement = document.querySelector('#timer');
let timeLeft = 30;
let timerId = null;
const stats = document.querySelector('#stats');
const resetBtn = document.querySelector('#reset-btn');

// allLetters[3].classList.add('current');
// console.log(allLetters[3]);
// console.log(allLetters);

// document.addEventListener('keydown', function(event) {});

// document.addEventListener('keyup', function(event) {});

// document.addEventListener('keypress', function(event) {
//     console.log(event.key);
// });

function updateLetterDetails(input) {
    for (let i = 0; i < allLetters.length; i++) {
        const letter = allLetters[i];
        letter.classList.remove("correct", "incorrect", "current");

        if (i < input.length) {
            if (input[i] === letter.textContent) {
                letter.classList.add("correct");
            } else {
                letter.classList.add("incorrect");
            }
        } else if (i === input.length) {
            letter.classList.add("current");
        }
    
    }
}

inputField.addEventListener('input', function() {
    const inputValue = inputField.value;
    updateLetterDetails(inputValue);
    if (inputValue.length === allLetters.length) {
        endTest();
    }
    if (timerId === null) {
        startTimer();
    }
});

const container = document.querySelector("#text");
container.addEventListener("click", () => inputField.focus());

function getRandomWord() {
    const index = Math.floor(Math.random() * words.length);
    return words[index];
}

function renderText(word) {
    container.innerHTML = "";
    for (const m of word) {
        const span = document.createElement("span");
        span.textContent = m;
        span.classList.add("letter");
        container.appendChild(span);
    };

    allLetters = document.querySelectorAll(".letter");
    allLetters[0].classList.add("current");
};

renderText(getRandomWord());

function startTimer() {
    timerId = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        if (timeLeft === 0) {
            endTest();
        }
    }, 1000);
};

function endTest() {
    clearInterval(timerId);
    inputField.disabled = true;

    const correct = document.querySelectorAll(".correct").length;
    const typed = inputField.value.length; ;
    // const seconds = 30 - timeLeft;
    const seconds = Math.max(30 - timeLeft, 1);

    const wpm = Math.round((correct / 5) / (seconds / 60));
    const accuracy = Math.round((correct / typed) * 100);

    stats.textContent = `WPM: ${wpm} | Accuracy: ${accuracy}%`;
}

resetBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    timeLeft = 30;
    timerElement.textContent = timeLeft;

    inputField.value = "";
    inputField.disabled = false;
    stats.textContent = "";

    renderText(getRandomWord());
    inputField.focus();
})

inputField.focus();
