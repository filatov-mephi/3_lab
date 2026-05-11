let display = document.getElementById('display');
let current = '';
let operand1 = null;
let operator = null;

let digits = document.getElementsByClassName('digit');
for (let i = 0; i < digits.length; i++) {
    digits[i].addEventListener('click', function() {
        current = current + digits[i].innerText;
        display.innerText = current;
    });
}

let ops = document.getElementsByClassName('op');
for (let i = 0; i < ops.length; i++) {
    ops[i].addEventListener('click', function() {
        if (current !== '') {
            operand1 = Number(current);
            current = '';
        }
        operator = ops[i].getAttribute('data-op');
    });
}

document.getElementById('equals').addEventListener('click', function() {
    if (operand1 !== null && operator !== null && current !== '') {
        let operand2 = Number(current);
        let result = 0;
        if (operator === '+') result = operand1 + operand2;
        if (operator === '-') result = operand1 - operand2;
        if (operator === '*') result = operand1 * operand2;
        if (operator === '/') result = operand1 / operand2;
        display.innerText = result;
        current = String(result);
        operand1 = null;
        operator = null;
    }
});

document.getElementById('clear').addEventListener('click', function() {
    current = '';
    operand1 = null;
    operator = null;
    display.innerText = '0';
});