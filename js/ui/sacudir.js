export function sacudir(...elementos) {
  for (const elemento of elementos.flat()) {
    if (!elemento) continue;
    elemento.classList.remove("sacude");
    void elemento.offsetWidth;
    elemento.classList.add("sacude");
    elemento.addEventListener("animationend", () => elemento.classList.remove("sacude"), { once: true });
  }
}
