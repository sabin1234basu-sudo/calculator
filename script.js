let display = document.getElementById('display');
let currentValue = '';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;

function appendNumber(num) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }

    if (num === '.' && display.value.includes('.')) {
        return;
    }

    display.value += num;
    currentValue = display.value;
}

function appendOperator(op) {
    if (currentValue === '') return;

    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }

    previousValue = display.value;
    operation = op;
    shouldResetDisplay = true;
}

function calculate() {
    if (operation === null || previousValue === '' || currentValue === '') {
        return;
    }

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                display.value = 'Error: Division by 0';
                currentValue = '';
                previousValue = '';
                operation = null;
                shouldResetDisplay = true;
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    result = Math.round(result * 100000000) / 100000000;
    display.value = result;
    currentValue = result;
    previousValue = '';
    operation = null;
    shouldResetDisplay = true;
}

function clearDisplay() {
    display.value = '';
    currentValue = '';
    previousValue = '';
    operation = null;
    shouldResetDisplay = false;
}

function backspace() {
    display.value = display.value.slice(0, -1);
    currentValue = display.value;
}

// Allow keyboard input
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-') {
        appendOperator(key);
    } else if (key === '*') {
        event.preventDefault();
        appendOperator('*');
    } else if (key === '/') {
        event.preventDefault();
        appendOperator('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});