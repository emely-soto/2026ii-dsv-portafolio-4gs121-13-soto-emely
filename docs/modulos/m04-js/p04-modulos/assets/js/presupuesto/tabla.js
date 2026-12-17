/* tabla.js — Tabla de servicios, filtros y panel «Mi plan».
   Práctica 4 · Paso 4.1. */

import { formatearPrecio } from "./formato.js";
import * as plan from "./plan.js";

// 4.1a Referencias

const tablaServicios = document.querySelector("#tabla-servicios");
const sinResultados = document.querySelector("#sin-resultados");
const filtroCategoria = document.querySelector("#filtro-categoria");
const filtroEspecie = document.querySelector("#filtro-especie");
const buscar = document.querySelector("#buscar");
const listaPlan = document.querySelector("#lista-plan");
const planVacio = document.querySelector("#plan-vacio");
const totalPlan = document.querySelector("#total-plan");

let servicios = [];

// 4.1b Funciones de la tabla y del plan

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

  if (plan.contiene(servicio.codigo)) {
    fila.classList.add("en-plan");
    boton.textContent = "En el plan";
    boton.disabled = true;
  } else {
    boton.textContent = "Agregar";
  }

  return fila;
}

export function pintarTabla() {
  const categoria = filtroCategoria.value;
  const texto = buscar.value.trim().toLowerCase();

  const visibles = servicios.filter((s) =>
    (categoria === "todas" || s.categoria === categoria) &&
    s.nombre.toLowerCase().includes(texto)
  );

  tablaServicios.replaceChildren(...visibles.map(crearFila));
  sinResultados.hidden = visibles.length > 0;
}

function llenarCategorias() {
  filtroCategoria.replaceChildren(filtroCategoria.options[0]);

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

function precioSegunEspecie(servicio) {
  return filtroEspecie.value === "perro"
    ? servicio.precioPerro
    : servicio.precioGato;
}

export function pintarPlan() {
  const elegidos = plan.listar().map((codigo) =>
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

  planVacio.hidden = elegidos.length > 0;

  const total = elegidos.reduce(
    (suma, s) => suma + (precioSegunEspecie(s) ?? 0),
    0
  );

  totalPlan.textContent = formatearPrecio(total);
}

// 4.1c Funciones para solicitud.js

export function totalTexto() {
  return totalPlan.textContent;
}

export function especie() {
  return filtroEspecie.value;
}

// 4.1d Cargar y mostrar los servicios

export function usarServicios(lista) {
  servicios = lista;
  llenarCategorias();
  pintarTabla();
  pintarPlan();
}

// 4.1e Eventos y suscripción al plan

export function iniciarTabla() {
  filtroCategoria.addEventListener("change", pintarTabla);
  buscar.addEventListener("input", pintarTabla);
  filtroEspecie.addEventListener("change", pintarPlan);

  tablaServicios.addEventListener("click", (event) => {
    const boton = event.target.closest("button[data-codigo]");
    if (boton) plan.agregar(boton.dataset.codigo);
  });

  listaPlan.addEventListener("click", (event) => {
    const boton = event.target.closest("button");
    if (boton) plan.quitar(boton.closest("li").dataset.codigo);
  });

  plan.alCambiar(() => {
    pintarTabla();
    pintarPlan();
  });
}