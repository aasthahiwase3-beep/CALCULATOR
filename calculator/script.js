let currentNumber = '';
let previousNumber = '';
let operator = '';
let shouldResetDisplay = false;

function updateDisplay(value, expression = '') {
    document.getElementById('result').textContent = value || '0';
    document.getElementById('expression').textContent = expression;
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentNumber = '';
        shouldResetDisplay = false;
    }
    if (currentNumber.length >= 9) return;
    currentNumber += num;
    updateDisplay(currentNumber);
}

function appendDecimal() {
    if (shouldResetDisplay) {
        currentNumber = '0';
        shouldResetDisplay = false;
    }
    if (currentNumber.includes('.')) return;
    if (currentNumber === '') currentNumber = '0';
    currentNumber += '.';
    updateDisplay(currentNumber);
}

function setOperator(op) {
    if (currentNumber === '' && previousNumber === '') return;

    if (currentNumber !== '' && previousNumber !== '') {
        calculate();
    }

    operator = op;
    previousNumber = currentNumber || previousNumber;
    currentNumber = '';

    const opSymbol = {'+': '+', '-': '−', '*': '×', '/': '÷'};
    updateDisplay(previousNumber, previousNumber + ' ' + opSymbol[op]);
}


function calculate() {
    if (previousNumber === '' || currentNumber === '' || operator === '') return;

    const a = parseFloat(previousNumber);
    const b = parseFloat(currentNumber);
    let result;

    switch (operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/':
            if (b === 0) {
                updateDisplay('Error', previousNumber + ' ÷ ' + currentNumber);
                clearAll();
                return;
            }
            result = a / b;
            break;
    }

    const expression = previousNumber + ' ' + 
                       {'+': '+', '-': '−', '*': '×', '/': '÷'}[operator] + 
                       ' ' + currentNumber + ' =';

    
    result = parseFloat(result.toFixed(9));

    updateDisplay(result, expression);
    currentNumber = result.toString();
    previousNumber = '';
    operator = '';
    shouldResetDisplay = true;
}

function clearAll() {
    currentNumber = '';
    previousNumber = '';
    operator = '';
    shouldResetDisplay = false;
    updateDisplay('0', '');
}

function toggleSign() {
    if (currentNumber === '' || currentNumber === '0') return;
    currentNumber = (parseFloat(currentNumber) * -1).toString();
    updateDisplay(currentNumber);
}

function percentage() {
    if (currentNumber === '') return;
    currentNumber = (parseFloat(currentNumber) / 100).toString();
    updateDisplay(currentNumber);
}