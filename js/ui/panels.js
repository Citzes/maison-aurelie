export function showPanel(panel, toggle) {
  panel.hidden = false;
  toggle.setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("is-open")));
}

export function hidePanel(panel, toggle) {
  if (panel.hidden) return;
  panel.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  setTimeout(() => { if (!panel.classList.contains("is-open")) panel.hidden = true; }, 500);
}
