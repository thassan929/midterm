// js/main.js
// Factorial calculator logic in a separate JS file as required.
// Validates input (non-negative integer <= 170 to avoid Infinity in JS), computes n!, and prints "n! = result".

function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1n; // use BigInt for exactness
  for (let i = 2n; i <= BigInt(n); i++) {
    result *= i;
  }
  return result;
}

function calculateFactorial() {
  const inputEl = document.getElementById('user-input');
  const outputEl = document.getElementById('output');
  const raw = (inputEl.value || '').trim();

  if (raw === '') {
    outputEl.textContent = 'Please enter a number.';
    return;
  }

  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0) {
    outputEl.textContent = 'Please enter a non-negative integer (e.g., 0, 1, 2, 3...).';
    return;
  }

  // Hard cap at 5000 to prevent excessive blocking; BigInt can grow large, but UI would freeze.
  if (n > 5000) {
    outputEl.textContent = 'Please enter a number ≤ 5000.';
    return;
  }

  // Compute with BigInt to avoid floating point overflow/precision issues
  const result = factorial(n);
  outputEl.textContent = `${n}! = ${result.toString()}`;
}
