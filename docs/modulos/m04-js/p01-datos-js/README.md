# Práctica 1 — Datos de ConSentidos en JavaScript

**Sitio de la Clínica Veterinaria ConSentidos**
Desarrollo de Software V · Módulo IV: Interfaces interactivas con JavaScript · Unidad 1
Prof. José Peralta B. · Universidad Tecnológica de Panamá, Centro Regional de Veraguas

---

## Qué contiene este paquete

| Archivo | Qué es | ¿Lo modificas? |
| --- | --- | --- |
| `presupuesto.html` | Página nueva del sitio. Carga los tres scripts con `defer`. | Solo tus datos de la cabecera |
| `assets/js/salida.js` | Función auxiliar `mostrar(titulo, contenido, tipo)` que escribe en la página. | **No** |
| `assets/css/salida.css` | Estilos de los bloques que escribe `mostrar()`. | No |
| `assets/js/servicios.js` | Arreglo `SERVICIOS` con tres servicios de ejemplo. | **Sí**: complétalo |
| `assets/js/practica01.js` | Programa principal con los `TODO` numerados igual que en la guía (1.2, 2.1, 3.1…). | **Sí** |
| `README.md` | Este archivo. Sustituye al de la Práctica 3 del Módulo III. | No |

## Qué vas a hacer

Representar los servicios de la clínica como **datos** y procesarlos con lo visto
en la Unidad 1:

1. Completar `SERVICIOS` (8 o más) y revisarlo con `console.table`.
2. Escribir la función pura `formatearPrecio(valor)`.
3. Mostrar los servicios de una categoría con `filter`, `map` y desestructuración.
4. Calcular con `reduce` el costo de un plan de vacunación.
5. Escribir la clase `Cita` con un campo privado y validación con `throw`.
6. Registrar una cita válida y dos inválidas con `try...catch`.

Además, en `tarifas.html` agregas un enlace a `presupuesto.html`.

## Dónde va

```
docs/modulos/m04-js/p01-datos-js/
```

1. Copia la carpeta `docs/modulos/m03-css/p03-adaptable/` como
   `docs/modulos/m04-js/p01-datos-js/`.
2. Copia encima el contenido de este paquete.
3. Abre `presupuesto.html` (con Live Server o doble clic) y la consola (**F12**).
4. Completa los `TODO`, recarga y revisa que no haya errores inesperados.

Cuando termines, agrega la ficha **«M04 · Práctica 1 · Datos en JavaScript»**
en `docs/modulos/index.html`, haz *commit* y *push*, y comprueba la página
publicada en GitHub Pages.

## Recuerda

- Todo el JavaScript va en archivos `.js`: la CSP bloquea el código dentro del HTML.
- `mostrar()` usa el DOM, que se estudia en la Unidad 2. Aquí solo la llamas.
