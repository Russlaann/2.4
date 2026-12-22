const input1 = document.getElementById('num1');
const input2 = document.getElementById('num2');
const resultBox = document.getElementById('result');

const btnSum = document.getElementById('btn-sum');
const btnDiff = document.getElementById('btn-diff');
const btnMult = document.getElementById('btn-mult');
const btnDiv = document.getElementById('btn-div');


function getSum(a, b) {
    return a + b;
}

function getDifference(a, b) {
    return a - b;
}

function getProduct(a, b) {
    return a * b;
}

function getDivision(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

function calculate(operation) {
    const val1 = input1.value.trim().replace(',', '.');
    const val2 = input2.value.trim().replace(',', '.');

    if (val1 === '' || val2 === '' || isNaN(Number(val1)) || isNaN(Number(val2))) {
        resultBox.textContent = 'Ошибка: введите корректные числа в оба поля!';
        resultBox.classList.add('error');
        return;
    }

    const num1 = Number(val1);
    const num2 = Number(val2);
    const answer = operation(num1, num2);

    if (answer === null) {
        resultBox.textContent = 'Ошибка: деление на ноль невозможно!';
        resultBox.classList.add('error');
        return;
    }

    resultBox.classList.remove('error');
    resultBox.textContent = Number(answer.toFixed(6));
}

// 4. Навешиваем обработчики событий на каждую кнопку
btnSum.addEventListener('click', () => calculate(getSum));
btnDiff.addEventListener('click', () => calculate(getDifference));
btnMult.addEventListener('click', () => calculate(getProduct));
btnDiv.addEventListener('click', () => calculate(getDivision));
