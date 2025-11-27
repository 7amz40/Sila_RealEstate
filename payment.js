let investInput = document.getElementById("invest-input");
let amountSpan  = document.getElementById("amount");
let feeSpan     = document.getElementById("fee");
let totalSpan   = document.getElementById("total");

function updateCalc() {
  let amount = parseFloat(investInput.value) || 0;
  let fee = amount * 0.02; // نسبة رسوم 2%
  let total = amount + fee;

  amountSpan.textContent = amount.toFixed(2);
  feeSpan.textContent = fee.toFixed(2);
  totalSpan.textContent = total.toFixed(2);
}

investInput.addEventListener("input", updateCalc);
updateCalc();