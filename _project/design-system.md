# Sistema de diseño — Leídos

> Marca creada en Foundation (el dueño no tenía una). Sencilla y tranquila, como la página de un libro, con un solo acento naranja. Las pantallas se diseñan en cada slice; aquí solo está la base.

## Tono de voz
- Tutea al dueño. Cercano, breve y claro; sin jerga técnica ni signos de exclamación.
- Los botones dicen qué pasa: verbo + objeto.
- Los errores dicen qué hacer para arreglarlo, sin culpar.
- **Botón:** "Guardar libro".
- **Error:** "Escribe el título del libro para guardarlo."

## Referencias
- El dueño no tiene referencias de apps que le gusten o no le gusten.
- Le gusta el naranja: es el color de acento.
- Aceptó la propuesta de una app sencilla y tranquila: fondo color papel, texto oscuro y un solo acento.

## Colores
Dos modos, claro y oscuro: la app sigue el modo del celular. Contraste medido con la fórmula de WCAG 2.x, contra el fondo y contra la superficie (se anota el menor).

| Token | Uso | Claro | Oscuro | Contraste medido (claro · oscuro) |
|---|---|---|---|---|
| `background` | Fondo de la página | `#FAF6EF` | `#1C1917` | — |
| `surface` | Fondo de tarjetas y campos | `#FFFFFF` | `#292524` | — |
| `foreground` | Texto principal (títulos de libros) | `#2B2622` | `#F5EFE6` | 13,89 · 13,27 |
| `muted-foreground` | Texto secundario (autor, ayudas) | `#6B6259` | `#B5ABA0` | 5,54 · 6,72 |
| `primary` | Acento: botón principal, enlaces | `#B3480F` | `#F08A4B` | 5,06 · 6,10 |
| `primary-foreground` | Texto sobre `primary` | `#FFFFFF` | `#1C1917` | 5,45 · 7,03 |
| `border` | Bordes de campos y separadores | `#8C8178` | `#8A8079` | 3,53 · 3,93 |
| `destructive` | Mensajes de error | `#B42318` | `#F97066` | 6,10 · 5,44 |
| `focus-ring` | Contorno de foco del teclado | `#B3480F` | `#F08A4B` | 5,06 · 6,10 |

## Letras
- **Texto:** la letra del sistema del celular (`system-ui`, sans serif): se lee bien y carga al instante.
- **Nombre "Leídos" y títulos de pantalla:** serif del sistema (`Georgia`, `serif`), para el aire de libro. Android no trae Georgia: ahí se ve la serif propia del celular, y se acepta.
- **Escala (px):** 14 (texto secundario) · 16 (texto base) · 20 (subtítulo) · 28 (título de pantalla).
- **Peso:** 400 normal, 600 para títulos y botones.
- **Interlineado:** 1,5 en texto; 1,2 en títulos.

## Espacios y formas
- **Escala de espacios (px):** 4 · 8 · 12 · 16 · 24 · 32 · 48.
- **Bordes redondeados:** 8 px en campos, botones y tarjetas.
- **Borde de campos:** 1 px de `border`.
- **Ancho máximo del contenido:** 560 px, centrado; en el celular, todo el ancho con 16 px a los lados.

## Accesibilidad
- Contraste AA: 4,5:1 en texto normal; 3:1 en texto grande, bordes e iconos. Todos los pares de arriba cumplen.
- Letra mínima: 14 px; en campos de texto, 16 px (así el celular no hace zoom al escribir).
- Área táctil mínima: 44 × 44 px.
- El foco del teclado siempre se ve: contorno `focus-ring` de 2 px, separado 2 px del elemento, para que quede sobre el fondo y no pegado al botón (que es del mismo color).
- Un error no se comunica solo con color: va con texto.

## Logo
Sin logo en el MVP: el nombre "Leídos" en la serif. El logo queda para después del MVP.
