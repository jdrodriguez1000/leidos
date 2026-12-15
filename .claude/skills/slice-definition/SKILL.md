---
name: slice-definition
description: Etapa 2 de una slice. Define QUÉ podrá hacer el usuario al terminarla, sus criterios de aceptación, la respuesta a las dudas del roadmap y lo que queda fuera, sin decidir tecnología. Crea `_project/slices/VS-XXX-<nombre>.md`. La usa el Manager al arrancar una slice ("arranquemos VS-003", "definamos la siguiente slice").
---

# Definir la slice

> Genérico de VEGU 3.0. Define el **qué**; el **cómo** es de `slice-plan`. El flujo completo y las aprobaciones están en `manager-playbook` §2.

## 1. Antes de escribir
Leer: la línea de la slice en `_project/roadmap.md` (con sus dudas), `_project/product.md`, `_persistence/rules.md`, las decisiones que la tocan y, si existe, `lessons.md`. Se revisan también las slices terminadas que la slice cambia.

## 2. Reglas de valor
1. **Genera valor:** al terminarla, el usuario puede usar algo nuevo ese mismo día.
2. **Camino feliz primero:** los casos raros van a slices propias (una línea en el roadmap), salvo los que rompen una regla dura de `rules.md`, que se cubren siempre.
3. **Las dudas del roadmap se responden con el usuario**, con la regla común de Foundation (`product-discovery` §1): sin repreguntar en círculo; si no hay respuesta, el Manager propone una por defecto y el usuario la acepta o la cambia.
4. **No se inventan reglas.** Un valor del dominio que falta se propone y queda en `rules.md` como "sin confirmar" (PI-1). Un borde cuyo resultado nadie definió es una pregunta, no una decisión del Manager.
5. **Sin tecnología:** ni librerías, ni tablas, ni archivos. Eso es de `slice-plan`.

## 3. Cómo se escribe un criterio
- Numerado (1, 2, 3) y en **Dado / Cuando / Entonces**, con el resultado **visible** exacto: `3. Dado un enlace sin "http", cuando lo guardo, entonces veo "Escribe una dirección web completa" y no se guarda nada.`
- Sin palabras vagas: rápido, fácil, adecuado, correcto, bien, intuitivo, etc.
- Con los valores de `rules.md` citados por su ID (`R-004`), no copiados de memoria.
- Si la slice cambia algo que ya existe, las pruebas afectadas salen de **buscar en el código**, no de memoria, y van como criterio.

## 4. Profundidad por nivel
| | Lite | Standard | Full |
|---|---|---|---|
| Secciones | Qué podrá hacer, criterios, dudas respondidas, fuera de alcance | Igual | + casos borde, con el catálogo de `edge-cases` |
| Documento | Una página con el plan (`slice-plan`): **una** revisión del `judge` y **una** aprobación | Definición aprobada aparte (con el diseño, si hay pantallas) | Igual que Standard |

## 5. Lo que deja
`_project/slices/VS-XXX-<nombre>.md` (`VS-XXX` es el único ID; criterios y tasks se numeran dentro):
```
# VS-XXX — <qué podrá hacer el usuario>
Rama: feature/VS-XXX-<slug>
## Qué podrá hacer el usuario   ← 2 o 3 líneas, en sus palabras
## Criterios de aceptación       ← 1, 2, 3… en Dado / Cuando / Entonces
## Dudas respondidas             ← la duda del roadmap → la respuesta y quién la dio
## Fuera de alcance              ← cada cosa con la slice a la que va
## Casos borde                   ← solo Full: cada borde → criterio N o "fuera, VS-00X"
## Diseño                        ← lo llena ui-design (Standard y Full, si hay pantallas)
## Plan                          ← lo llena slice-plan
## Registro                      ← una línea por agente, riesgo de cada entrega y medición al cierre
## Reportes                      ← solo Full: el reporte completo de cada agente
```
En el roadmap, la slice pasa a "en construcción" y lo que salió de ella queda como línea nueva.

## 6. Antes de pedir la aprobación
`slice-check definition`, la lista de §7 con los puntos de tu nivel (`AGENTS.md` §2; ronda 2 solo si la ronda 1 corrigió algo, máximo 2) y el `judge` con esta lista, el documento, `roadmap.md`, `product.md` y `rules.md`, como dice `manager-playbook` §2 etapa 4. En Lite, el `judge` revisa definición y plan juntos, una sola vez.

## 7. Lista de revisión (también es la rúbrica del `judge`)
1. **Prueba del tester:** cada criterio se puede probar sin preguntar nada: dice la entrada, la acción y el resultado visible exacto.
2. Un rechazo dice el mensaje exacto y que no se guardó nada.
3. Al terminarla, el usuario puede usar algo nuevo ese mismo día.
4. Cada regla dura de `rules.md` que toca la slice tiene su criterio.
5. Cada duda del roadmap tiene una respuesta del usuario, o una por defecto que él aceptó; ninguna la decidió el Manager solo.
6. Ningún criterio usa palabras vagas.
7. Cada valor del dominio sale de `rules.md` con su ID; el que faltaba quedó "sin confirmar".
8. No aparece tecnología: librerías, tablas, archivos ni nombres del stack.
9. Cuadra con `product.md` y con las decisiones vigentes; no contradice una slice terminada.
10. Si cambia un comportamiento existente, las pruebas afectadas salieron de una búsqueda en el código.
11. Cada cosa de "Fuera de alcance" dice a qué slice va, y está en el roadmap.
12. Los conceptos usan los nombres del glosario de `product.md`.
13. Cada entrada pasó por los valores límite y las formas equivalentes de `edge-cases`; cada borde quedó como criterio o fuera, con su slice.
14. Ningún borde con resultado sin definir lo decidió el Manager: quedó como pregunta.
