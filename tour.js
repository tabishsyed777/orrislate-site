const el = id => document.getElementById(id);
  // Keep all copy visible if observation or animation is unavailable.
  if ("IntersectionObserver" in window) {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const entrance = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        entrance.unobserve(target);
        if (motion.matches && !target.matches(":focus-within")) {
          target.classList.add("arriving");
          target.addEventListener("animationend", event => {
            if (event.target === target) target.classList.remove("arriving");
          }, { once: true });
        }
      }
    });
    document.querySelectorAll(
      ".section-head, .steps article, .controls-band > *, .questions h2, .questions details"
    ).forEach(node => entrance.observe(node));
  }

  const menuButton = el("site-menu");
  function setMenu(open) {
    el("site-links").classList.toggle("expanded", open);
    menuButton.setAttribute("aria-expanded", String(open));
  }
  menuButton.onclick = () => setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  el("site-links").onclick = () => setMenu(false);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
  });
const scenarios = [
  [9800000, "Matched. Keep the bank reference with the settlement report."],
  [9799250, "Short by ₹7.50. Check the fee statement and request evidence before approving a correction."],
  [null, "No bank record yet. Check the settlement date and request the statement before treating this as a loss."]
];
const rupees = new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR"});
const choices = document.querySelector(".choices");
const buttons = choices.querySelectorAll("button");
buttons.forEach((button, i) => button.addEventListener("click", () => {
  const [credit, guidance] = scenarios[i];
  buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  el("credit").textContent = credit === null ? "Pending" : rupees.format(credit / 100);
  el("gap").textContent = credit === null ? "Unknown" : rupees.format((9800000 - credit) / 100);
  el("action").textContent = guidance;
}));
choices.hidden = false;
