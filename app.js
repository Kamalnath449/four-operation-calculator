'use strict';

/**
 * Add two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtract the second number from the first.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Multiply two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Divide the first number by the second.
 * Returns null if the divisor is zero.
 * @param {number} a
 * @param {number} b
 * @returns {number|null}
 */
function divide(a, b) {
  if (b === 0) {
    return null;
  }
  return a / b;
}

/**
 * Normalize floating-point artifacts and avoid -0.
 * @param {number} value
 * @returns {number}
 */
function formatNumber(value) {
  const cleaned = Number(value.toPrecision(12));
  return Object.is(cleaned, -0) ? 0 : cleaned;
}

const firstInput = document.getElementById('a');
const secondInput = document.getElementById('b');
const operationsContainer = document.getElementById('operations');
const resultDisplay = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');
const resultPanel = resultDisplay.closest('.result-panel');

const OP_SYMBOLS = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
};

function showError(message, contextLabel = 'Validation error') {
  resultPanel.classList.remove('is-result');
  resultPanel.classList.add('is-error');
  expressionDisplay.textContent = contextLabel;
  resultDisplay.textContent = message;
}

function showResult(a, b, op, value) {
  resultPanel.classList.remove('is-error');
  resultPanel.classList.add('is-result');
  expressionDisplay.textContent = `${a} ${OP_SYMBOLS[op]} ${b} =`;
  resultDisplay.textContent = String(formatNumber(value));
}

function readAndValidateInputs() {
  if (firstInput.validity.badInput || secondInput.validity.badInput) {
    return { error: 'Please enter valid numbers.', context: 'Invalid input' };
  }

  const rawA = firstInput.value.trim();
  const rawB = secondInput.value.trim();

  if (rawA === '' || rawB === '') {
    return { error: 'Please enter both numbers.', context: 'Missing input' };
  }

  const numA = Number(rawA);
  const numB = Number(rawB);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    return { error: 'Please enter valid numbers.', context: 'Invalid input' };
  }

  return { numA, numB };
}

operationsContainer.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-op]');
  if (!button) {
    return;
  }

  const op = button.dataset.op;
  const parsed = readAndValidateInputs();
  if (parsed.error) {
    showError(parsed.error, parsed.context);
    return;
  }

  const { numA, numB } = parsed;
  let computed;

  switch (op) {
    case '+':
      computed = add(numA, numB);
      break;
    case '-':
      computed = subtract(numA, numB);
      break;
    case '*':
      computed = multiply(numA, numB);
      break;
    case '/':
      if (numB === 0) {
        showError('Cannot divide by zero!', `${numA} ÷ 0`);
        return;
      }
      computed = divide(numA, numB);
      break;
    default:
      showError('Please enter valid numbers.', 'Invalid operation');
      return;
  }

  if (computed === null || !Number.isFinite(computed)) {
    showError('Please enter valid numbers.', 'Result out of range');
    return;
  }

  showResult(numA, numB, op, computed);
});
