function calculateSimpleInterest(principal, rate, time) {
  const p = Number(principal);
  const r = Number(rate);
  const t = Number(time);

  if (isNaN(p) || isNaN(r) || isNaN(t)) {
    return 0;
  }

  return (p * r * t) / 100;
}

function calculate() {
  const principalEl = document.getElementById('principal');
  const rateEl = document.getElementById('rate');
  const timeEl = document.getElementById('time');
  const resultEl = document.getElementById('result');

  if (!principalEl || !rateEl || !timeEl || !resultEl) {
    return;
  }

  const principal = parseFloat(principalEl.value);
  const rate = parseFloat(rateEl.value);
  const time = parseFloat(timeEl.value);

  if (
    isNaN(principal) ||
    isNaN(rate) ||
    isNaN(time) ||
    principal <= 0 ||
    rate <= 0 ||
    time <= 0
  ) {
    resultEl.innerText = 'Please enter valid positive numbers.';
    return;
  }

  const interest = calculateSimpleInterest(principal, rate, time);
  const total = principal + interest;

  resultEl.innerText = `Interest: $${interest.toFixed(2)} | Total Amount: $${total.toFixed(2)}`;
}

// Export for Jasmine testing in Node.js without breaking the browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateSimpleInterest, calculate };
}
