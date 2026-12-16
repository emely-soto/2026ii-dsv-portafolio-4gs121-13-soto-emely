"use strict";

function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }
  return `B/. ${valor.toFixed(2)}`;
}

// ==================================================
// REFERENCIAS
// ==================================================

const tablaServicios = document.querySelector("#tabla-servicios");
const sinResultados = document.querySelector("#sin-resultados");
const filtroCategoria = document.querySelector("#filtro-categoria");
const filtroEspecie = document.querySelector("#filtro-especie");
const buscar = document.querySelector("#buscar");
const listaPlan = document.querySelector("#lista-plan");
const planVacio = document.querySelector("#plan-vacio");
const totalPlan = document.querySelector("#total-plan");
const formSolicitud = document.querySelector("#form-solicitud");
const resumen = document.querySelector("#resumen");

const estadoCarga = document.querySelector("#estado-carga");
const mensajeCarga = document.querySelector("#mensaje-carga");
const btnReintentar = document.querySelector("#btn-reintentar");

let servicios = [];

const plan = [];

// ==================================================
// TABLA DE SERVICIOS
// ==================================================

function crearCelda(texto, clase) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (clase) td.classList.add(clase);
  return td;
}

function crearFila(servicio) {
  const fila = document.createElement("tr");
  fila.dataset.codigo = servicio.codigo;

  fila.append(
    crearCelda(servicio.codigo),
    crearCelda(servicio.nombre),
    crearCelda(servicio.categoria),
    crearCelda(
      formatearPrecio(servicio.precioPerro),
      servicio.precioPerro === null ? "no-aplica" : ""
    ),
    crearCelda(
      formatearPrecio(servicio.precioGato),
      servicio.precioGato === null ? "no-aplica" : ""
    )
  );

  const boton = document.createElement("button");
  boton.type = "button";
  boton.dataset.codigo = servicio.codigo;

  const celdaBoton = document.createElement("td");
  celdaBoton.append(boton);
  fila.append(celdaBoton);

  if (plan.includes(servicio.codigo)) {
    fila.classList.add("en-plan");
    boton.textContent = "En el plan";
    boton.disabled = true;
  } else {
    boton.textContent = "Agregar";
  }

  return fila;
}

function pintarTabla() {
  const categoria = filtroCategoria.value;
  const texto = buscar.value.trim().toLowerCase();

  const visibles = servicios.filter((s) =>
    (categoria === "todas" || s.categoria === categoria) &&
    s.nombre.toLowerCase().includes(texto)
  );

  tablaServicios.replaceChildren(...visibles.map(crearFila));
  sinResultados.hidden = visibles.length > 0;
}

// ==================================================
// FILTROS
// ==================================================

function llenarCategorias() {
  const categorias = [
    ...new Set(servicios.map((s) => s.categoria))
  ];

  const opciones = categorias.map((categoria) => {
    const opcion = document.createElement("option");
    opcion.value = categoria;
    opcion.textContent = categoria;
    return opcion;
  });

  filtroCategoria.append(...opciones);
}

filtroCategoria.addEventListener("change", pintarTabla);
buscar.addEventListener("input", pintarTabla);
filtroEspecie.addEventListener("change", pintarPlan);

// ==================================================
// MI PLAN
// ==================================================

function precioSegunEspecie(servicio) {
  return filtroEspecie.value === "perro"
    ? servicio.precioPerro
    : servicio.precioGato;
}

function pintarPlan() {
  const elegidos = plan.map((codigo) =>
    servicios.find((s) => s.codigo === codigo)
  );

  const items = elegidos.map((servicio) => {
    const li = document.createElement("li");
    li.dataset.codigo = servicio.codigo;

    const precio = precioSegunEspecie(servicio);
    const texto = document.createElement("span");

    texto.textContent = precio === null
      ? `${servicio.nombre} · no aplica a esta especie`
      : `${servicio.nombre} · ${formatearPrecio(precio)}`;

    if (precio === null) {
      texto.classList.add("no-suma");
    }

    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.textContent = "Quitar";

    li.append(texto, quitar);
    return li;
  });

  listaPlan.replaceChildren(...items);

  planVacio.hidden = plan.length > 0;

  const total = elegidos.reduce(
    (suma, s) => suma + (precioSegunEspecie(s) ?? 0),
    0
  );

  totalPlan.textContent = formatearPrecio(total);
}

tablaServicios.addEventListener("click", (event) => {
  const boton = event.target.closest("button[data-codigo]");

  if (!boton) return;

  const codigo = boton.dataset.codigo;

  if (!plan.includes(codigo)) {
    plan.push(codigo);
    pintarTabla();
    pintarPlan();
  }
});

