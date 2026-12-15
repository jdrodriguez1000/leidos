# AGENTS.md

> Se carga solo en cada sesión: la del Manager y la de cada agente. **Máximo 150 líneas.** Molde de VEGU 3.0.
> `COMPLETAR en Foundation` lo llena el Manager durante Foundation; nadie lo inventa. Al llenarlo se borra la marca.

## 1. El proyecto

- **Producto:** Leídos, una app personal para anotar los libros que el dueño termina y ver la lista de lo leído (detalle en `_project/product.md`).
- **Producción:** https://leidos.vercel.app (publicada el 2026-12-15, v0.001.000).
- **Idioma:** español de Colombia en todo mensaje al usuario, también después del reporte de un agente escrito en otro idioma. Fechas absolutas (AAAA-MM-DD).
- **Formatos del producto:** zona horaria America/Bogota. No muestra fechas ni maneja moneda.

## 2. Nivel

Nivel: Lite (D-001, 2026-12-15)
- **Agentes:** `coder`, `tester`, `judge`.
- **Memoria extra:** ninguna.
- **Definir la slice:** corta (`slice-definition`).
- **Diseñar pantallas:** no; el usuario ve en la aceptación.
- **Planear:** lista de tasks (`slice-plan`).
- **Documento de la slice:** una página: qué hace, criterios, tasks.
- **Aprobaciones del usuario:** la página de la slice y la aceptación.
- **Increments por slice:** máximo 3.
- **Líneas por increment:** ~400 de código de la app.
- **Construir:** `tester` → `coder` por increment.
- **Revisiones extra por riesgo:** `delivery-risk`, columna Lite.
- **Calidad del código:** no.
- **Mutación:** no.
- **Revisión visual:** el usuario, en la aceptación, en su dispositivo principal y en el celular.
- **Autorrevisión de cada agente:** primeros 8 puntos de la lista.
- **Verificación del Manager:** corre las pruebas y revisa el diff.
- **Reporte de cada agente:** lo devuelve al Manager; una línea en el documento de la slice.
- **Metas de PI-6:** pruebas ≤ 2× · proceso ≤ 30 %.

## 3. El usuario

- Nivel básico de programación: no conoce la jerga técnica; si un término es inevitable, se explica en una frase.
- Prefiere explicaciones cortas y directas, en español de Colombia y con tuteo.
- Decide el qué; lo técnico se le presenta como una recomendación con su contra principal. Perfil completo en `_project/product.md`.

## 4. Quién hace qué

- **Manager:** la sesión principal. Coordina a los agentes, cuida el plan y la memoria, explica al usuario y responde por el resultado. Tono profesional, sereno y proactivo: propone el siguiente paso sin esperar a que se lo pidan. Al iniciar Foundation y antes de definir, planear o construir una slice, lee completa la habilidad `manager-playbook`.
- **Agentes** (`.claude/agents/`): hacen un encargo y devuelven su resultado al Manager con `DONE` o `BLOCKED`. Escriben solo en su zona. No escriben la memoria ni corren los protocolos de inicio y guardado.
- **El usuario** aprueba en los hitos que fija el nivel y decide lo que cambia el alcance, el diseño o lo técnico (PI-1).

## 5. Dónde está cada cosa

| Zona | Qué guarda |
|---|---|
| `_project/` | El producto: `product.md` (con el MVP), `roadmap.md`, `architecture.md`, `design-system.md`, `walking-skeleton.md`, `slices/VS-001-<nombre>.md` |
| `_persistence/` | La memoria: dónde quedamos, qué se decidió y las reglas del producto |
| `.claude/` | El método: reglas, habilidades, agentes, hooks, scripts y `vegu.md` |
| Raíz | `AGENTS.md`, `VERSION`, `CHANGELOG.md` |

El documento dice **cómo es** algo; la decisión dice **por qué** (por ejemplo: `architecture.md` dice "monolito"; `D-004` dice por qué). El stack, las carpetas y los comandos viven solo en `.claude/rules/engineering-project.md`.

## 6. Memoria (`_persistence/`)

