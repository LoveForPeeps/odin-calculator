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
    if (a === 0 || b === 0) {
        return a || b;
    }
    return a / b;
}

function hasDecimal(num) {
    return num % 1 != 0;
}

let firstOperand = '';
let lastOperand = '';
let operator = '';

function calculate(tempFirstOperand, tempLastOperand, callback) {
    const result = callback(tempFirstOperand, tempLastOperand);

    if (hasDecimal(result)) {
        firstOperand = `${result.toFixed(2)}`;
    } else {
        firstOperand = `${result}`;
    }
    lastOperand = '';
    operator = '';
}

function operate() {
    const tempFirstOperand = parseFloat(firstOperand)
    const tempLastOperand = parseFloat(lastOperand)
    if (isNaN(tempFirstOperand) || isNaN(tempLastOperand)) {
        return;
    }

    switch (operator) {
        case '+':
            calculate(tempFirstOperand, tempLastOperand, add);
            break;
        case '-':
            calculate(tempFirstOperand, tempLastOperand, subtract);
            break;
        case '*':
            calculate(tempFirstOperand, tempLastOperand, multiply);
            break;
        case '/':
            calculate(tempFirstOperand, tempLastOperand, divide);
            break;
    }
}

const outputDisplay = document.querySelector('#output-display p')

function numberEvent(target) {
    const numberPressed = parseInt(target.textContent);

    // Check to see if its a valid number or if it's a point
    if (typeof (numberPressed) != "number" || isNaN(numberPressed) && target.textContent != '.') {
        console.warn("Button pressed is not a number!");
        return;
    }

    if (target.textContent == '.') {
        if (operator === '') {
            if (firstOperand.includes('.')) {
                return;
            }
        } else {
            if (lastOperand.includes('.')) {
                return;
            }
        }
    }

    if (operator === '') {
        firstOperand += target.textContent;
    } else {
        lastOperand += target.textContent;
    }
}

function operatorEvent(target) {
    const operatorPressed = target.textContent;

    if (firstOperand === '') {
        return
    }

    if (operator !== '') {
        operate()
    }

    if (operatorPressed !== '=') {
        operator = operatorPressed;
    }
}

const buttons = document.querySelector('#buttons');
buttons.addEventListener('click', (e) => {
    const target = e.target;

    if (target.classList.contains('number')) {
        numberEvent(target);
    }
    else if (target.classList.contains('operator')) {
        operatorEvent(target);
    }

    outputDisplay.textContent = `${firstOperand}${operator}${lastOperand}` || 0;
})

const clearButton = document.querySelector('#clear-button');
clearButton.addEventListener('click', () => {
    firstOperand = '';
    lastOperand = '';
    operator = '';

    outputDisplay.textContent = `0`;
})