/* catalogo.js · Integrante B · catalogo.html
   Construye la tabla «Colección General» desde data/catalogo.json.
   Completa los TODO en orden, con la guía abierta (E02). */

// TODO B1 Referencias (ya escritas)
const cuerpoCatalogo = document.querySelector("#cuerpo-catalogo");
const estadoCatalogo = document.querySelector("#estado-catalogo");

// B2 Función auxiliar YA RESUELTA: una celda <td> con su texto y, si se indica, su atributo headers.
//   crearCeldaLibro("Jon Duckett")                → <td>Jon Duckett</td>
//   crearCeldaLibro(1, "lib-3 ej-sala")           → <td headers="lib-3 ej-sala">1</td>
function crearCeldaLibro(texto, headers) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (headers) td.setAttribute("headers", headers);
  return td;
}

// TODO B3 crearFilaLibro(libro, numero): un <tr> igual a los del Laboratorio 3.
function crearFilaLibro(libro, numero) {
  const id = `lib-${numero}`;
  const fila = document.createElement("tr");

  const th = document.createElement("th");
  th.scope = "row";
  th.id = id;
  const cite = document.createElement("cite");
  cite.textContent = libro.titulo;
  th.append(cite);

  const disponibles = crearCeldaLibro(libro.disponibles, `${id} ej-dom ej-dom-disp`);
  if (libro.disponibles === 0) {
    disponibles.classList.add("agotado");
  }

  fila.append(
    th,
    crearCeldaLibro(libro.autor),
    crearCeldaLibro(libro.anio),
    crearCeldaLibro(libro.enSala, `${id} ej-sala`),
    crearCeldaLibro(libro.ejemplares, `${id} ej-dom ej-dom-total`),
    disponibles
  );

  return fila;
}

// TODO B4 cargarCatalogo(): fetch, estados de carga y error, y las filas en la tabla.
async function cargarCatalogo() {
  estadoCatalogo.classList.remove("con-error");
  estadoCatalogo.textContent = "Cargando el catálogo...";

  try {
    const respuesta = await fetch("data/catalogo.json");
    if (!respuesta.ok) {
      throw new Error(`el servidor respondió ${respuesta.status}`);
    }
    const datos = await respuesta.json();
    const filas = datos.libros.map((libro, i) => crearFilaLibro(libro, i + 1));
    cuerpoCatalogo.replaceChildren(...filas);
    estadoCatalogo.textContent = "";
  } catch (error) {
    console.error("Catálogo:", error);
    estadoCatalogo.classList.add("con-error");
    estadoCatalogo.textContent = "No se pudo cargar el catálogo. ";

    const reintentar = document.createElement("button");
    reintentar.type = "button";
    reintentar.textContent = "Reintentar";
    reintentar.addEventListener("click", cargarCatalogo);
    estadoCatalogo.append(reintentar);
  }
}

// TODO B5 Quita las barras de la línea siguiente cuando cargarCatalogo esté escrita.
cargarCatalogo();