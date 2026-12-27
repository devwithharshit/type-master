let allLetters = document.querySelectorAll('.letter');
let inputField = document.querySelector('#input-field');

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
    // console.log(inputValue);
    updateLetterDetails(inputValue);
});