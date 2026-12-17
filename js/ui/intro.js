const listos = [];

export function alTerminarIntro(fn) {
  if (!document.documentElement.classList.contains("is-intro") && !document.documentElement.classList.contains("is-intro-exit")) fn();
  else listos.push(fn);
}

export function playIntro({ onStart } = {}) {
  const root = document.documentElement;
  if (!root.classList.contains("is-intro")) return;

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const maxWait = new Promise((resolve) => setTimeout(resolve, 1200));

  Promise.race([fontsReady, maxWait]).then(() => {
    onStart?.();
    root.classList.add("is-intro-play");
    setTimeout(() => {
      root.classList.add("is-intro-exit");
      root.classList.remove("is-intro", "is-intro-play");
    }, 2600);
    setTimeout(() => {
      root.classList.add("is-intro-fin");
      root.classList.remove("is-intro-exit");
      setTimeout(() => root.classList.remove("is-intro-fin"), 700);
      listos.splice(0).forEach((fn) => fn());
    }, 4900);
  });
}
