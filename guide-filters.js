(() => {
  const filters = document.getElementById("guide-filters");
  const cards = document.querySelectorAll(".guide-list [data-group]");
  if (!filters || !cards.length) return;
  filters.hidden = false;
  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    const group = button.dataset.filter;
    for (const option of filters.querySelectorAll("button")) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    for (const card of cards) card.hidden = group !== "all" && group !== card.dataset.group;
  });
})();
