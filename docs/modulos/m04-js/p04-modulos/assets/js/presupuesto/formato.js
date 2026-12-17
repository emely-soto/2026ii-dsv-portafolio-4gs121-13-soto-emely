/* formato.js — Funciones puras de presentación (sin DOM, sin estado).
   Práctica 4 · Paso 1. Viene completo como modelo: así queda un módulo. */

export function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }
  return `B/. ${valor.toFixed(2)}`;
}
