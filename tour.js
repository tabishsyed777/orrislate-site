const id = key => document.getElementById(key);
const menu = id("menu");
function toggle(open) {
  id("nav").classList.toggle("shown", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggle(menu.getAttribute("aria-expanded") === "false");
id("nav").onclick = () => toggle(false);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && id("nav").classList.contains("shown")) {
    toggle(false);
    menu.focus();
  }
});
const scenarios = [
  ["₹97,992.50","₹7.50 short","3. Check the provider statement","Was there an extra fee? Check the supporting record before approving any correction.","View fee details →","Fee slip F-08 · ₹7.50","The provider charged ₹7.50 for faster settlement. Subtract it from ₹98,000 and the expected deposit becomes ₹97,992.50.","Apply sample fee","₹0.00","Matched after fees","The revised total matches the bank. Keep the fee slip with the payment record. No money moved."],
  ["₹98,000.00","₹0.00","3. Confirm the reference","The amount matches. Check that the bank and the provider used the same payout reference.","Check references →","Same payout reference","Both the bank credit and the settlement report show reference PAY-1049. The amount and the identifier agree.","Confirm sample match","₹0.00","Match confirmed","There is no remaining difference. Keep both records together for the next review."],
  ["Pending","Unknown","3. Check the dates","An absent bank record does not tell you how much arrived. Compare the dates before marking a loss.","Check dates →","One day outside the statement","Your statement ends on 30 April. The provider scheduled the payout for 1 May. You need the May statement.","Flag for follow-up","Unknown","Follow-up required","The case stays open. Ask for the May statement and check the deposit against ₹98,000."]
];
const options = document.querySelectorAll("[data-case]");
let current = 0, step = 0;
function showCase(index, phase) {
  current = index;
  step = phase;
  const data = scenarios[index];
  options.forEach((b,i) => b.setAttribute("aria-pressed", String(i === index)));
  id("credit").textContent = data[0];
  id("gap").textContent = phase === 2 ? data[8] : data[1];
  const adjusted = phase === 2 && index === 0;
  id("fee").textContent = adjusted ? "− ₹2,007.50" : "− ₹2,000.00";
  id("expected").textContent = adjusted ? "₹97,992.50" : "₹98,000.00";
  const pos = [2,5,9][phase];
  id("task").textContent = data[pos];
  id("clue").textContent = data[pos+1];
  id("review").textContent = phase === 2 ? "Next example →" : data[pos+2];
}
options.forEach((b,i) => b.onclick = () => showCase(i, 0));
if (id("review")) {
  id("review").onclick = () => step < 2 ? showCase(current,step+1) : showCase((current+1)%3,0);
  id("reset").onclick = () => showCase(0,0);
}
const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",minimumFractionDigits:n%100 ? 2 : 0,maximumFractionDigits:2}).format(n/100);
const periods = document.querySelectorAll("[data-period]");
function setPeriod(period) {
  periods.forEach(button => button.setAttribute("aria-pressed",String(button.dataset.period === period)));
  document.querySelectorAll("[data-month]").forEach(label => {
    label.textContent = money(+label.dataset[period]);
    label.nextElementSibling.textContent = period === "year" ? " / year" : " / month";
  });
}
periods.forEach(button => button.onclick = () => setPeriod(button.dataset.period));
if (id("volume")) {
  const calc = () => {
    const vals = ["volume","seats","orgs"].map(k=>id(k).valueAsNumber);
    const output = id("estimate");
    if (vals.some(n => !Number.isSafeInteger(n) || n < 1)) {
      output.textContent = "Enter a whole number of 1 or more in every field.";
      return;
    }
    const card = Array.from(document.querySelectorAll(".tier")).find(a =>
      vals.every((n,i) => n <= +a.dataset.limits.split(",")[i]));
    output.replaceChildren();
    const link = document.createElement("a");
    link.href = card ? card.href : "enterprise.html";
    const price = card?.querySelector("[data-month]");
    link.textContent = card ? card.querySelector("h3").textContent + " · " + money(+price.dataset.month) + " monthly or " + money(+price.dataset.year) + " annually →" : "Review Enterprise requirements →";
    output.append(link);
  };
  id("calculator").oninput = calc;
  calc();
}

function reveal(node) {
  if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  node.classList.remove("changed");
  requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add("changed")));
}
document.addEventListener("click", event => {
  if (event.target.closest("[data-case],#review,#reset")) reveal(id("guidance"));
  if (event.target.closest("[data-period]")) {
    document.querySelectorAll("[data-month]").forEach(node => reveal(node.parentElement));
  }
});

// Retain the selected billing period while comparing plans in this tab.
try {
  if (sessionStorage.getItem("orrislate-price-period") === "year") setPeriod("year");
} catch { /* The switch still works when browser storage is disabled. */ }
periods.forEach(button => button.addEventListener("click", () => {
  try { sessionStorage.setItem("orrislate-price-period", button.dataset.period); } catch {}
}));
window.addEventListener("pageshow", e => {
  if (!e.persisted) return;
  toggle(false);
  try { setPeriod(sessionStorage.getItem("orrislate-price-period") === "year" ? "year" : "month"); } catch {}
});
