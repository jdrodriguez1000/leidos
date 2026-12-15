---
name: ui-design
description: Diseña las pantallas de una slice sobre el sistema de diseño (estructura, estados, textos exactos, tokens, accesibilidad, anchos) y hace la revisión visual de lo construido con capturas. La usa el Manager en la etapa 3 de una slice con pantallas (Standard y Full, "diseñemos las pantallas de VS-003") y al cerrar la slice en Standard; en Full la carga el agente `designer` para la revisión visual por increment.
---

# Diseño de pantallas

> Genérico de VEGU 3.0. Los **valores** (colores, letras, espacios, componentes) viven solo en `_project/design-system.md`, que nace en `brand-identity`; aquí está el **cómo**. En Lite no hay diseño previo: el usuario ve las pantallas en la aceptación, en su dispositivo principal y en el celular.

## 1. Reglas del sistema de diseño
- **Tokens por uso** (`primary`, `destructive`, `muted`), definidos una sola vez en el código, en modo claro y oscuro si aplica. Ningún color, tamaño ni espacio escrito a mano. Si falta un token, se agrega al sistema con la aprobación del usuario; no se improvisa.
- **Componentes:** primero los de la librería del stack, ajustados con tokens. Un componente vive en un solo lugar del código y las pantallas lo reutilizan.
- **Valores del dominio** (cantidades, fechas, moneda): una sola función de formato por tipo de valor, en el formato de la región del usuario; el formato se aplica solo al mostrar. El campo abre el teclado adecuado y acepta lo que el usuario escribiría en su región.
- **Dispositivo principal primero** (`product.md`, "Cómo se usa"): la acción principal queda a la mano y el teclado abierto no la tapa. Sin desplazamiento horizontal.
- **Estados:** toda pantalla tiene vacío (con una acción para empezar), cargando, error (qué pasó y qué hacer) y éxito, más los propios del criterio.
- **Accesibilidad:** contraste AA medido, zonas táctiles de al menos 44 × 44 px, etiqueta visible en cada entrada, nunca solo color, foco visible.
- **Textos:** en el tono del sistema, sin jerga; el mismo verbo para la misma acción en toda la app.

## 2. Diseñar (etapa 3)
Se escribe la sección "Diseño" del documento de la slice:
```
## Diseño
### <Pantalla> — criterios 1, 3
Elementos, en orden:   ← lo que se ve, de arriba abajo, con su componente
Estados:               ← vacío · cargando · error · éxito · los del criterio
Textos exactos:        ← cada texto, letra por letra
Anchos:                ← qué cambia en cada tamaño de pantalla del sistema
```
Lo nuevo que la slice necesita del sistema (un componente, un token, la forma de mostrar un valor, la navegación) se agrega a `design-system.md` en su sección, con la aprobación del usuario. Se aprueba junto con la definición: el `judge` la revisa con la lista de §4 y `design-system.md`.

## 3. Revisión visual (lo construido contra el diseño aprobado)
| Lite | Standard | Full |
|---|---|---|
| El usuario, en la aceptación | El Manager, al cerrar la slice, con capturas en los anchos del sistema | El agente `designer`, por increment, solo las capturas que cambiaron |

- **Capturas** desde la app compilada, en el ancho mínimo de cada tamaño de pantalla, con animaciones apagadas y sin cursor encima ni foco. Una captura por estado.
- Si el cambio movió una pieza de pantalla compartida, se toman de nuevo las capturas de las slices anteriores que la usan y se explica cada diferencia.
- Cada diferencia es un hallazgo con su ficha (`manager-playbook` §5).

## 4. Lista de revisión (rúbrica del `judge` al diseñar; autorrevisión del `designer` al revisar)
Los puntos que fija el nivel (`AGENTS.md` §2). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2.
1. Cada pantalla tiene todos sus estados: vacío, cargando, error y éxito.
2. Los textos son exactos, en el tono del sistema, y la misma acción usa el mismo verbo.
3. Solo tokens del sistema: ningún color, tamaño o espacio escrito a mano.
4. Contraste AA medido, zonas táctiles de 44 × 44 px, etiquetas visibles, nunca solo color, foco visible.
5. Cabe en el ancho mínimo de cada tamaño de pantalla, sin desbordes ni desplazamiento horizontal, también con nombres muy largos y sin espacios.
6. Cada criterio con pantalla tiene su pantalla y sus estados; no hay pantalla, campo ni botón que no pida un criterio.
7. En el dispositivo principal, la acción principal queda a la mano y el teclado no la tapa.
8. Los valores del dominio se muestran con su única función de formato.
9. La estructura y el orden de los elementos coinciden con el diseño aprobado.
10. Las capturas salen de la app compilada, en el ancho mínimo de cada tamaño, sin animaciones, cursor ni foco.
11. Si se movió una pieza compartida, se revisaron las capturas de las slices que la usan.
12. Lo nuevo del sistema quedó en `design-system.md` con la aprobación del usuario.
