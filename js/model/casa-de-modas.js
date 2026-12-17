import { ErrorValidacion, requerirArreglo, requerirEnLista, hoyISO } from "./validacion.js";
import { SERVICIOS_CITA, validarHorario } from "./agenda.js";
import { crearPrenda, DIVISIONES } from "./prenda.js";
import { Coleccion, Complemento } from "./catalogo.js";
import { Cliente } from "./cliente.js";
import { Cita } from "./cita.js";
import { Cotizacion, Configuracion } from "./cotizacion.js";
import { Cotizador } from "./tarifario.js";
import { Encargo } from "./encargo.js";
import { Tecnica, Evento, Articulo } from "./editorial.js";

export class CasaDeModas {
  #colecciones = new Map();
  #prendas = new Map();
  #complementos = new Map();
  #clientes = new Map();
  #citas = new Map();
  #cotizaciones = new Map();
  #encargos = new Map();
  #contenidos = new Map();
  #perfilActivoId = null;

  static fromJSON(datos) {
    if (!datos || typeof datos !== "object") throw new ErrorValidacion("Los datos no tienen la estructura esperada.");
    const casa = new CasaDeModas();
    const errores = [];
    const contenidos = datos.contenidos ?? {};

    const cargar = (lista, nombreLista, crear, mapa, clave) => {
      let registros;
      try { registros = requerirArreglo(lista, nombreLista); }
      catch (error) { errores.push(error.message); return; }
      registros.forEach((registro, indice) => {
        try {
          const objeto = crear(registro);
          const id = objeto[clave];
          if (mapa.has(id)) errores.push(`${nombreLista}: el identificador «${id}» está repetido.`);
          else mapa.set(id, objeto);
        } catch (error) {
          errores.push(`${nombreLista} #${indice + 1}: ${error.message}`);
        }
      });
    };

    cargar(datos.colecciones, "colecciones", (d) => new Coleccion(d), casa.#colecciones, "id");
    cargar(datos.complementos, "complementos", (d) => new Complemento(d), casa.#complementos, "id");
    cargar(datos.prendas, "prendas", crearPrenda, casa.#prendas, "codigo");
    cargar(datos.clientes, "clientes", (d) => new Cliente(d), casa.#clientes, "id");
    cargar(datos.citas, "citas", (d) => new Cita(d), casa.#citas, "id");
    cargar(datos.cotizaciones, "cotizaciones", (d) => new Cotizacion(d), casa.#cotizaciones, "id");
    cargar(datos.encargos, "encargos", (d) => new Encargo(d), casa.#encargos, "id");
    cargar(contenidos.tecnicas, "técnicas", (d) => new Tecnica(d), casa.#contenidos, "id");
    cargar(contenidos.eventos, "eventos", (d) => new Evento(d), casa.#contenidos, "id");
    cargar(contenidos.articulos, "artículos", (d) => new Articulo(d), casa.#contenidos, "id");

    errores.push(...casa.verificarIntegridad());
    if (errores.length) throw new ErrorValidacion(`Se encontraron ${errores.length} problemas en los datos.`, errores);

    if (datos.perfilActivoId && casa.#clientes.has(datos.perfilActivoId)) casa.#perfilActivoId = datos.perfilActivoId;
    return casa;
  }

  verificarIntegridad() {
    const errores = [];

    this.#prendas.forEach((prenda) => {
      const coleccion = this.#colecciones.get(prenda.coleccionId);
      if (!coleccion) errores.push(`La prenda ${prenda.codigo} apunta a la colección inexistente ${prenda.coleccionId}.`);
      else if (coleccion.division !== prenda.division) errores.push(`La prenda ${prenda.codigo} (${prenda.etiquetaDivision}) está en una colección de otra división.`);
      [...new Set([...prenda.complementosCompatibles, ...prenda.detallesIncluidos])].forEach((id) => {
        const complemento = this.#complementos.get(id);
        if (!complemento) errores.push(`La prenda ${prenda.codigo} cita el complemento inexistente ${id}.`);
        else if (!complemento.esCompatibleCon(prenda.division)) errores.push(`El complemento ${id} no es compatible con ${prenda.codigo}.`);
      });
    });

    this.#colecciones.forEach((coleccion) => {
      const activas = this.prendasDeColeccion(coleccion.id).filter((prenda) => prenda.activa).length;
      if (!coleccion.activa && activas) errores.push(`La colección ${coleccion.id} está inactiva pero tiene ${activas} prendas activas.`);
    });

    const correos = new Map();
    this.#clientes.forEach((cliente) => {
      if (correos.has(cliente.correo)) errores.push(`El correo ${cliente.correo} se repite en ${correos.get(cliente.correo)} y ${cliente.id}.`);
      correos.set(cliente.correo, cliente.id);
      cliente.favoritos.forEach((codigo) => {
        if (!this.#prendas.has(codigo)) errores.push(`El cliente ${cliente.id} tiene como favorita la prenda inexistente ${codigo}.`);
      });
    });

    this.#citas.forEach((cita) => {
      if (!this.#clientes.has(cita.clienteId)) errores.push(`La cita ${cita.id} es de un cliente inexistente (${cita.clienteId}).`);
      const referencia = cita.referencia;
      if (referencia?.tipo === "prenda" && !this.#prendas.has(referencia.id)) errores.push(`La cita ${cita.id} hace referencia a la prenda inexistente ${referencia.id}.`);
      if (referencia?.tipo === "cotizacion" && !this.#cotizaciones.has(referencia.id)) errores.push(`La cita ${cita.id} hace referencia a la cotización inexistente ${referencia.id}.`);
    });

    this.#cotizaciones.forEach((cotizacion) => {
      if (!this.#clientes.has(cotizacion.clienteId)) errores.push(`La cotización ${cotizacion.id} es de un cliente inexistente.`);
      const base = cotizacion.configuracion.prendaBase;
      if (base && !this.#prendas.has(base)) errores.push(`La cotización ${cotizacion.id} parte de la prenda inexistente ${base}.`);
    });

    const cotizacionesConEncargo = new Set();
    this.#encargos.forEach((encargo) => {
      const cotizacion = this.#cotizaciones.get(encargo.cotizacionId);
      if (!cotizacion) errores.push(`El encargo ${encargo.id} parte de la cotización inexistente ${encargo.cotizacionId}.`);
      else if (cotizacion.clienteId !== encargo.clienteId) errores.push(`El encargo ${encargo.id} no pertenece al mismo cliente que su cotización.`);
      if (cotizacionesConEncargo.has(encargo.cotizacionId)) errores.push(`La cotización ${encargo.cotizacionId} tiene más de un encargo.`);
      cotizacionesConEncargo.add(encargo.cotizacionId);
    });

    this.#contenidos.forEach((contenido) => {
      contenido.prendasRelacionadas.forEach((codigo) => {
        if (!this.#prendas.has(codigo)) errores.push(`${contenido.id} enlaza la prenda inexistente ${codigo}.`);
      });
      if (contenido instanceof Evento && contenido.coleccionId && !this.#colecciones.has(contenido.coleccionId)) {
        errores.push(`El evento ${contenido.id} enlaza la colección inexistente ${contenido.coleccionId}.`);
      }
    });

    return errores;
  }

  get colecciones() { return [...this.#colecciones.values()]; }
  coleccion(id) { return this.#colecciones.get(id) ?? null; }
  coleccionesDe(division) { return this.colecciones.filter((coleccion) => coleccion.division === division); }

  prendasActivas() { return [...this.#prendas.values()].filter((prenda) => prenda.activa); }
  todasLasPrendas() { return [...this.#prendas.values()]; }
  prenda(codigo) { return this.#prendas.get(codigo) ?? null; }
  prendaPublica(codigo) { const prenda = this.prenda(codigo); return prenda?.activa ? prenda : null; }
  prendasDeColeccion(coleccionId) { return [...this.#prendas.values()].filter((prenda) => prenda.coleccionId === coleccionId); }
  prendasDestacadas() { return this.prendasActivas().filter((prenda) => prenda.destacada); }
  coleccionDe(prenda) { return this.coleccion(prenda.coleccionId); }

  complementosDe(prenda) {
    return prenda.complementosCompatibles.map((id) => this.#complementos.get(id)).filter((complemento) => complemento && prenda.admiteComplemento(complemento));
  }

  get complementos() { return [...this.#complementos.values()]; }

  get clientes() { return [...this.#clientes.values()]; }
  cliente(id) { return this.#clientes.get(id) ?? null; }
  get perfilActivo() { return this.cliente(this.#perfilActivoId); }

  seleccionarPerfil(clienteId) {
    if (!this.#clientes.has(clienteId)) throw new ErrorValidacion(`No existe el perfil ${clienteId}.`);
    this.#perfilActivoId = clienteId;
  }

  cerrarSesion() { this.#perfilActivoId = null; }

  clientePorCorreo(correo) {
    const buscado = String(correo ?? "").trim().toLowerCase();
    return this.clientes.find((cliente) => cliente.correo.toLowerCase() === buscado) ?? null;
  }

  crearCuenta(datos) {
    return this.#transaccion(() => {
      const cliente = this.guardarCliente(datos);
      this.seleccionarPerfil(cliente.id);
      return cliente;
    });
  }

  get favoritosActivos() { return this.perfilActivo?.favoritos ?? []; }

  esFavorita(codigo) { return this.perfilActivo?.esFavorito(codigo) ?? false; }

  alternarFavorito(codigo) {
    const cliente = this.perfilActivo;
    if (!cliente) throw new ErrorValidacion("Elige un perfil para guardar favoritos.");
    if (cliente.esFavorito(codigo)) {
      cliente.quitarFavorito(codigo);
      return false;
    }
    if (!this.prendaPublica(codigo)) throw new ErrorValidacion(`El diseño ${codigo} no está disponible en el catálogo.`);
    cliente.agregarFavorito(codigo);
    return true;
  }

  get citas() { return [...this.#citas.values()]; }
  get cotizaciones() { return [...this.#cotizaciones.values()]; }
  get encargos() { return [...this.#encargos.values()]; }
  citasDe(clienteId) { return this.citas.filter((cita) => cita.clienteId === clienteId); }
  cotizacionesDe(clienteId) { return this.cotizaciones.filter((cotizacion) => cotizacion.clienteId === clienteId); }
  encargosDe(clienteId) { return this.encargos.filter((encargo) => encargo.clienteId === clienteId); }
  encargoDeCotizacion(cotizacionId) { return this.encargos.find((encargo) => encargo.cotizacionId === cotizacionId) ?? null; }

  contenidos(Clase = null) {
    const todos = [...this.#contenidos.values()];
    return Clase ? todos.filter((contenido) => contenido instanceof Clase) : todos;
  }
  contenido(id) { return this.#contenidos.get(id) ?? null; }

  contenidosDePrenda(codigo) { return this.contenidos().filter((contenido) => contenido.prendasRelacionadas.includes(codigo)); }

  eventosDeColeccion(id) { return this.contenidos(Evento).filter((evento) => evento.coleccionId === id); }

  resumen() {
    const activas = this.prendasActivas();
    const porDivision = Object.fromEntries(DIVISIONES.map((division) => [division.id, activas.filter((prenda) => prenda.division === division.id).length]));
    return {
      prendasActivas: activas.length,
      prendasTotales: this.#prendas.size,
      porDivision,
      colecciones: this.#colecciones.size,
      complementos: this.#complementos.size,
      clientes: this.#clientes.size,
      citas: this.#citas.size,
      citasActivas: this.citas.filter((cita) => cita.estaActiva).length,
      cotizaciones: this.#cotizaciones.size,
      encargos: this.#encargos.size,
      tecnicas: this.contenidos(Tecnica).length,
      eventos: this.contenidos(Evento).length,
      articulos: this.contenidos(Articulo).length,
      valorCatalogo: activas.reduce((suma, prenda) => suma + prenda.precio, 0),
      prendasInactivas: this.#prendas.size - activas.length,
      citasPorEstado: Object.fromEntries(["pendiente", "confirmada", "cancelada", "realizada"].map((estado) => [estado, this.citas.filter((cita) => cita.estado === estado).length])),
      valorCotizado: this.cotizaciones.reduce((suma, cotizacion) => suma + cotizacion.total, 0),
      encargosEnCurso: this.encargos.filter((encargo) => !encargo.entregado).length,
      progresoPromedio: this.#encargos.size ? Math.round(this.encargos.reduce((suma, encargo) => suma + encargo.progreso, 0) / this.#encargos.size) : 0,
    };
  }

  #transaccion(cambio) {
    const respaldo = this.toJSON();
    try {
      const resultado = cambio();
      const errores = this.verificarIntegridad();
      if (errores.length) throw new ErrorValidacion(errores[0], errores);
      return resultado;
    } catch (error) {
      this.#restaurar(respaldo);
      throw error;
    }
  }

  #restaurar(datos) {
    const copia = CasaDeModas.fromJSON(datos);
    this.#colecciones = copia.#colecciones;
    this.#prendas = copia.#prendas;
    this.#complementos = copia.#complementos;
    this.#clientes = copia.#clientes;
    this.#citas = copia.#citas;
    this.#cotizaciones = copia.#cotizaciones;
    this.#encargos = copia.#encargos;
    this.#contenidos = copia.#contenidos;
    this.#perfilActivoId = copia.#perfilActivoId;
  }

  static siguienteId(prefijo, existentes, digitos = 3) {
    const numeros = existentes
      .filter((id) => id.startsWith(`${prefijo}-`))
      .map((id) => Number.parseInt(id.slice(prefijo.length + 1), 10))
      .filter(Number.isFinite);
    return `${prefijo}-${String(Math.max(0, ...numeros) + 1).padStart(digitos, "0")}`;
  }

  siguienteCodigoPrenda(division) {
    const prefijo = DIVISIONES.find((item) => item.id === division)?.prefijo;
    if (!prefijo) throw new ErrorValidacion("Elige una división válida.");
    return CasaDeModas.siguienteId(prefijo, [...this.#prendas.keys()], 2);
  }

  referenciasDePrenda(codigo) {
    const usos = [];
    this.cotizaciones.filter((c) => c.configuracion.prendaBase === codigo).forEach((c) => usos.push(`cotización ${c.id}`));
    this.citas.filter((c) => c.referencia?.tipo === "prenda" && c.referencia.id === codigo).forEach((c) => usos.push(`cita ${c.id}`));
    this.contenidos().filter((c) => c.prendasRelacionadas.includes(codigo)).forEach((c) => usos.push(`contenido ${c.id}`));
    return usos;
  }

  referenciasDeColeccion(id) {
    const usos = this.prendasDeColeccion(id).map((prenda) => `prenda ${prenda.codigo}`);
    this.contenidos(Evento).filter((evento) => evento.coleccionId === id).forEach((evento) => usos.push(`evento ${evento.id}`));
    return usos;
  }

  historialDeCliente(id) {
    return [
      ...this.citasDe(id).map((cita) => `cita ${cita.id}`),
      ...this.cotizacionesDe(id).map((cotizacion) => `cotización ${cotizacion.id}`),
      ...this.encargosDe(id).map((encargo) => `encargo ${encargo.id}`),
    ];
  }

  referenciasDeCotizacion(id) {
    const usos = this.encargos.filter((encargo) => encargo.cotizacionId === id).map((encargo) => `encargo ${encargo.id}`);
    this.citas.filter((cita) => cita.referencia?.tipo === "cotizacion" && cita.referencia.id === id).forEach((cita) => usos.push(`cita ${cita.id}`));
    return usos;
  }

  guardarPrenda(datos, { codigoOriginal = null } = {}) {
    const prenda = crearPrenda(datos);
    if (codigoOriginal === null && this.#prendas.has(prenda.codigo)) {
      throw new ErrorValidacion(`Ya existe una prenda con el código ${prenda.codigo}.`);
    }
    if (codigoOriginal !== null) {
      if (!this.#prendas.has(codigoOriginal)) throw new ErrorValidacion(`No existe la prenda ${codigoOriginal}.`);
      if (prenda.codigo !== codigoOriginal) throw new ErrorValidacion("El código de una prenda no se puede cambiar.");
    }
    const coleccion = this.#colecciones.get(prenda.coleccionId);
    if (!coleccion) throw new ErrorValidacion(`La colección ${prenda.coleccionId} no existe.`);
    if (coleccion.division !== prenda.division) {
      throw new ErrorValidacion(`La colección «${coleccion.nombre}» es de ${coleccion.etiquetaDivision}; no admite prendas de ${prenda.etiquetaDivision}.`);
    }
    if (prenda.activa && !coleccion.activa) throw new ErrorValidacion(`La colección «${coleccion.nombre}» está inactiva: la prenda debe quedar inactiva o cambiar de colección.`);
    [...new Set([...prenda.complementosCompatibles, ...prenda.detallesIncluidos])].forEach((id) => {
      const complemento = this.#complementos.get(id);
      if (!complemento) throw new ErrorValidacion(`El complemento ${id} no existe.`);
      if (!complemento.esCompatibleCon(prenda.division)) throw new ErrorValidacion(`«${complemento.nombre}» no es compatible con ${prenda.etiquetaDivision}.`);
    });
    return this.#transaccion(() => {
      this.#prendas.set(prenda.codigo, prenda);
      return prenda;
    });
  }

  cambiarActivacionPrenda(codigo, activa) {
    const prenda = this.prenda(codigo);
    if (!prenda) throw new ErrorValidacion(`No existe la prenda ${codigo}.`);
    if (activa && !this.coleccionDe(prenda)?.activa) throw new ErrorValidacion("No se puede activar: su colección está inactiva.");
    return this.#transaccion(() => (activa ? prenda.activar() : prenda.desactivar()));
  }

  eliminarPrenda(codigo) {
    if (!this.#prendas.has(codigo)) throw new ErrorValidacion(`No existe la prenda ${codigo}.`);
    const usos = this.referenciasDePrenda(codigo);
    if (usos.length) throw new ErrorValidacion(`No se puede eliminar ${codigo}: la usan ${usos.join(", ")}. Desactívala para ocultarla del catálogo.`);
    return this.#transaccion(() => {
      this.#prendas.delete(codigo);

      this.#clientes.forEach((cliente) => cliente.quitarFavorito(codigo));
    });
  }

  guardarColeccion(datos, { idOriginal = null } = {}) {
    const coleccion = new Coleccion(datos);
    if (idOriginal === null && this.#colecciones.has(coleccion.id)) throw new ErrorValidacion(`Ya existe una colección con el identificador ${coleccion.id}.`);
    if (idOriginal !== null) {
      const actual = this.#colecciones.get(idOriginal);
      if (!actual) throw new ErrorValidacion(`No existe la colección ${idOriginal}.`);
      if (coleccion.id !== idOriginal) throw new ErrorValidacion("El identificador de una colección no se puede cambiar.");
      const prendas = this.prendasDeColeccion(idOriginal);
      if (coleccion.division !== actual.division && prendas.length) throw new ErrorValidacion(`No se puede cambiar la división: la colección tiene ${prendas.length} prendas.`);
      const activas = prendas.filter((prenda) => prenda.activa).length;
      if (!coleccion.activa && activas) throw new ErrorValidacion(`No se puede desactivar: tiene ${activas} prendas activas. Desactívalas o muévelas antes.`);
    }
    return this.#transaccion(() => {
      this.#colecciones.set(coleccion.id, coleccion);
      return coleccion;
    });
  }

  eliminarColeccion(id) {
    if (!this.#colecciones.has(id)) throw new ErrorValidacion(`No existe la colección ${id}.`);
    const usos = this.referenciasDeColeccion(id);
    if (usos.length) throw new ErrorValidacion(`No se puede eliminar ${id}: la usan ${usos.slice(0, 4).join(", ")}${usos.length > 4 ? ` y ${usos.length - 4} más` : ""}.`);
    return this.#transaccion(() => { this.#colecciones.delete(id); });
  }

  guardarCliente(datos, { idOriginal = null } = {}) {
    const id = idOriginal ?? CasaDeModas.siguienteId("CLI", [...this.#clientes.keys()]);
    const actual = idOriginal ? this.#clientes.get(idOriginal) : null;
    if (idOriginal && !actual) throw new ErrorValidacion(`No existe el cliente ${idOriginal}.`);

    const cliente = new Cliente({ ...datos, id, favoritos: actual?.favoritos ?? [] });
    const repetido = this.clientes.find((otro) => otro.id !== id && otro.correo === cliente.correo);
    if (repetido) throw new ErrorValidacion(`El correo ${cliente.correo} ya pertenece a ${repetido.nombre} (${repetido.id}).`);
    return this.#transaccion(() => {
      this.#clientes.set(id, cliente);
      return cliente;
    });
  }

  eliminarCliente(id) {
    if (!this.#clientes.has(id)) throw new ErrorValidacion(`No existe el cliente ${id}.`);
    const historial = this.historialDeCliente(id);
    if (historial.length) throw new ErrorValidacion(`No se puede eliminar: el cliente tiene historial (${historial.join(", ")}).`);
    return this.#transaccion(() => {
      this.#clientes.delete(id);
      if (this.#perfilActivoId === id) this.#perfilActivoId = null;
    });
  }

  static TIPOS_CONTENIDO = {
    tecnica: { Clase: Tecnica, prefijo: "TEC", etiqueta: "técnica" },
    evento: { Clase: Evento, prefijo: "EVT", etiqueta: "evento" },
    articulo: { Clase: Articulo, prefijo: "ART", etiqueta: "artículo" },
  };

  tipoDeContenido(contenido) {
    return Object.entries(CasaDeModas.TIPOS_CONTENIDO).find(([, tipo]) => contenido instanceof tipo.Clase)?.[0] ?? null;
  }

  guardarContenido(tipo, datos, { idOriginal = null } = {}) {
    const definicion = CasaDeModas.TIPOS_CONTENIDO[tipo];
    if (!definicion) throw new ErrorValidacion("Tipo de contenido desconocido.");
    if (idOriginal && !(this.#contenidos.get(idOriginal) instanceof definicion.Clase)) throw new ErrorValidacion(`No existe la ${definicion.etiqueta} ${idOriginal}.`);
    const id = idOriginal ?? CasaDeModas.siguienteId(definicion.prefijo, [...this.#contenidos.keys()], 2);
    const contenido = new definicion.Clase({ ...datos, id });
    contenido.prendasRelacionadas.forEach((codigo) => {
      if (!this.#prendas.has(codigo)) throw new ErrorValidacion(`La prenda relacionada ${codigo} no existe.`);
    });
    if (contenido instanceof Evento && contenido.coleccionId && !this.#colecciones.has(contenido.coleccionId)) {
      throw new ErrorValidacion(`La colección ${contenido.coleccionId} no existe.`);
    }
    return this.#transaccion(() => {
      this.#contenidos.set(id, contenido);
      return contenido;
    });
  }

  eliminarContenido(id) {
    if (!this.#contenidos.has(id)) throw new ErrorValidacion(`No existe el contenido ${id}.`);
    return this.#transaccion(() => { this.#contenidos.delete(id); });
  }

  registrarCita(datos, ahora = new Date()) {
    const cliente = this.#clientes.get(datos.clienteId);
    if (!cliente) throw new ErrorValidacion("Elige un perfil de cliente para agendar la cita.");
    requerirEnLista(datos.servicio, SERVICIOS_CITA, "servicio");
    validarHorario(datos.fecha, datos.hora, ahora);
    const ocupada = this.citas.find((cita) => cita.estaActiva && cita.fecha === datos.fecha && cita.hora === datos.hora);
    if (ocupada) throw new ErrorValidacion(`El horario del ${datos.fecha} a las ${datos.hora} ya está ocupado. Elige otro.`);
    const propia = this.citasDe(cliente.id).find((cita) => cita.estaActiva && cita.fecha === datos.fecha);
    if (propia) throw new ErrorValidacion(`Ya tienes una cita activa ese día (${propia.id}, ${propia.hora} h). Cancélala o elige otra fecha.`);
    if (datos.fechaEvento && datos.fechaEvento < hoyISO(ahora)) throw new ErrorValidacion("La fecha del evento no puede estar en el pasado.");
    let referencia = null;
    if (datos.referencia?.tipo === "prenda") {
      if (!this.prendaPublica(datos.referencia.id)) throw new ErrorValidacion(`El diseño ${datos.referencia.id} no está disponible.`);
      referencia = { tipo: "prenda", id: datos.referencia.id };
    } else if (datos.referencia?.tipo === "cotizacion") {
      const cotizacion = this.#cotizaciones.get(datos.referencia.id);
      if (!cotizacion || cotizacion.clienteId !== cliente.id) throw new ErrorValidacion(`La cotización ${datos.referencia.id} no pertenece a este perfil.`);
      referencia = { tipo: "cotizacion", id: cotizacion.id };
    }
    const id = CasaDeModas.siguienteId("CIT", [...this.#citas.keys()], 4);
    const cita = new Cita({
      id, clienteId: cliente.id, servicio: datos.servicio, division: datos.division, fecha: datos.fecha, hora: datos.hora,
      estado: "pendiente", referencia, historial: [{ estado: "pendiente", fecha: ahora.toISOString() }],
      fechaEvento: datos.fechaEvento || null, nota: datos.nota ?? "",
    });
    return this.#transaccion(() => { this.#citas.set(id, cita); return cita; });
  }

  registrarCitaConPerfilNuevo(datosCliente, datosCita, ahora = new Date()) {
    return this.#transaccion(() => {
      const cliente = this.guardarCliente(datosCliente);
      this.seleccionarPerfil(cliente.id);
      const cita = this.registrarCita({ ...datosCita, clienteId: cliente.id }, ahora);
      return { cliente, cita };
    });
  }

  cancelarCitaDeCliente(id, clienteId, ahora = new Date()) {
    const cita = this.#citas.get(id);
    if (!cita || cita.clienteId !== clienteId) throw new ErrorValidacion("Esa cita no pertenece al perfil activo.");
    return this.cambiarEstadoCita(id, "cancelada", ahora);
  }

  cambiarEstadoCita(id, estado, ahora = new Date()) {
    const cita = this.#citas.get(id);
    if (!cita) throw new ErrorValidacion(`No existe la cita ${id}.`);
    return this.#transaccion(() => cita.cambiarEstado(estado, ahora));
  }

  eliminarCotizacion(id) {
    if (!this.#cotizaciones.has(id)) throw new ErrorValidacion(`No existe la cotización ${id}.`);
    const usos = this.referenciasDeCotizacion(id);
    if (usos.length) throw new ErrorValidacion(`No se puede eliminar ${id}: la usan ${usos.join(", ")}.`);
    return this.#transaccion(() => { this.#cotizaciones.delete(id); });
  }

  static cotizador = new Cotizador();

  cotizar(borrador) {
    const prenda = borrador.prendaBase ? this.prenda(borrador.prendaBase) : null;
    if (borrador.prendaBase && !prenda) throw new ErrorValidacion(`La prenda base ${borrador.prendaBase} ya no existe.`);
    return CasaDeModas.cotizador.calcular(borrador, { prenda, complementos: this.complementos });
  }

  guardarCotizacion(borrador, clienteId, ahora = new Date()) {
    if (!this.#clientes.has(clienteId)) throw new ErrorValidacion("Elige un perfil para guardar la cotización.");
    CasaDeModas.cotizador.validarParaGuardar(borrador);
    if (borrador.prendaBase && !this.prendaPublica(borrador.prendaBase)) throw new ErrorValidacion(`La prenda ${borrador.prendaBase} ya no está disponible como base.`);
    const { detalles } = CasaDeModas.cotizador.depurarDetalles(borrador.division, borrador.detalles ?? [], this.complementos);
    const configuracion = new Configuracion({ ...borrador, detalles });
    const { lineas } = this.cotizar(configuracion.toJSON());
    const id = CasaDeModas.siguienteId("COT", [...this.#cotizaciones.keys()], 4);
    const cotizacion = new Cotizacion({
      id, fecha: ahora.toISOString(), clienteId, configuracion,
      desglose: lineas.map(({ concepto, monto, nota }) => ({ concepto: nota ? `${concepto} (${nota})` : concepto, monto })),
    });
    return this.#transaccion(() => {
      this.#cotizaciones.set(id, cotizacion);
      return cotizacion;
    });
  }

  static SEMANAS_CONFECCION = Object.freeze({ "Estándar": 8, "A medida": 12, "Alta costura a mano": 16 });

  crearEncargo(cotizacionId, ahora = new Date()) {
    const cotizacion = this.#cotizaciones.get(cotizacionId);
    if (!cotizacion) throw new ErrorValidacion(`No existe la cotización ${cotizacionId}.`);
    const existente = this.encargoDeCotizacion(cotizacionId);
    if (existente) throw new ErrorValidacion(`La cotización ${cotizacionId} ya tiene el encargo ${existente.id}.`);
    if (!this.#clientes.has(cotizacion.clienteId)) throw new ErrorValidacion("La cotización no tiene un cliente válido.");

    CasaDeModas.cotizador.validarParaGuardar(cotizacion.configuracion.toJSON());
    const config = cotizacion.configuracion;
    if (config.prendaBase && !this.#prendas.has(config.prendaBase)) throw new ErrorValidacion(`El diseño base ${config.prendaBase} ya no existe.`);
    const semanas = CasaDeModas.SEMANAS_CONFECCION[config.confeccion] ?? 12;
    const inicio = hoyISO(ahora);
    const estimada = hoyISO(new Date(new Date(`${inicio}T12:00:00`).getTime() + semanas * 7 * 86400000));
    const id = CasaDeModas.siguienteId("ENC", [...this.#encargos.keys()], 4);
    const encargo = new Encargo({ id, cotizacionId, clienteId: cotizacion.clienteId, fechaInicio: inicio, fechaEstimada: estimada, etapasCompletadas: 0, historial: [] });
    return this.#transaccion(() => { this.#encargos.set(id, encargo); return encargo; });
  }

  avanzarEncargo(id, ahora = new Date()) {
    const encargo = this.#encargos.get(id);
    if (!encargo) throw new ErrorValidacion(`No existe el encargo ${id}.`);
    return this.#transaccion(() => encargo.avanzar(ahora));
  }

  toJSON() {
    const lista = (mapa) => [...mapa.values()].map((objeto) => objeto.toJSON());
    return {
      colecciones: lista(this.#colecciones),
      complementos: lista(this.#complementos),
      prendas: lista(this.#prendas),
      clientes: lista(this.#clientes),
      citas: lista(this.#citas),
      cotizaciones: lista(this.#cotizaciones),
      encargos: lista(this.#encargos),
      contenidos: {
        tecnicas: this.contenidos(Tecnica).map((contenido) => contenido.toJSON()),
        eventos: this.contenidos(Evento).map((contenido) => contenido.toJSON()),
        articulos: this.contenidos(Articulo).map((contenido) => contenido.toJSON()),
      },
      perfilActivoId: this.#perfilActivoId,
    };
  }
}
