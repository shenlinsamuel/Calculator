let display = document.getElementById('display');
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;
let isDegree = true;
let isScientific = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function appendDigit(digit) {
    if (shouldResetDisplay) {
        currentInput = digit;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' && digit !== '.') {
            currentInput = digit;
        } else if (digit === '.' && currentInput.includes('.')) {
            return;
        } else {
            currentInput += digit;
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

function calculate() {
    if (operator === null || shouldResetDisplay) {
        return;
    }

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    switch (operator) {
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
            result = current !== 0 ? prev / current : 0;
            break;
        case '^':
            result = Math.pow(prev, current);
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operator = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteDigit() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function toggleMode() {
    isScientific = !isScientific;
    const basicButtons = document.querySelector('.basic-buttons');
    const scientificButtons = document.querySelector('.scientific-buttons');
    const basicBtn = document.getElementById('basicMode');
    const sciBtn = document.getElementById('sciMode');
    const calculator = document.querySelector('.calculator');

    basicButtons.classList.toggle('hidden');
    scientificButtons.classList.toggle('hidden');

    if (isScientific) {
        basicBtn.classList.remove('active');
        sciBtn.classList.add('active');
        calculator.classList.add('scientific-mode');
    } else {
        basicBtn.classList.add('active');
        sciBtn.classList.remove('active');
        calculator.classList.remove('scientific-mode');
    }
}

function toggleDegRad() {
    isDegree = !isDegree;
    const toggle = document.getElementById('degRadToggle');
    toggle.textContent = isDegree ? 'DEG' : 'RAD';
    toggle.classList.toggle('rad');
}

function convertToRadians(value) {
    return isDegree ? (value * Math.PI) / 180 : value;
}

function convertFromRadians(value) {
    return isDegree ? (value * 180) / Math.PI : value;
}

function sin() {
    const rad = convertToRadians(parseFloat(currentInput));
    currentInput = Math.sin(rad).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function cos() {
    const rad = convertToRadians(parseFloat(currentInput));
    currentInput = Math.cos(rad).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function tan() {
    const rad = convertToRadians(parseFloat(currentInput));
    currentInput = Math.tan(rad).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function asin() {
    const rad = Math.asin(parseFloat(currentInput));
    currentInput = convertFromRadians(rad).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function acos() {
    const rad = Math.acos(parseFloat(currentInput));
    currentInput = convertFromRadians(rad).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function atan() {
    const rad = Math.atan(parseFloat(currentInput));
    currentInput = convertFromRadians(rad).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function sqrt() {
    const value = parseFloat(currentInput);
    if (value >= 0) {
        currentInput = Math.sqrt(value).toString();
    } else {
        currentInput = 'Error';
    }
    shouldResetDisplay = true;
    updateDisplay();
}

function square() {
    const value = parseFloat(currentInput);
    currentInput = (value * value).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function reciprocal() {
    const value = parseFloat(currentInput);
    if (value !== 0) {
        currentInput = (1 / value).toString();
    } else {
        currentInput = 'Error';
    }
    shouldResetDisplay = true;
    updateDisplay();
}

function factorial() {
    const value = parseInt(currentInput);
    if (value < 0) {
        currentInput = 'Error';
    } else if (value === 0 || value === 1) {
        currentInput = '1';
    } else {
        let result = 1;
        for (let i = 2; i <= value; i++) {
            result *= i;
        }
        currentInput = result.toString();
    }
    shouldResetDisplay = true;
    updateDisplay();
}

function ln() {
    const value = parseFloat(currentInput);
    if (value > 0) {
        currentInput = Math.log(value).toString();
    } else {
        currentInput = 'Error';
    }
    shouldResetDisplay = true;
    updateDisplay();
}

function log10() {
    const value = parseFloat(currentInput);
    if (value > 0) {
        currentInput = Math.log10(value).toString();
    } else {
        currentInput = 'Error';
    }
    shouldResetDisplay = true;
    updateDisplay();
}

function exp() {
    const value = parseFloat(currentInput);
    currentInput = Math.exp(value).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function appendPi() {
    currentInput = Math.PI.toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function appendE() {
    currentInput = Math.E.toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function toggleSign() {
    const value = parseFloat(currentInput);
    currentInput = (-value).toString();
    updateDisplay();
}

function percent() {
    const value = parseFloat(currentInput);
    currentInput = (value / 100).toString();
    shouldResetDisplay = true;
    updateDisplay();
}
