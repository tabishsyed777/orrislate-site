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
