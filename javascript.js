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

// create a function that updates the global variables i created 
buttonSelect = document.querySelectorAll('button')