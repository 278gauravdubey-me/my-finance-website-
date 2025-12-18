// -------- SIP CALCULATOR --------
function calculateSIP() {
  let P = Number(document.getElementById("sipAmount").value);
  let rate = Number(document.getElementById("sipRate").value);
  let years = Number(document.getElementById("sipYears").value);

  if (!P || !rate || !years) {
    document.getElementById("sipResult").innerText =
      "❌ Please fill all SIP fields correctly";
    return;
  }

  let r = rate / 12 / 100;
  let n = years * 12;

  let amount = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);

  document.getElementById("sipResult").innerText =
    "✅ Estimated SIP Value: ₹" + Math.round(amount);
}

// -------- EMI CALCULATOR --------
function calculateEMI() {
  let P = Number(document.getElementById("loanAmount").value);
  let rate = Number(document.getElementById("loanRate").value);
  let years = Number(document.getElementById("loanYears").value);

  if (!P || !rate || !years) {
    document.getElementById("emiResult").innerText =
      "❌ Please fill all EMI fields correctly";
    return;
  }

  let r = rate / 12 / 100;
  let n = years * 12;

  let emi = (P * r * Math.pow(1 + r, n)) /
            (Math.pow(1 + r, n) - 1);

  document.getElementById("emiResult").innerText =
    "✅ Monthly EMI: ₹" + Math.round(emi);
}