listaPlan.addEventListener("click", (event) => {
  const boton = event.target.closest("button");

  if (!boton) return;

  const codigo = boton.closest("li").dataset.codigo;

  plan.splice(plan.indexOf(codigo), 1);

  pintarTabla();
  pintarPlan();
});

// ==================================================
// SOLICITUD CON VALIDACIÓN
// ==================================================

const { dueno, correo, mascota, fecha } =
  formSolicitud.elements;

const campos = [dueno, correo, mascota, fecha];

function mensajePara(campo) {
  const v = campo.validity;

  if (v.valueMissing) {
    return "Este dato es obligatorio.";
  }

  if (v.typeMismatch) {
    return "Escribe un correo válido, por ejemplo nombre@dominio.com.";
  }

  if (v.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }

  if (v.customError) {
    return campo.validationMessage;
  }

  return "";
}

function mostrarError(campo) {
  document.querySelector(`#error-${campo.id}`).textContent =
    mensajePara(campo);

  campo.classList.toggle("invalido", !campo.validity.valid);
}

function revisarFecha() {
  fecha.setCustomValidity("");

  if (fecha.value) {
    const dia = new Date(`${fecha.value}T12:00`).getDay();

    if (dia === 0) {
      fecha.setCustomValidity(
        "La clínica no atiende los domingos."
      );
    }
  }
}

formSolicitud.addEventListener("input", (event) => {
  const campo = event.target;

  if (!campos.includes(campo)) return;

  if (campo === fecha) {
    revisarFecha();
  }

  mostrarError(campo);
});

formSolicitud.addEventListener("submit", (event) => {
  event.preventDefault();

  revisarFecha();
  campos.forEach(mostrarError);

  if (!formSolicitud.checkValidity()) {
    campos.find((c) => !c.validity.valid).focus();
    resumen.textContent = "Revisa los datos marcados.";
    return;
  }

  if (plan.length === 0) {
    resumen.textContent =
      "Agrega al menos un servicio a tu plan antes de enviar la solicitud.";
    return;
  }

  const datos = Object.fromEntries(
    new FormData(formSolicitud)
  );

  const solicitud = {
    ...datos,
    especie: filtroEspecie.value,
    servicios: [...plan],
    total: totalPlan.textContent,
  };

  console.log("Solicitud enviada:", solicitud);

  resumen.textContent =
    `Gracias, ${solicitud.dueno}. Recibimos la solicitud para ${solicitud.mascota} ` +
    `(${plan.length} servicio(s), ${solicitud.total}) para el ${solicitud.fecha}. ` +
    `Te escribiremos a ${solicitud.correo}.`;

  formSolicitud.reset();
});

// ==================================================
// MÓDULO IV · PRÁCTICA 3
// CARGA DE DATOS CON FETCH
// ==================================================

const controles = [
  filtroCategoria,
  filtroEspecie,
  buscar,
  formSolicitud.querySelector("button")
];

async function cargarServicios() {

  // Estado de carga
  estadoCarga.classList.remove("con-error");
  mensajeCarga.textContent = "Cargando servicios…";
  btnReintentar.hidden = true;

  controles.forEach((control) => {
    control.disabled = true;
  });

  try {
    const respuesta = await fetch("data/servicios.json");

    if (!respuesta.ok) {
      throw new Error(
        `el servidor respondió ${respuesta.status} (${respuesta.statusText})`
      );
    }

    const datos = await respuesta.json();

    servicios = datos.servicios;

    console.log(
      `Servicios cargados: ${servicios.length} (actualizado el ${datos.actualizado})`
    );

    filtroCategoria.replaceChildren(
      filtroCategoria.options[0]
    );

    llenarCategorias();
    pintarTabla();
    pintarPlan();

    mensajeCarga.textContent = "";

  } catch (error) {

    console.error(
      "No se pudieron cargar los servicios:",
      error
    );

    estadoCarga.classList.add("con-error");

    if (error instanceof TypeError) {

      mensajeCarga.textContent =
        "No se pudo conectar para leer los servicios. " +
        "Revisa que la página se abra con un servidor (http://), no con doble clic.";

    } else if (error instanceof SyntaxError) {

      mensajeCarga.textContent =
        "El archivo de servicios no tiene un formato JSON válido.";

    } else {

      mensajeCarga.textContent =
        `No se pudieron leer los servicios: ${error.message}.`;

    }

    btnReintentar.hidden = false;

  } finally {

    controles.forEach((control) => {
      control.disabled = false;
    });

  }
}

// Botón Reintentar
btnReintentar.addEventListener("click", cargarServicios);

// ==================================================
// INICIO
// ==================================================

pintarPlan();
cargarServicios();