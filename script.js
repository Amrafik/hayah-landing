const toggles = document.querySelectorAll(".dropdown-toggle");

function setPanelState(card, isOpen) {
  const button = card.querySelector(".dropdown-toggle");
  const panel = card.querySelector(".dropdown-panel");

  card.classList.toggle("open", isOpen);
  button.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    panel.style.maxHeight = `${panel.scrollHeight}px`;
  } else {
    panel.style.maxHeight = "0px";
  }
}

toggles.forEach((button) => {
  const card = button.closest(".dropdown-card");
  const panel = card.querySelector(".dropdown-panel");

  panel.style.maxHeight = "0px";

  button.addEventListener("click", () => {
    const isOpen = card.classList.contains("open");
    setPanelState(card, !isOpen);
  });
});

window.addEventListener("resize", () => {
  document.querySelectorAll(".dropdown-card.open").forEach((card) => {
    const panel = card.querySelector(".dropdown-panel");
    panel.style.maxHeight = `${panel.scrollHeight}px`;
  });
});