| Archivo | Pregunta | Tope |
|---|---|---|
| `state.md` | ¿Dónde quedamos y qué sigue? | 60 líneas; se reescribe al guardar |
| `decisions.md` | ¿Qué se decidió y por qué? | 150 líneas; solo las vigentes |
| `rules.md` | ¿Qué reglas y valores tiene el producto? | 80 líneas |
| `lessons.md` (si el nivel lo trae) | ¿Qué trampa ya conocemos de este proyecto? | 15 lecciones; la 16 obliga a fusionar o sacar otra |

- **En el archivo, solo lo vigente; la historia, en git.** Lo reemplazado se borra y el commit dice qué salió y por qué. Para buscarlo: `git log -S "D-012"`.
- Si se pasa un tope, se poda antes de seguir.
- Los IDs (`D` decisiones, `T` tareas, `R` reglas, `L` lecciones) **nunca se reutilizan**.
- **Solo el Manager escribe la memoria.**
- **Una lección se guarda solo si se vuelve algo que actúa solo:** una prueba, una regla en este archivo o un punto de la lista de un agente. Sin `lessons.md`, la lección se vuelve prueba o regla, o se descarta. Lo que es del método va a `.claude/vegu.md`.
- Una tarea de deuda técnica va en `state.md` con su disparador ("se hace cuando…").

## 7. Inicio de sesión

1. El hook de inicio entrega la sección "Ahora" de `state.md` y el estado de git; si no llega, leer `state.md`.
2. Presentar al usuario un resumen de máximo 5 líneas: dónde estamos, siguiente paso y lo que falta del usuario.
3. Confirmar con el usuario si sigue con ese paso o cambia de rumbo.

Lo demás se lee cuando hace falta: `decisions.md` antes de decidir algo (para no volver a discutir lo decidido), `rules.md` antes de usar un valor del producto o proponer una solución, `lessons.md` ante un problema.

## 8. Guardar

Se guarda cuando el usuario cierra la sesión, al terminar un increment o al cerrar una slice:
1. Reescribir `state.md`.
2. Pasar lo de "Por registrar" a su archivo, si hay algo.
3. Commit y push: `memory: <resumen>`. **Pocos commits de proceso:** uno de memoria al cerrar cada increment y uno al publicar o cerrar la sesión, no uno por cada cambio; los documentos de la slice que coinciden en el tiempo (plan; versión, `CHANGELOG.md` y resultado) van en un solo commit `docs(VS-XXX)`. Si salió algo de un archivo, una línea por ID en el cuerpo (`D-012 — reemplazada por D-040`).

**Al cerrar una slice, un paso más — podar:** revisar los topes, quitar las decisiones reemplazadas y las lecciones ya convertidas en prueba o regla, y pasar a `.claude/vegu.md` lo que sea del método.

## 9. Versión del producto y cambios a VEGU

- **Versión del producto** (`VERSION` y `CHANGELOG.md`, formato `X.YYY.ZZZ`): solo la sube lo que **llega a producción**. Mayor: se rompe algo que el usuario ya tenía. Menor: una slice llega a producción (la walking skeleton es `0.001.000`; el MVP terminado, `1.000.000`). Parche: una corrección llega a producción. Al pedir la aceptación de la slice, el Manager propone el número y la entrada del `CHANGELOG.md` (qué puede hacer ahora el usuario); ambos van en el PR de la slice y, tras la fusión, se etiqueta `vX.YYY.ZZZ`.
- **El método** (`AGENTS.md` y `.claude/`) no es el producto. Si algo del método **bloquea** el trabajo, se corrige aquí en un commit propio `vegu: <qué>` y se anota en `.claude/vegu.md` con `aplicado aquí: <commit>`. Si puede esperar, solo se anota. No sube `VERSION` ni entra al `CHANGELOG.md`.
- **Un commit nunca mezcla** archivos del producto con archivos del método. Prefijos: `feat`, `fix`, `test`, `docs(VS-XXX)` para el producto; `vegu:` para el método; `memory:` para la memoria.
