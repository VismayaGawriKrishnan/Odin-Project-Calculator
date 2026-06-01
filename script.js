let firstNumber = "";
let secondNumber = "";
let currentOperator = "";
let shouldResetDisplay = false;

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
    if (b === 0) return "Nice try 😏";
    return a / b;
}

function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);

    switch (operator) {
        case "+":
            return add(a, b);

        case "-":
            return subtract(a, b);

        case "*":
            return multiply(a, b);

        case "/":
            return divide(a, b);

        default:
            return null;
    }
}

const display = document.querySelector("#display");

const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");

const equalsButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");
const decimalButton = document.querySelector("#decimal");
const backspaceButton = document.querySelector("#backspace");

function updateDisplay(value) {
    display.textContent = value;
}

function appendNumber(number) {

    if (display.textContent === "0" || shouldResetDisplay) {
        updateDisplay(number);
        shouldResetDisplay = false;
    } else {
        updateDisplay(display.textContent + number);
    }
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.textContent);
    });
});

function setOperator(operator) {

    if (currentOperator !== "" && !shouldResetDisplay) {
        evaluate();
    }

    firstNumber = display.textContent;
    currentOperator = operator;
    shouldResetDisplay = true;
}

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        setOperator(button.textContent);
    });
});

function evaluate() {

    if (currentOperator === "" || shouldResetDisplay) return;

    secondNumber = display.textContent;

    let result = operate(
        currentOperator,
        firstNumber,
        secondNumber
    );

    if (result === "Nice try 😏") {
        updateDisplay(result);
        return;
    }

    result = Math.round(result * 100000) / 100000;

    updateDisplay(result);

    firstNumber = result;
    currentOperator = "";
    shouldResetDisplay = true;
}

equalsButton.addEventListener("click", evaluate);

function clearCalculator() {

    firstNumber = "";
    secondNumber = "";
    currentOperator = "";
    shouldResetDisplay = false;

    updateDisplay("0");
}

clearButton.addEventListener("click", clearCalculator);

function appendDecimal() {

    if (shouldResetDisplay) {
        updateDisplay("0.");
        shouldResetDisplay = false;
        return;
    }

    if (display.textContent.includes(".")) return;

    updateDisplay(display.textContent + ".");
}

decimalButton.addEventListener("click", appendDecimal);

function backspace() {

    if (shouldResetDisplay) return;

    let current = display.textContent;

    if (current.length === 1) {
        updateDisplay("0");
    } else {
        updateDisplay(current.slice(0, -1));
    }
}

backspaceButton.addEventListener("click", backspace);

document.addEventListener("keydown", (e) => {

    if (!isNaN(e.key)) {
        appendNumber(e.key);
    }

    if (e.key === ".") {
        appendDecimal();
    }

    if (["+", "-", "*", "/"].includes(e.key)) {
        setOperator(e.key);
    }

    if (e.key === "=" || e.key === "Enter") {
        evaluate();
    }

    if (e.key === "Backspace") {
        backspace();
    }

    if (e.key === "Escape") {
        clearCalculator();
    }
});

