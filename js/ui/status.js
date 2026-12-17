const toast = document.getElementById("statusToast");
const announcer = document.getElementById("routeAnnouncer");
let hideTimer = null;

export function showToast(message, tone = "info") {
  clearTimeout(hideTimer);
  toast.textContent = message;
  toast.dataset.tone = tone;
  toast.classList.add("is-visible");
  hideTimer = setTimeout(() => toast.classList.remove("is-visible"), 3600);
}

export function announce(message) {
  announcer.textContent = "";

  requestAnimationFrame(() => { announcer.textContent = message; });
}
