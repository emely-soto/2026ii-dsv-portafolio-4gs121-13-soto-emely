# Práctica 3 — ConSentidos adaptable

**Sitio de la Clínica Veterinaria ConSentidos**
Desarrollo de Software V · Módulo III: Páginas web y CSS · Unidad 3
Prof. José Peralta B. · Universidad Tecnológica de Panamá, Centro Regional de Veraguas

---

## Qué contiene este paquete

| Archivo | Qué es |
| --- | --- |
| `assets/css/adaptable.css` | Tu hoja de diseño adaptable, con sus cinco secciones comentadas. La completas tú. |
| `README.md` | Este archivo. Sustituye al de la Práctica 2. |

No hay fotos nuevas: usas las de la Práctica 2.

## Qué vas a hacer

Vas a hacer adaptable el sitio con lo visto en la Unidad 3, **solo con CSS
nativo** (sin Bootstrap ni otro framework) y escribiendo con *Mobile First*:

1. **Menú** con Flexbox y `gap`, que corrige el desalineado de las opciones
   en el teléfono.
2. **Tarjetas de servicios** en una cuadrícula con
   `repeat(auto-fit, minmax(...))`: sin media queries.
3. **Títulos** con tipografía fluida (`clamp()`).
4. **Figura flotante** que solo flota desde `@media (width >= 48em)`.
5. Comprobar el **Reajuste (Reflow)** a 320 px y los **objetivos táctiles**
   de al menos 24 × 24 px.

## Dónde va

```
docs/modulos/m03-css/p03-adaptable/
```

Cuando termines:

```
p03-adaptable/
├── README.md              ← este archivo
├── index.html             ← enlace a adaptable.css
├── servicios.html         ← ídem + tarjetas de servicios
├── componentes.html       ← enlace a adaptable.css
├── tarifas.html           ← ídem
├── cita.html              ← ídem
├── revision.html          ← ídem
├── paginas/
│   └── test.html          ← sin cambios
└── assets/
    └── css/
        ├── consentidos.css   ← sin cambios
        ├── tema.css          ← sin cambios
        ├── maquetacion.css   ← el de tu Práctica 2, sin cambios
        └── adaptable.css     ← nuevo, de este paquete
```

## Cómo empezar

1. Copia **toda** la carpeta `docs/modulos/m03-css/p02-maquetacion/` y pégala
   como `docs/modulos/m03-css/p03-adaptable/`.
2. Sustituye su `README.md` por el de este paquete y copia la carpeta
   `assets/` del paquete encima de la que ya tienes (solo añade un archivo).
3. Abre con **Live Server** y sigue la guía.

## Antes de entregar

1. Revisa las seis páginas con cabecera a 320 px, a 768 px y en escritorio,
   con la consola abierta (**F12** o **Ctrl+Shift+I**) y el modo dispositivo
   (**Ctrl+Shift+M**).
2. Registra la ficha de la práctica en `docs/modulos/index.html`.
3. Confirma y sube:

   ```bash
   git add docs/modulos/m03-css/p03-adaptable docs/modulos/index.html
   git commit -m "M03 Práctica 3: ConSentidos adaptable"
   git push
   ```

4. Sube a Moodle el PDF de evidencia, con el nombre exacto
   `4GS121-NN_Apellido-Nombre_M03_Pra03.pdf`.

## Recuerda

- `consentidos.css`, `tema.css` y `maquetacion.css` no se modifican: todo tu
  trabajo de estilo va en `adaptable.css`.
- Nada de `!important`, de anchos fijos en `px` para el diseño ni de
  `user-scalable=no`.
- Tu identificación sigue **en la cabecera** de todas las páginas.
