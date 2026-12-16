# Laboratorio 3 — Préstamo a domicilio con estilo

**Biblioteca Universitaria**
Desarrollo de Software V · Módulo III: Páginas web y CSS
Prof. José Peralta B. · Universidad Tecnológica de Panamá, Centro Regional de Veraguas

---

## Qué contiene este paquete

| Archivo | Qué es |
| --- | --- |
| `assets/css/base.css` | Hoja del integrante A: variables, tipografía, cabecera, menú, distribución y pie. Con sus secciones comentadas y vacías. |
| `assets/css/tablas.css` | Hoja del integrante B: las dos tablas del catálogo. |
| `assets/css/formularios.css` | Hoja del integrante C: el formulario de préstamo. |
| `assets/fonts/lora-700.woff2` | Fuente Lora (negrita) para los títulos, alojada en el sitio. |
| `assets/fonts/OFL.txt` | Licencia de la fuente (SIL Open Font License). Se conserva junto a ella. |
| `README.md` | Este archivo. Sustituye al del Laboratorio 2. |

## Qué vas a construir

El sitio del Laboratorio 2 **con su diseño**: las mismas tres páginas, sin
contenido nuevo, ahora con tres hojas de estilo escritas por el equipo, solo
con CSS (sin Bootstrap ni otro framework).

| Ejercicio | Hoja | Página donde se ve | Qué practica |
| --- | --- | --- | --- |
| E01 | `base.css` | Las tres | Variables, fuente propia, cabecera y menú con Flexbox, distribución con Grid y *Mobile First*. |
| E02 | `tablas.css` | `catalogo.html` | Tablas legibles y adaptables: contenedor desplazable, columna fija con `sticky`, estados. |
| E03 | `formularios.css` | `prestamo.html` | Formulario en una columna en el teléfono y dos desde 48em, estados de validación y objetivos de 24 px. |

## Se trabaja en equipo

Los mismos equipos del Laboratorio 2, en un **repositorio nuevo**:

| Dónde | Qué va |
| --- | --- |
| `2026ii-dsv-lab03-4gs121-eqEE` | El repositorio del equipo para este laboratorio. Parte de una copia del `docs/` del Laboratorio 2. |
| `docs/modulos/m03-css/lab03-biblioteca/` | La copia final en el portafolio de **cada** integrante. |

## Dónde va

```
lab03-biblioteca/
├── README.md                 ← este archivo
├── index.html                ← nuevas hojas y aria-current
├── catalogo.html             ← ídem + dos clases de estado
├── prestamo.html             ← nuevas hojas y aria-current
└── assets/
    ├── css/
    │   ├── base.css          ← E01 (A)
    │   ├── tablas.css        ← E02 (B)
    │   └── formularios.css   ← E03 (C)
    ├── fonts/                ← Lora y su licencia
    └── img/logo-biblioteca.svg
```

`biblioteca-base.css` del Laboratorio 2 **se elimina**: la sustituyen las tres
hojas.

## Cómo empezar

1. Un integrante crea el repositorio del equipo, público, añade a los demás
   como colaboradores y sube el `docs/` del Laboratorio 2.
2. En una primera rama, ese integrante sustituye el `README.md`, copia la
   carpeta `assets/` de este paquete, elimina `biblioteca-base.css` y enlaza
   las tres hojas en las tres páginas. La fusiona con un pull request.
3. Después, cada integrante trabaja su hoja en una rama propia; la integra
   con un pull request que revisa otro integrante.

## Antes de entregar

1. Revisa las tres páginas a **320 px**, a **768 px** y a **1280 px** con el
   modo dispositivo (**Ctrl+Shift+M**) y la consola abierta (**F12** o
   **Ctrl+Shift+I**): sin desplazamiento horizontal y sin recursos bloqueados.
2. Valida las tres hojas en <https://jigsaw.w3.org/css-validator/> y pasa
   Lighthouse (accesibilidad 90 o más) en las tres páginas.
3. Cada integrante copia la versión final en
   `docs/modulos/m03-css/lab03-biblioteca/` de su portafolio y registra la
   ficha del laboratorio en `docs/modulos/index.html`.
4. Confirma y sube, desde tu portafolio:

   ```bash
   git add docs/modulos/m03-css/lab03-biblioteca docs/modulos/index.html
   git commit -m "Laboratorio 3: diseño del sitio de préstamo a domicilio"
   git push
   ```

5. Cada integrante sube a Moodle la evidencia del equipo, con **su** nombre de
   archivo (`4GS121-NN_Apellido-Nombre_M03_Lab03.pdf`) y **sus** conclusiones.

## Recuerda

- Los datos del equipo siguen **en la cabecera** de las tres páginas.
- La política de seguridad no cambia: la fuente va alojada en el sitio, así que
  `'self'` basta.
- Nada de `!important`, de anchos fijos en `px` para el diseño ni de
  `user-scalable=no`.
