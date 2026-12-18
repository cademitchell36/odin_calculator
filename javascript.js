function add(a,b){
    return a + b;
}

function subtract(a,b){
    return a - b;
}

function multiply(a,b) {
    return a * b;
}

function divide(a,b) {
    return a / b;
}

let numberOne;
let operator;
let numberTwo;

function operate(firstNumber, secondNumber, operator) {
    if (operator === '+') {
        return add(firstNumber, secondNumber);
    }
    else if (operator === '-'){
        return subtract(firstNumber,secondNumber);
    }
    else if (operator === '*') {
        return multiply(firstNumber, secondNumber);
    }
    else if (operator === '/') {
        return divide(firstNumber,secondNumber)
    }
}

// create an event function that updates the global variables i created 
// will select all the digit buttons
// for each digit button, when clicked, we will pull out the value of the event target and assign it to new_number
//
digitSelect = document.querySelectorAll('.digit')
displaySelect = document.querySelector('.display')
digitSelect.forEach((digit) => {
    digit.addEventListener('click', function(event) {
        let new_number = event.target.textContent;
        numberOne = new_number;
        displaySelect.textContent = numberOne

    })
})