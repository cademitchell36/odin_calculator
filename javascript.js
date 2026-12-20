function add(a,b){
    return Number(a) + Number(b);
}

function subtract(a,b){
    return Number(a) - Number(b);
}

function multiply(a,b) {
    return Number(a) * Number(b);
}

function divide(a,b) {
    return Number(a) / Number(b);
}

let numberOne = '';
let operator_sign = '';
let numberTwo = '';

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
//need to find a way to store both the first and the second
    //create a check to see if the numberOne is still a blank string, if it is, update it until they press an operator
    // create a check to see if the numberOne has a value, and operator has a value, if so the next clicks wil update the secondNumber
digitSelect = document.querySelectorAll('.digit')
displaySelect = document.querySelector('.display')
digitSelect.forEach((digit) => {
    digit.addEventListener('click', function(event) {
        let new_number = event.target.textContent;
        if (numberOne !== '' && operator_sign !== '') {
            numberTwo += new_number;
            displaySelect.textContent = numberTwo
        }
        else {
            numberOne += new_number;
            displaySelect.textContent = numberOne
        }
         
    })
})

// create a special event for when one of the operators are clicked so that it updates the operator variable
    //create a selector that points to the operator buttons
    //for each operator button if the operator variable is an empty string, update it to be the operator that was clicked
operatorSelector = document.querySelectorAll('.add-sign, .sub-sign, .mult-sign, .div-sign');
//Add a check to see if all of my variables are filled in, so if an operator is clicked again, it will evaluate, save the answer as the new nyumber one
    // the display will display this new numberOne
    // the other two variables will be cleared out
operatorSelector.forEach((sign) => {
    sign.addEventListener('click', function(event){
       let new_operator = event.target.textContent;
       if (numberOne !== '' && numberTwo !== '' && operator_sign !== ''){
        let answer = operate(numberOne, numberTwo, operator_sign);
        numberOne = answer;
        displaySelect.textContent = numberOne;
        numberTwo = '';
        operator_sign = ''
       }
       if (operator_sign === ''){
        operator_sign = new_operator
       }
       
    })
})

// select the equals button
equals_button = document.querySelector('.equal-sign')
// create an event for the equal sign for when clicked
//it should run the operator on the variables we have filled in and put the answer in the display
equals_button.addEventListener('click', function(event) {
   
   if (numberOne === '' || numberTwo === '' || operator_sign === ''){
    displaySelect.textContent = 'error';
    return;
   }
   if (operator_sign === '/' && numberTwo === '0'){
    displaySelect.textContent = 'you cant divide by zero silly';
    return
   }
   let answer = operate(numberOne, numberTwo, operator_sign);
   console.log(answer);
   displaySelect.textContent = answer

})

//add an event listener for the clear button that resets all the variables
clear_button = document.querySelector('.clear')
clear_button.addEventListener('click', function(event) {
    numberOne = '';
    numberTwo = '';
    operator_sign = '';
    displaySelect.textContent = ''
})


