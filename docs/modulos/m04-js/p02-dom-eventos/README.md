# Práctica 2 — Presupuesto interactivo de ConSentidos

**Sitio de la Clínica Veterinaria ConSentidos**
Desarrollo de Software V · Módulo IV: Interfaces interactivas con JavaScript · Unidad 2
Prof. José Peralta B. · Universidad Tecnológica de Panamá, Centro Regional de Veraguas

---

## Cómo usar este paquete

1. Copia tu carpeta `docs/modulos/m04-js/p01-datos-js/` como `docs/modulos/m04-js/p02-dom-eventos/`.
2. Copia encima el contenido de este paquete (reemplaza `presupuesto.html`).
3. Conserva tu `assets/js/servicios.js` de la Práctica 1: es el que usa esta página.
4. Abre la página con un servidor local (Live Server o `python -m http.server`).

| Archivo | Qué es | ¿Lo modificas? |
| --- | --- | --- |
| `presupuesto.html` | Filtros, tabla vacía, «Mi plan» y formulario. Carga `servicios.js` y `presupuesto.js` con `defer`. | Solo tus datos de la cabecera |
| `assets/css/presupuesto.css` | Estilos de la tabla, el plan y los mensajes (claro y oscuro). | No |
| `assets/js/presupuesto.js` | Programa con todas las funciones ya declaradas y los `TODO` numerados igual que en la guía (1.1, 1.3…). | **Sí** |

## Reglas

- Construye todo con `createElement` y `textContent`. **No uses `innerHTML`.**
- Un solo manejador delegado para los botones de la tabla y otro para los del plan.
- La consola (F12) no debe mostrar errores, salvo los de Google Fonts si trabajas sin conexión.

Ficha del portafolio: «M04 · Práctica 2 · Presupuesto interactivo». Evidencia: `GRUPO-NN_Apellido-Nombre_M04_Pra02.pdf`.
