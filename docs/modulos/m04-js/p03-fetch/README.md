# Práctica 3 — Servicios de ConSentidos desde JSON con fetch

**Sitio de la Clínica Veterinaria ConSentidos**
Desarrollo de Software V · Módulo IV: Interfaces interactivas con JavaScript · Unidad 2
Prof. José Peralta B. · Universidad Tecnológica de Panamá, Centro Regional de Veraguas

---

## Cómo usar este paquete

1. Copia tu carpeta `docs/modulos/m04-js/p02-dom-eventos/` como `docs/modulos/m04-js/p03-fetch/`.
2. Copia encima el contenido de este paquete (reemplaza `presupuesto.html` y `presupuesto.css`).
3. Trabaja **siempre** con un servidor local: Live Server o `python -m http.server`.

| Archivo | Qué es | ¿Lo modificas? |
| --- | --- | --- |
| `presupuesto.html` | Igual que en la Práctica 2, sin el `<script>` de `servicios.js` y con la región `#estado-carga` y el botón **Reintentar**. | Solo tus datos de la cabecera |
| `assets/css/presupuesto.css` | Los estilos de la Práctica 2 más los del estado de carga. | No |
| `data/servicios.json` | Estructura del archivo con dos servicios de ejemplo. | **Sí**: pon aquí todos tus servicios |
| `assets/js/presupuesto.js` | Tu programa de la Práctica 2 (no viene en el paquete). | **Sí** |

## Qué vas a hacer

La guía del estudiante te lleva paso a paso, con un molde y una comprobación en cada apartado:

1. **Paso 1** · Pasa tus servicios a `data/servicios.json` (reglas del JSON).
2. **Paso 2** · Borra `servicios.js`; en tu `presupuesto.js` declara `let servicios = [];`, cambia `SERVICIOS` por `servicios` y agrega las referencias a `#estado-carga`, `#mensaje-carga` y `#btn-reintentar`.
3. **Paso 3** · Escribe `cargarServicios()` en cuatro vueltas: pedir y pintar; errores con `try...catch`; mensajes según el tipo de error; estado «cargando» con `finally`. Conecta **Reintentar**.
4. **Paso 4** · Prueba los cuatro estados: correcto, `file://`, 404 y JSON mal formado.

Ficha del portafolio: «M04 · Práctica 3 · Datos con fetch». Evidencia: `GRUPO-NN_Apellido-Nombre_M04_Pra03.pdf`.
