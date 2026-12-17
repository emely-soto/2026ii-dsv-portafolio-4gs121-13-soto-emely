# Práctica 4 — El presupuesto de ConSentidos organizado en módulos

**Sitio de la Clínica Veterinaria ConSentidos**
Desarrollo de Software V · Módulo IV: Interfaces interactivas con JavaScript · Unidad 3
Prof. José Peralta B. · Universidad Tecnológica de Panamá, Centro Regional de Veraguas

---

## Cómo usar este paquete

1. Copia tu carpeta `docs/modulos/m04-js/p03-fetch/` como `docs/modulos/m04-js/p04-modulos/`.
2. Copia encima el contenido de este paquete: reemplaza `presupuesto.html` y agrega la carpeta `assets/js/presupuesto/`.
3. Deja tu `assets/js/presupuesto.js` de la Práctica 3 abierto a un lado: de ahí sale todo el código. Al terminar, bórralo.
4. Trabaja **siempre** con un servidor local (Live Server o `python -m http.server`): los módulos no cargan con `file://`.

| Archivo | Qué es | ¿Lo modificas? |
| --- | --- | --- |
| `presupuesto.html` | Igual que en la Práctica 3, pero carga un único `<script type="module">`. | Solo tus datos de la cabecera |
| `assets/js/presupuesto/formato.js` | Completo: es el modelo de un módulo. | No |
| `api.js` | Esqueleto (Paso 1.2). | **Sí** |
| `plan.js` | Esqueleto del estado compartido (Paso 2). | **Sí** |
| `estado.js` | Esqueleto de la función fábrica (Paso 3). | **Sí** |
| `tabla.js`, `solicitud.js` | Funciones ya declaradas: copias su cuerpo desde tu Práctica 3 (Paso 4). | **Sí** |
| `main.js` | Esqueleto del punto de entrada (Paso 5). | **Sí** |

## Comprobación final (Paso 6)

En la consola de la página publicada, `typeof servicios`, `typeof plan` y `typeof cargarServicios` deben responder `"undefined"`: nada de tu programa queda en el ámbito global, y la página funciona igual que en la Práctica 3.

Ficha del portafolio: «M04 · Práctica 4 · Módulos». Evidencia: `GRUPO-NN_Apellido-Nombre_M04_Pra04.pdf`.
