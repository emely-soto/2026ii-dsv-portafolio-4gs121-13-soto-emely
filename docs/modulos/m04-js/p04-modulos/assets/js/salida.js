/* =====================================================================
   salida.js — Función auxiliar de la Práctica 1 (Módulo IV)
   NO MODIFIQUES ESTE ARCHIVO.

   mostrar(titulo, contenido, tipo) escribe un bloque de resultados en el
   elemento con id="salida" de la página.
     · contenido puede ser un texto o un arreglo de textos (uno por línea).
     · tipo es opcional: "error" pinta el bloque como un error.

   Ejemplos:
     mostrar("Total del plan", "B/. 40.00");
     mostrar("Vacunas", ["Antirrábica · B/. 18.00", "Triple felina · B/. 20.00"]);
     mostrar("No se pudo registrar la cita", "Falta la fecha", "error");

   Por dentro usa el DOM (document, createElement, textContent), que se
   estudia en la Unidad 2. Allí volverás a este archivo línea por línea.
   ===================================================================== */
"use strict";

function mostrar(titulo, contenido, tipo = "normal") {
  const contenedor = document.getElementById("salida");
  if (!contenedor) {
    console.warn('mostrar(): la página no tiene un elemento con id="salida".');
    return;
  }

  const bloque = document.createElement("article");
  bloque.className = tipo === "error" ? "resultado resultado-error" : "resultado";

  const encabezado = document.createElement("h3");
  encabezado.textContent = titulo;
  bloque.append(encabezado);

  if (Array.isArray(contenido)) {
    const lista = document.createElement("ul");
    for (const linea of contenido) {
      const elemento = document.createElement("li");
      elemento.textContent = String(linea); // textContent: el texto nunca se interpreta como HTML
      lista.append(elemento);
    }
    bloque.append(lista);
  } else {
    const parrafo = document.createElement("p");
    parrafo.textContent = String(contenido);
    bloque.append(parrafo);
  }

  contenedor.append(bloque);
}
