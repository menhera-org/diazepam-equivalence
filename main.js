/* -*- indent-tabs-mode: nil; tab-width: 2; -*-*/
/* vim: set ts=2 sw=2 et ai : */
/* Adapted from chlorpromazine-equivalence for diazepam dose conversion. */

const calculator = document.getElementById('calculator');
const inputs = calculator.querySelectorAll('input[type="number"]');
const resultOutput = document.getElementById('result');
const formatDose = new Intl.NumberFormat('ja-JP', { maximumSignificantDigits: 4 });

calculator.addEventListener('input', () => {
  resultOutput.value = '';
});

calculator.addEventListener('submit', (event) => {
  event.preventDefault();
  let result = 0;

  for (const input of inputs) {
    const equivalentDose = Number(input.dataset.equivalentDose);
    result += (Number(input.value) / equivalentDose) * 5;
  }

  resultOutput.value = Number.isFinite(result)
    ? formatDose.format(result)
    : '数値が大きすぎます。入力した量を確認してください。';
});
