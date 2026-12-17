/* =====================================================================
   practica01.js — Programa principal de la Práctica 1 (Módulo IV)
   Datos de ConSentidos en JavaScript.
   Emely Soto - 4GS121-13
   ===================================================================== */
"use strict";

// =====================================================================
// PASO 1 · Revisar los datos
// =====================================================================

console.table(SERVICIOS);

mostrar("Servicios registrados", `La clínica ofrece ${SERVICIOS.length} servicios.`);


// =====================================================================
// PASO 2 · Función pura para el formato de precio
// =====================================================================

function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }

  return `B/. ${valor.toFixed(2)}`;
}


// =====================================================================
// PASO 3 · filter + map: servicios de una categoría
// =====================================================================

const CATEGORIA = "vacunas";

const deLaCategoria = SERVICIOS.filter(
  (servicio) => servicio.categoria === CATEGORIA
);

const lineas = deLaCategoria.map(
  ({ nombre, precioPerro, precioGato, duracionMin }) =>
    `${nombre} · perro ${formatearPrecio(precioPerro)} · gato ${formatearPrecio(precioGato)} · ${duracionMin} min`
);

mostrar(`Servicios de la categoría «${CATEGORIA}»`, lineas);


// =====================================================================
// PASO 4 · reduce: costo de un plan de vacunación
// =====================================================================

const PLAN_CACHORRO = ["VAC-02", "VAC-02", "VAC-02", "VAC-01"];

const dosisDelPlan = PLAN_CACHORRO.map(
  (codigo) => SERVICIOS.find(
    (servicio) => servicio.codigo === codigo
  )
);

const totalPlan = dosisDelPlan.reduce(
  (total, servicio) => total + servicio.precioPerro, 0
);

mostrar("Plan de vacunación de un cachorro", [
  ...dosisDelPlan.map(
    (servicio, i) =>
      `Dosis ${i + 1}: ${servicio.nombre} · ${formatearPrecio(servicio.precioPerro)}`
  ),
  `Total del plan: ${formatearPrecio(totalPlan)}`
]);


// =====================================================================
// PASO 5 · Clase Cita con estado privado y validación
// =====================================================================

class Cita {

  #estado = "pendiente";

  constructor(mascota, codigoServicio, fecha) {

    if (!mascota?.trim()) {
      throw new Error("Falta el nombre de la mascota");
    }

    const servicio = SERVICIOS.find(
      (s) => s.codigo === codigoServicio
    );

    if (!servicio) {
      throw new Error(`El servicio ${codigoServicio} no existe`);
    }

    if (!fecha) {
      throw new RangeError("La cita necesita una fecha");
    }

    this.mascota = mascota.trim();
    this.servicio = servicio;
    this.fecha = fecha;
  }

  get estado() {
    return this.#estado;
  }

  confirmar() {
    this.#estado = "confirmada";
  }

  resumen() {
    return `${this.mascota} · ${this.servicio.nombre} · ${this.fecha} · ${this.#estado}`;
  }
}


// =====================================================================
// PASO 6 · try...catch: una cita válida y dos inválidas
// =====================================================================

const solicitudes = [
  ["Luna", "CON-01", "2026-12-10"],
  ["Rocky", "PEL-99", "2026-12-11"],
  ["Kira", "VAC-03", ""]
];

for (const [mascota, codigo, fecha] of solicitudes) {

  try {

    const cita = new Cita(mascota, codigo, fecha);

    cita.confirmar();

    mostrar("Cita registrada", cita.resumen());

  } catch (error) {

    console.error(`${error.name}: ${error.message}`);

    mostrar(
      "No se pudo registrar la cita",
      `${mascota}: ${error.message}`,
      "error"
    );
  }
}