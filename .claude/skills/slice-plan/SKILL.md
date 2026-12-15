---
name: slice-plan
description: Etapa 4 de una slice. Convierte la definición aprobada en tasks atómicas agrupadas en increments, en orden, con la prueba que va primero y el contrato del que el `tester` escribe sus pruebas sin ver el código. Llena la sección "Plan" del documento de la slice (o `_project/walking-skeleton.md`). La usa el Manager después de aprobar la definición ("planeemos VS-003", "armemos el plan de la walking skeleton").
---

# Planear la slice

> Genérico de VEGU 3.0. Dice **cómo y en qué orden** se construye lo que `slice-definition` aprobó; no cambia el alcance, los criterios ni el diseño. Si el plan muestra un problema en ellos, va al usuario.

## 1. Reglas
1. **Task atómica** (PI-5): un solo objetivo, nombrado con un verbo y sin "y"; su propia prueba, que falla antes del código y pasa después; deja toda la suite en verde; va en un commit.
   - **Muy grande:** lleva "y", toca varias capas a la vez o necesita más de un ciclo de prueba. Se parte.
   - **Muy pequeña:** no deja nada que se pueda probar (ej.: "crear el archivo de la página"). No es una task: va dentro de la task a la que sirve.
2. **Increment:** las tasks que caben en una sesión y en el tope de líneas del nivel (`AGENTS.md` §2), normalmente 2 a 4. Termina funcionando e integrado: en verde, con commit y la CI pasando. Si la slice pasa del máximo de increments del nivel, se parte la slice (va al usuario).
3. **Orden** dentro de cada capacidad: datos → lógica → servidor → pantalla.
4. **Infraestructura justo a tiempo:** solo la que necesita la task siguiente.
5. **Librería nueva = decisión técnica** (PI-1): se revisa su documentación vigente (versión y plan gratuito) y el usuario la aprueba; queda en `decisions.md`. Ninguna sale de memoria.
6. **Secretos solo por su nombre.** Lo que el usuario hace a mano (crear una cuenta, escribir una clave) es una task suya, en su lugar del orden.

## 2. El contrato para el `tester`
El `tester` escribe las pruebas de aceptación **sin ver el código**: el plan le da todo lo que necesita, completo.
- Cada función o ruta que se probará: nombre, parámetros, resultado y errores.
- Cada pantalla: su ruta y el identificador de prueba de cada elemento clave.
- Cada texto exacto, copiado del diseño o de los criterios, con los caracteres especiales nombrados (p. ej. "espacio duro").
- Cada comportamiento con tiempo ("el aviso dura 4 s").

## 3. Profundidad por nivel
| | Lite | Standard | Full |
|---|---|---|---|
| Tasks por increment, con su criterio, su prueba primero y la estimación de líneas | Sí | Sí | Sí |
| Contrato para el `tester` (§2) | Sí | Sí | Sí |
| Archivos que crea o cambia cada task | No | Sí | Sí |
| Riesgos técnicos y cómo se detectan; increments que el `tester` puede adelantar en paralelo | No | No | Sí |

## 4. Lo que deja
Sección "Plan" del documento de la slice (en la walking skeleton, `_project/walking-skeleton.md`):
```
## Plan
### Contrato para el tester      ← §2
### Increment 1 — ~N líneas
1. <verbo + qué> — criterio 2 — primero falla: <qué prueba y por qué falla hoy> — archivos: <…>
2. …
### Increment 2 — ~N líneas
### Lo que hace el usuario a mano ← con la task en que hace falta
### Riesgos técnicos              ← solo Full
```

## 5. Antes de pedir la aprobación
`slice-check plan`, la lista de §6 con los puntos de tu nivel (`AGENTS.md` §2; ronda 2 solo si la ronda 1 corrigió algo, máximo 2) y el `judge` con esta lista, el documento de la slice, `rules.md` y `engineering-project.md`, como dice `manager-playbook` §2 etapa 4. En Lite va en la misma revisión que la definición.

## 6. Lista de revisión (también es la rúbrica del `judge`)
1. **Prueba del tester:** con el contrato, se escribe la prueba de aceptación de cada criterio sin leer el código ni preguntar nada.
2. La "prueba que va primero" de cada task dice **qué falla y por qué** hoy, no solo "falla".
3. Cada task es atómica: ni muy grande (varias capas, más de un ciclo) ni muy pequeña (nada que probar).
4. **Prueba del coder:** cada task se construye sin preguntar nada y se explica en 2 frases sin jerga.
5. Cada increment termina con la app funcionando e integrada, no con una capa a medias.
6. Los textos exactos coinciden letra por letra con los criterios y el diseño aprobados.
7. Toda regla de "máximo N" o "uno a la vez" lleva una prueba con peticiones simultáneas contra la base real.
8. Cada librería nueva tiene su decisión y su documentación vigente revisada.
9. Nada fuera de la slice: cada task sirve a un criterio.
10. La infraestructura aparece justo en la task que la necesita.
11. Los secretos van solo por nombre; lo que hace el usuario a mano está dicho, en su lugar; cada comando que la guarda de un agente no permite dice "lo corre el Manager".
12. Cada archivo que se cambia existe y cada archivo nuevo no choca con uno existente.
13. Cada riesgo técnico dice cómo se detectaría.
14. Los increments que el `tester` adelanta en paralelo no dependen del código del increment anterior.
