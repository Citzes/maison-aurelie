function dividirPalabras(titulo) {
  if (titulo.dataset.dividido) return;
  titulo.dataset.dividido = "true";
  let indice = 0;
  const caminar = (nodo) => {
    [...nodo.childNodes].forEach((hijo) => {
      if (hijo.nodeType === Node.ELEMENT_NODE) { caminar(hijo); return; }
      if (hijo.nodeType !== Node.TEXT_NODE || !hijo.textContent.trim()) return;
      const fragmento = document.createDocumentFragment();
      hijo.textContent.split(/(\s+)/).forEach((parte) => {
        if (!parte) return;
        if (/^\s+$/.test(parte)) { fragmento.append(document.createTextNode(parte)); return; }
        const mascara = document.createElement("span");
        mascara.className = "palabra";
        const palabra = document.createElement("span");
        palabra.textContent = parte;
        palabra.style.setProperty("--w", String(indice++));
        mascara.append(palabra);
        fragmento.append(mascara);
      });
      hijo.replaceWith(fragmento);
    });
  };
  caminar(titulo);
}

function initParalaje() {
  const visibles = new Set();
  let pendiente = false;
  const pintar = () => {
    pendiente = false;
    const alto = window.innerHeight;
    visibles.forEach((elemento) => {
      const cuadro = elemento.getBoundingClientRect();

      const posicion = (cuadro.top + cuadro.height / 2 - alto / 2) / alto;
      const fuerza = Number(elemento.dataset.parallax) || 40;
      elemento.style.setProperty("--py", `${(posicion * fuerza).toFixed(1)}px`);
    });
  };
  const pedir = () => { if (visibles.size && !pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => { if (entrada.isIntersecting) visibles.add(entrada.target); else visibles.delete(entrada.target); });
    pedir();
  });
  document.querySelectorAll("[data-parallax]").forEach((elemento) => observador.observe(elemento));
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
}

export function initScrollFx() {
  document.querySelectorAll(".section-title, .texto-revela").forEach(dividirPalabras);
  initParalaje();
}
