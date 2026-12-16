/* =====================================================================
   servicios.js — Datos de la Práctica 1 (Módulo IV)
   Los servicios de la clínica como un arreglo de objetos.
   Usa los mismos precios de tarifas.html, en balboas.
   Si un servicio no aplica a una especie, su precio vale null.
   ===================================================================== */
"use strict";

const SERVICIOS = [
  { codigo: "CON-01", nombre: "Consulta general", categoria: "consulta", precioPerro: 25, precioGato: 22, duracionMin: 30 },

  { codigo: "VAC-01", nombre: "Vacuna antirrábica", categoria: "vacunas", precioPerro: 18, precioGato: 16, duracionMin: 15 },

  { codigo: "VAC-02", nombre: "Vacuna polivalente canina", categoria: "vacunas", precioPerro: 22, precioGato: null, duracionMin: 15 },

  { codigo: "VAC-03", nombre: "Vacuna triple felina", categoria: "vacunas", precioPerro: null, precioGato: 16, duracionMin: 15 },

  { codigo: "PRE-01", nombre: "Desparasitación", categoria: "prevención", precioPerro: 15, precioGato: 13, duracionMin: 20 },

  { codigo: "EST-01", nombre: "Corte de uñas", categoria: "estética", precioPerro: 10, precioGato: 10, duracionMin: 10 },

  { codigo: "CIR-01", nombre: "Cirugía menor", categoria: "cirugía", precioPerro: 80, precioGato: 70, duracionMin: 60 },

  { codigo: "CON-02", nombre: "Consulta de urgencia", categoria: "consulta", precioPerro: 40, precioGato: 36, duracionMin: 30 }
];