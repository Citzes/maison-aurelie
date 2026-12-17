export const URL_FIJA = "index.html";

export const esRuta = (texto) => typeof texto === "string" && texto.startsWith("#/");

export class Router {
  #routes = [];
  #listeners = [];
  #current = null;

  add(pattern, name) {
    const keys = [];
    const regex = new RegExp("^" + pattern.replace(/:([a-zA-Z]+)/g, (_, key) => {
      keys.push(key);
      return "([^/]+)";
    }) + "/?$");
    this.#routes.push({ name, regex, keys });
    return this;
  }

  onChange(listener) {
    this.#listeners.push(listener);
  }

  get current() {
    return this.#current;
  }

  get ruta() {
    return this.#current?.hash ?? "#/";
  }

  parse(hash = "#/") {
    const raw = esRuta(hash) ? hash.slice(1) : "/";
    const [path, queryString = ""] = raw.split("?");
    const query = Object.fromEntries(new URLSearchParams(queryString));

    for (const route of this.#routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = Object.fromEntries(route.keys.map((key, index) => [key, decodeURIComponent(match[index + 1])]));
        return { name: route.name, params, query, path, hash: `#${raw}` };
      }
    }
    return { name: "no-encontrada", params: {}, query, path, hash: `#${raw}` };
  }

  navigate(hash) {
    if (!esRuta(hash)) return;
    if (hash !== this.ruta) history.pushState({ ruta: hash }, "", URL_FIJA);
    this.#resolve(hash);
  }

  replace(hash) {
    if (!esRuta(hash)) return;
    history.replaceState({ ...(history.state ?? {}), ruta: hash }, "", URL_FIJA);
    this.#current = this.parse(hash);
  }

  enlace(hash = this.ruta) {
    return `${location.origin}${location.pathname.replace(/[^/]*$/, "")}${URL_FIJA}${hash}`;
  }

  start() {

    window.addEventListener("popstate", (event) => {
      if (esRuta(location.hash)) {
        const pegada = location.hash;
        history.replaceState({ ruta: pegada }, "", URL_FIJA);
        this.#resolve(pegada);
        return;
      }
      this.#resolve(event.state?.ruta ?? "#/");
    });

    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const enlace = event.target.closest?.('a[href^="#"]');
      if (!enlace || enlace.target === "_blank") return;
      const href = enlace.getAttribute("href");
      event.preventDefault();
      if (esRuta(href)) { this.navigate(href); return; }

      const destino = href.length > 1 && document.getElementById(decodeURIComponent(href.slice(1)));
      if (destino) {
        if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1");
        destino.focus({ preventScroll: true });
        destino.scrollIntoView({ block: "start" });
      }
    });

    const inicial = esRuta(location.hash) ? location.hash : (history.state?.ruta ?? "#/");
    history.replaceState({ ...(history.state ?? {}), ruta: inicial }, "", URL_FIJA);
    this.#resolve(inicial);
  }

  #resolve(hash) {
    const previous = this.#current;
    this.#current = this.parse(hash);
    this.#listeners.forEach((listener) => listener(this.#current, previous));
  }
}

export const router = new Router();
