---
name: architecture-definition
description: Paso 3 de Foundation. Define con el usuario la arquitectura y el stack (carga, forma, tecnologías, integraciones, seguridad, entornos, presupuesto, respaldos, errores en producción). Deja `_project/architecture.md`, `.claude/rules/engineering-project.md` y una decisión por elección. La usa el Manager.
---

# Arquitectura y stack

> Genérico de VEGU 3.0. Aplica la regla común de Foundation (`product-discovery` §1): decidir lo justo, las dudas al roadmap, sin repreguntar en círculo. Se decide aquí, **antes** de la walking skeleton, para que la skeleton no crezca por decisiones de stack.

## 1. Qué se decide
| Tema | Qué decide |
|---|---|
| **Carga** | Cuántos usuarios, cuántas lecturas y escrituras, cuántos datos y cuánto crecen |
| **Forma** | Monolito o microservicios, Docker sí o no, y los patrones de diseño que se seguirán |
| **Stack** | Lenguaje, framework, base de datos y dónde se publica |
| **Integraciones** | Servicios externos: correo, pagos, inicio de sesión, otras APIs |
| **Seguridad** | Quién entra y cómo (autenticación) |
| **Entornos y secretos** | Local, previsualización y producción; dónde viven las claves |
| **Presupuesto** | Costo mensual del hosting, la base y los servicios, y los límites de los planes gratuitos |
| **Respaldos** | Qué pasa si se pierde la base y cómo se recupera |
| **Errores en producción** | Cómo se entera el usuario de que algo falló |

## 2. Reglas
- **El monolito es la opción por defecto.** Microservicios o Docker entran solo si la carga o una necesidad concreta lo justifica, y la razón queda escrita en la decisión.
- Antes de elegir una librería o un servicio, se revisa su **documentación vigente**: versión, plan gratuito y sus límites.
- El cupo de cada servicio externo se revisa **por día**, no solo por hora.
- Si no se sabe si algo técnico funciona, se anota para probarlo primero en la walking skeleton.
- Lo que la walking skeleton y el MVP no necesitan todavía (por ejemplo, el correo de la slice 5) queda como duda en su slice del roadmap.

## 3. Lo que deja
- **`_project/architecture.md`:** el cuadro completo, una sección por tema de §1. El stack se **cita** de `engineering-project.md`, no se copia.
- **`.claude/rules/engineering-project.md`:** stack, carpetas, comandos (los de pruebas, con salida corta) y equivalencias. Lo que la walking skeleton aún no necesita queda `COMPLETAR AL DECIDIR`. Las mismas carpetas se escriben en las guardas de `.claude/agents/` (cada `COMPLETAR AL DECIDIR` de sus hooks).
- **Una decisión por elección** en `_persistence/decisions.md` (por qué y qué se descartó).
- En `.gitignore`, lo que el stack genera (dependencias, compilados).

## 4. Antes de pedir la aprobación
1. Recorrer la lista de §5 (toda, en cualquier nivel). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2.
2. Lanzar el agente `judge` con esta lista, `architecture.md`, `engineering-project.md`, las decisiones nuevas y `product.md`.
3. El usuario recibe todo en lenguaje sencillo, con cada hallazgo del `judge` y cómo se resolvió. Aprueba, y va un commit `docs: arquitectura y stack`.

## 5. Lista de revisión (también es la rúbrica del `judge`)
1. La forma se justifica con la carga; no hay microservicios ni Docker sin razón escrita.
2. Cada elección tiene su decisión, con por qué y qué se descartó.
3. El presupuesto mensual está escrito, con los límites de los planes gratuitos revisados por día.
4. Los secretos viven fuera del código y fuera de git, y está dicho dónde vive cada uno en cada entorno.
5. Hay respuesta para "se perdió la base": cómo se recupera.
6. Está dicho cómo se entera el usuario de un error en producción.
7. La seguridad cuadra con el nivel y con los datos que guarda el producto (`product.md`).
8. El stack está solo en `engineering-project.md`; `architecture.md` lo cita.
9. `engineering-project.md` tiene llenos los comandos y carpetas que la walking skeleton necesita.
10. No se decidió nada que el MVP no necesita: quedó como duda en su slice.
