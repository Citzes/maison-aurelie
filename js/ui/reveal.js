const UMBRAL = 0.12;

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.intersectionRatio >= UMBRAL) entry.target.classList.add("is-visible");
    else if (!entry.isIntersecting) entry.target.classList.remove("is-visible");
  });
}, { threshold: [0, UMBRAL], rootMargin: "0px 0px -40px 0px" });

export function observeReveal(root = document) {
  root.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}
