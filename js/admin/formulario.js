import { el } from "../ui/dom.js";

let contador = 0;

const resolver = (valor, valores) => (typeof valor === "function" ? valor(valores) : valor);

function control(campo, valor, valores, id) {
  const comunes = { id, name: campo.name };
  if (campo.required) comunes.required = true;
  if (resolver(campo.readonly, valores)) comunes.readonly = true;
  const deshabilitado = resolver(campo.disabled, valores);

  switch (campo.type) {
    case "textarea":
    case "lines": {
      const texto = campo.type === "lines" ? (valor ?? []).join("\n") : (valor ?? "");
      const nodo = el("textarea", { attrs: { ...comunes, rows: campo.rows ?? 3, maxlength: campo.maxlength ?? 5000 } });
      nodo.value = texto;
      return nodo;
    }
    case "select": {
      const opciones = resolver(campo.options, valores);
      const nodo = el("select", { attrs: comunes }, [
        campo.placeholder ? el("option", { text: campo.placeholder, attrs: { value: "" } }) : null,
        ...opciones.map(([valorOpcion, etiqueta]) => el("option", { text: etiqueta, attrs: { value: valorOpcion } })),
      ]);
      nodo.value = valor ?? "";
      nodo.disabled = Boolean(deshabilitado);
      return nodo;
    }
    case "checkbox": {
      const nodo = el("input", { attrs: { ...comunes, type: "checkbox" } });
      nodo.checked = Boolean(valor);
      nodo.disabled = Boolean(deshabilitado);
      return nodo;
    }
    case "checks": {
      const elegidos = new Set(valor ?? []);
      const opciones = resolver(campo.options, valores);
      if (!opciones.length) return el("p", { className: "admin-field__empty", text: campo.vacio ?? "Sin opciones disponibles." });
      return el("div", { className: "admin-checks" }, opciones.map(([valorOpcion, etiqueta]) => {
        const casilla = el("input", { attrs: { type: "checkbox", name: campo.name, value: valorOpcion } });
        casilla.checked = elegidos.has(valorOpcion);
        return el("label", { className: "admin-check" }, [casilla, el("span", { text: etiqueta })]);
      }));
    }
    default: {
      const atributos = { ...comunes, type: campo.type ?? "text" };
      ["min", "max", "step", "maxlength", "placeholder", "pattern", "autocomplete"].forEach((clave) => {
        if (campo[clave] !== undefined) atributos[clave] = campo[clave];
      });
      if (campo.type === "list") atributos.type = "text";
      const nodo = el("input", { attrs: atributos });
      nodo.value = campo.type === "list" ? (valor ?? []).join(", ") : (valor ?? "");
      return nodo;
    }
  }
}

export function construirCampos(campos, valores) {
  return campos
    .filter((campo) => !campo.showIf || campo.showIf(valores))
    .map((campo) => {
      const id = `af-${campo.name}-${++contador}`;
      const ayuda = resolver(campo.help, valores);
      const ayudaId = ayuda ? `${id}-ayuda` : null;
      const nodo = control(campo, valores[campo.name], valores, id);
      if (ayudaId) nodo.setAttribute("aria-describedby", ayudaId);
      const etiqueta = campo.type === "checks"
        ? el("p", { className: "admin-field__label", text: campo.label, attrs: { id: `${id}-label` } })
        : el("label", { className: "admin-field__label", text: campo.label + (campo.required ? " *" : ""), attrs: { for: id } });
      if (campo.type === "checks" && nodo.classList.contains("admin-checks")) {
        nodo.setAttribute("role", "group");
        nodo.setAttribute("aria-labelledby", `${id}-label`);
      }
      return el("div", { className: `admin-field admin-field--${campo.type ?? "text"}${campo.wide ? " admin-field--wide" : ""}`, dataset: { campo: campo.name } }, [
        campo.type === "checkbox" ? el("label", { className: "admin-check" }, [nodo, el("span", { text: campo.label })]) : etiqueta,
        campo.type === "checkbox" ? null : nodo,
        ayuda ? el("p", { className: "admin-field__help", text: ayuda, attrs: { id: ayudaId } }) : null,
      ]);
    });
}

export function leerCampos(form, campos, previos = {}) {
  const valores = { ...previos };
  campos.forEach((campo) => {
    const nodos = form.querySelectorAll(`[name="${campo.name}"]`);
    if (!nodos.length) return;
    switch (campo.type) {
      case "checkbox": valores[campo.name] = nodos[0].checked; break;
      case "checks": valores[campo.name] = [...nodos].filter((nodo) => nodo.checked).map((nodo) => nodo.value); break;
      case "lines": valores[campo.name] = nodos[0].value.split("\n").map((linea) => linea.trim()).filter(Boolean); break;
      case "list": valores[campo.name] = nodos[0].value.split(",").map((item) => item.trim()).filter(Boolean); break;
      case "number": valores[campo.name] = nodos[0].value === "" ? null : Number(nodos[0].value); break;
      default: valores[campo.name] = nodos[0].value.trim();
    }
  });
  return valores;
}
