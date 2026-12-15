---
name: product-discovery
description: Paso 1 de Foundation. Entrevista con el usuario para definir el producto, el nivel del proyecto, el MVP, las reglas del negocio y el roadmap. Deja `_project/product.md`, `_project/roadmap.md`, `_persistence/rules.md` y la sección "Nivel" de `AGENTS.md`. La usa el Manager cuando el usuario dice "Iniciemos Foundation" o cuenta la idea de una app nueva.
---

# Descubrir el producto

> Genérico de VEGU 3.0. Foundation es la phase más importante: esta habilidad **no se acorta en ningún nivel**.

## 1. Regla común de Foundation (vale también para `brand-identity` y `architecture-definition`)
- **Decidir lo justo** para arrancar y para construir el MVP. Antes de cada pregunta: *"¿sin esta respuesta no puedo arrancar o no puedo definir el MVP?"*. Si no, se anota como duda y se sigue.
- **Las dudas van al roadmap**, junto a la slice donde se resolverán: `VS-004 — duda: ¿qué pasa si el enlace ya existe?`.
- **Sin repreguntar en círculo:** si el usuario dice "no sé" o "después vemos", se anota la duda y no se insiste. Si algo del MVP sigue sin claridad después de preguntarlo una vez, el Manager propone una respuesta por defecto y el usuario la acepta o la cambia.
- **Forma de preguntar:** pocas preguntas por turno; repetir con sus palabras lo que entendió; si dos respuestas se contradicen, preguntar cuál vale.

## 2. Cómo empieza
Se le pide al usuario que cuente la idea con sus palabras. Ese texto se guarda **tal cual** en `product.md`, sección "Relato original": el `judge` lo compara con lo que se escriba después.

## 3. Termina cuando estas 5 cosas están claras, y nada más
1. **El problema y para quién:** qué resuelve, quién lo usa, **cómo** lo usa (momento, dispositivo, frecuencia; no solo dónde corre), cómo se mide el éxito y qué no hará.
2. **El nivel:** las 3 preguntas de `levels.md` (en la carpeta de VEGU, ruta en `.claude/vegu.md`), respondidas con lo que salió del punto 1. Con la aprobación del usuario se aplica `levels.md` §2 y se registra la decisión con las tres respuestas.
3. **El MVP:** objetivo (qué problema queda resuelto), qué incluye (lo indispensable, ni una cosa más), qué no incluye (lo que puede esperar) y cómo sabemos que está listo (una prueba de uso real que el usuario puede comprobar, por ejemplo "una semana usándola en vez de guardar enlaces en notas").
4. **Las reglas del negocio** que el MVP no puede romper → `_persistence/rules.md`.
5. **El roadmap**, en dos partes: slices hasta el MVP y slices después. Cada slice en una línea: algo que el usuario puede usar al terminarla, con sus dudas abiertas.

**También cubre:**
- El perfil del usuario (cómo trabaja, cuánto sabe) en `product.md`, y 3 líneas en `AGENTS.md` §3 sobre cómo hablarle. Además, el producto y los formatos de `AGENTS.md` §1 (la dirección de producción se llena al publicar la walking skeleton).
- **Datos personales de otras personas:** en Colombia aplica la Ley 1581 (habeas data); se anota en `product.md` y sube el nivel.
- **Si el nivel es Standard o Full:** glosario corto (término → nombre en el código). **Si es Full:** lista de casos borde del dominio.

## 4. Lo que deja
`_project/product.md`:
```
# <Producto>
## Relato original        ← tal cual lo contó el usuario
## Problema y para quién
## Cómo se usa            ← momento, dispositivo, frecuencia
## Cómo se mide el éxito
## Qué no hará
## Perfil del usuario
## Datos personales       ← "No guarda datos de otras personas" o qué guarda y la Ley 1581
## MVP                    ← Objetivo · Incluye · No incluye · Cómo sabemos que está listo
## Glosario               ← solo Standard y Full
## Casos borde            ← solo Full
```
`_project/roadmap.md`:
```
# Roadmap
Estados: pendiente · en construcción · terminada
## Hasta el MVP (al terminar la última y aprobar la prueba de uso real: 1.000.000)
- VS-001 — <qué podrá hacer el usuario> — pendiente — dudas: <…>
## Después del MVP
- VS-00X — … — pendiente
```

## 5. Antes de pedir la aprobación
1. Recorrer la lista de §6 (toda, en cualquier nivel). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2.
2. Lanzar el agente `judge` con esta lista, `product.md`, `roadmap.md` y `rules.md`.
3. El usuario recibe todo en lenguaje sencillo, con cada hallazgo del `judge` y cómo se resolvió. Aprueba, y va un commit `docs: producto, nivel, MVP y roadmap`.

## 6. Lista de revisión (también es la rúbrica del `judge`)
1. Nada de lo que dijo el usuario en el relato original se perdió o cambió sin su aprobación.
2. Cada capacidad del MVP tiene su slice en "Hasta el MVP", y cada slice de esa parte es del MVP.
3. Las 3 respuestas del nivel cuadran con el producto (si guarda datos de otras personas, no es Lite).
4. Cada regla del negocio se puede probar.
5. "Cómo sabemos que está listo" es una prueba de uso real que el usuario puede comprobar.
6. Se sabe **cómo** se usa la app (momento, dispositivo, frecuencia), no solo dónde corre.
7. Cada slice del roadmap deja algo que el usuario puede usar el día que termina.
8. Toda pregunta sin respuesta quedó como duda junto a su slice; ninguna se perdió.
9. Si guarda datos personales de otras personas, la Ley 1581 está anotada.
10. No se decidió arquitectura ni stack (eso es de `architecture-definition`).
