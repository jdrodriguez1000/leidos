---
name: quality-review
description: Revisión del código de una slice en dos partes que se suman a la `/code-review` de Claude Code: calidad según las reglas del proyecto y "dónde se rompe" (caja blanca). La usa el Manager al cerrar la slice en Standard y en las entregas de riesgo Alto ("revisemos la calidad de VS-003", "caja blanca del increment 2"); en Full la carga el agente `reviewer`.
---

# Revisión del código

> Genérico de VEGU 3.0. **No repite** lo que ya hace la `/code-review` de Claude Code (busca errores de funcionamiento): la lanza primero y agrega lo que ella no garantiza. Quién la corre y cuándo: `AGENTS.md` §2 y `delivery-risk` §2. Nunca corrige código: un hallazgo vuelve al `coder`.

## 1. Paso 1 — la `/code-review` de Claude Code
- Sobre la rama de la slice: `/code-review medium main...HEAD`; en una entrega de riesgo Alto, `high`.
- La lanza siempre el Manager. En Full le pasa el resultado al agente `reviewer`, que sigue desde el paso 2: así el agente queda solo de lectura y sin lanzar otros agentes.
- **Nunca** con `--fix` (el arreglo es del `coder`, con prueba primero), `--comment` ni `ultra`.
- Lo que reporte como **Important** pasa a la ficha (§5); lo **Pre-existing** es deuda candidata.

## 2. Paso 2 — calidad según las reglas del proyecto
Se lee el diff (`git diff main...HEAD`) contra `engineering.md`, `engineering-project.md`, `rules.md` y el documento de la slice, con la lista de §6.

## 3. Origen de un hallazgo
- **Del cambio:** la slice agregó o cambió esa línea, o el código nuevo provoca el problema (lo llama o lo copia).
- **Preexistente:** nunca detiene la slice; si es real, va como deuda en `state.md` con su disparador.

## 4. Paso 3 — dónde se rompe (caja blanca, solo en entregas de riesgo Alto)
Solo en lo que la slice construyó o cambió, y en cómo afecta a lo que ya existía. Ideas de ataque: el catálogo de `edge-cases`.
- **Validación:** ¿se valida en el servidor y no solo en la pantalla? Nulo, vacío, solo espacios, demasiado largo, un tipo inesperado.
- **Límites:** ¿`<` donde iba `<=`? ¿El máximo exacto pasa y el mínimo menos uno falla?
- **Valores exactos:** decimales donde no van, negativos, desbordes, sumas que pierden precisión.
- **Fechas:** ¿algo usa la hora del servidor en vez de la zona del usuario? Día 1, fin de mes, 1 de enero, 11:59 p. m.
- **Base de datos:** resultado vacío, dos escrituras casi al tiempo, una restricción que la base rechaza y el código no maneja.
- **Errores:** ¿qué ve el usuario si algo falla? ¿Se pierde lo que escribió?

No se reporta lo que está en "Fuera de alcance" o en otra slice del roadmap, salvo que sea más grave de lo que se supuso (y se dice). Ni estilo (es de §6) ni seguridad (`security-audit`).

## 5. Cómo se entrega un hallazgo
- **Qué pasa**, empezando por el tipo de fallo (para corregirlo en todos los lugares) · **archivo:línea** · **origen** · **el caso exacto**: entrada, acción, resultado esperado y obtenido.
- Cada hallazgo pasa por la ficha (`manager-playbook` §5). Lo que va "ahora" vuelve al `coder` con su caso exacto, y el `coder` escribe la prueba en rojo.
- Lo que no se pudo demostrar se dice como sospecha, no como hallazgo.

## 6. Lista de revisión (calidad)
Los puntos que fija el nivel (`AGENTS.md` §2). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2.
1. Cada archivo del diff sirve a una task del plan; nada "por si acaso" (parámetros, opciones o ramas que ninguna prueba usa).
2. Ninguna prueba deja de probar: sin aserción, con una aserción que siempre se cumple, simulando justo lo que prueba o solo con fotos del resultado. *"Si cambio un `-` por un `+`, ¿falla alguna?"*
3. Cada criterio de la slice y cada regla dura que toca tienen su prueba.
4. Las reglas de `rules.md` y de `engineering-project.md` se cumplen en el diff.
5. Los valores del dominio salen de un solo lugar, con su ID de `rules.md`; ninguno queda como número fijo repetido.
6. Las interfaces son idénticas al contrato del plan; los textos de pantalla, iguales al diseño.
7. Cada dependencia nueva tiene su decisión.
8. Sin `TODO`, código comentado ni mensajes de depuración olvidados.
9. Ningún comentario contradice el código.
10. Una pieza (función, componente, texto compartido) vive en un solo lugar; no hay copias en el diff.
11. Nombres que dicen qué es o qué hace, con los del glosario; funciones que hacen una cosa, sin trucos de una línea.
12. *¿El Manager le puede explicar cada archivo al usuario en pocos minutos?*
13. Sin código que nadie usa.
14. **Mutación** (solo Full, al cerrar la slice, con el comando de `engineering-project.md`): cada sobreviviente en la lógica del cambio se informa; el que toca un borde de una regla, de una fecha o de dinero va a la ficha con la prueba que falta.

Lo que no cambia el comportamiento ni rompe una regla (estilo menor): máximo 3, los que más ayuden al usuario a entender el código.
