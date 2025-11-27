let balance = 500.00;
let profit  = 73.50;

document.getElementById("withdraw-btn").addEventListener("click", () => {
  if(profit <= 0){
    alert("❌ لا يوجد أرباح كافية للسحب");
    return;
  }

  let amount = prompt("💸 أدخل مبلغ السحب (ريال):", profit);

  if(amount && amount > 0 && amount <= profit){
    profit -= amount;
    balance += parseFloat(amount);
    updateUI();
    alert("✔️ تم تقديم طلب السحب بنجاح");
  } else {
    alert("⚠️ مبلغ غير صالح");
  }
});

document.getElementById("deposit-btn").addEventListener("click", () => {
  let amount = prompt("💰 أدخل مبلغ الإيداع (ريال):");

  if(amount && amount > 0){
    balance += parseFloat(amount);
    alert("💳 تمت إضافة المبلغ للمحفظة (محاكاة)");
    updateUI();
  }
});

function updateUI(){
  document.getElementById("balance").textContent = balance.toFixed(2);
  document.getElementById("profit").textContent = profit.toFixed(2);
}
