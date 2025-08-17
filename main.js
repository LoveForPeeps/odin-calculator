function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}


function multiply(a, b) {
    return a * b;
}


function divide(a, b) {
    return a / b;
}

let firstOperand = 0;
let lastOperand = 0;
let operator = '';

function operate() {
    if (typeof(firstOperand) != 'number' || typeof(lastOperand) != 'number') {
        return
    }

    switch(operator) {
        case '+':
            console.log(add(firstOperand, lastOperand));
            break;
        case '-':
            console.log(subtract(firstOperand, lastOperand));
            break;
        case '*':
            console.log(multiply(firstOperand, lastOperand));
            break;
        case '/':
            console.log(divide(firstOperand, lastOperand));
            break;
    }
}