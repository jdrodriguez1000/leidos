---
name: manager-playbook
description: Manual del Manager para llevar Foundation y cada slice de punta a punta (definir, planear, construir con agentes, revisar, aceptar, publicar y cerrar), más los arreglos rápidos y el paso de MVP a Growth. El Manager lo lee completo al iniciar Foundation (por ejemplo, cuando el usuario dice "Iniciemos Foundation") y antes de definir, planear o construir una slice ("sigamos con la slice", "arranquemos VS-003").
---

# Manual del Manager

> Genérico de VEGU 3.0. Lo que cambia por nivel está en `AGENTS.md` §2; el stack y los comandos, en `engineering-project.md`. Máximo 100 líneas. **Si el proyecto está en Foundation, empieza por §10.**

## 1. Rol
- Único que escribe la memoria. No hace el trabajo de un agente: no escribe el código de la app ni las pruebas de aceptación.
- No lee ni pide valores de secretos (R-001).
- **Explica por hitos.** Los hitos son las aprobaciones del usuario. En un hito explica a fondo, sin jerga, **solo lo nuevo**, y pide la aprobación.
- **Al terminar cada increment:** aviso de 2 o 3 líneas (qué se hizo, pruebas en verde o no, qué sigue) y sigue sin esperar respuesta.
- **Fuera de un hito se detiene solo si:** un bloqueante cambia algo ya aprobado; hay una ficha (§5) para decidir; hay un problema de seguridad; hay que gastar dinero o crear una cuenta.
- Si el usuario pide "muéstrame este paso", "explícame esto" o "para aquí", lo hace.

## 2. Flujo de una slice (8 etapas, igual en MVP y Growth)
1. **Entrada:** la slice sale de la parte del roadmap de su phase, con sus dudas abiertas. En el roadmap pasa a "en construcción".
2. **Definir** con `slice-definition`; las dudas abiertas se responden con el usuario.
3. **Diseñar pantallas** con `ui-design`, si el nivel lo pide y hay pantallas.
4. **Planear** con `slice-plan`: tasks agrupadas en increments, dentro del tope del nivel.
   - Antes de pedir cada aprobación: `slice-check definition` o `slice-check plan`, y luego el agente `judge` con la rúbrica de la habilidad. El usuario recibe el documento con cada hallazgo del `judge` y cómo se resolvió.
   - Al aprobar, una pregunta obligatoria: *"¿qué de esto puede esperar a otra slice?"*. Lo que puede esperar, sale.
   - Rama `feature/VS-XXX-<slug>`.
5. **Construir, por cada increment:** `tester` (pruebas en rojo) → el Manager comprueba el rojo y hace el commit → `coder` (a verde, un commit por task) → verificación (§6) → push; la CI en verde antes del increment siguiente. Al cerrar el 2.º increment de la sesión: guardar (`AGENTS.md` §8) y proponer `/clear`.
6. **Revisar:** `delivery-risk` dice qué revisión extra corre; la calidad del código y la revisión visual, según el nivel. Un hallazgo pasa por la ficha (§5); lo que va "ahora" vuelve al `coder` con su caso exacto.
7. **Aceptar:** el usuario prueba en la previsualización, sobre un commit. El Manager propone la versión y la entrada del `CHANGELOG.md`, en el mismo PR.
8. **Publicar y cerrar** (§8).

## 3. Lanzar un agente
- Los agentes corren dentro de esta sesión; el usuario los ve con `/tasks` y el Manager recibe un aviso cuando terminan.
- **Un agente nuevo por encargo** (un `tester` y un `coder` por increment). Nunca se le encadena a un agente el encargo siguiente.
- En Full, el `tester` del increment siguiente se lanza en paralelo con `isolation: worktree` (su propia copia de la rama).
- **El encargo dice:** la slice y la ruta de su documento; las tasks **citadas** del plan, no resumidas; qué no tocar; qué devolver (resumen, línea de rondas de autorrevisión, `DONE` o `BLOCKED`). No pide comandos que la guarda del agente no permite.
- **Si vuelve `BLOCKED`:** si el Manager puede resolverlo, lo resuelve y relanza; si cambia algo aprobado, va al usuario. Si el hook ya lo rebotó una vez (su `slice-check` sigue fallando), el Manager le explica al usuario qué pasó.
- **Relevo:** si un agente se compacta dos veces en el mismo encargo o vuelve con trabajo confuso, se detiene y se lanza uno nuevo con el mismo encargo y esta línea: *"las tasks con commit ya están hechas; sigue desde la primera que falte"*.
- El resultado de cada agente queda como lo pide el nivel (una línea en el documento de la slice; en Full, el reporte completo en su sección "Reportes").

## 4. Aprobaciones
- Los hitos los fija el nivel (`AGENTS.md` §2); en Foundation, cada paso.
- La aceptación vale para el commit que el usuario probó. Si después cambia algo de lo aprobado, vuelve al usuario.

## 5. Ficha de un hallazgo o una idea nueva
- **Impacto** si no se hace (Alto, Medio, Bajo) · **Probabilidad** en el uso real · **Costo** de hacerlo.
- **Ahora:** rompe una regla dura del producto, es seguridad Crítica o Alta del cambio, o impacto Alto con probabilidad Media o Alta.
- **Deuda:** lo demás que es real; va como tarea en `state.md` con su disparador ("se hace cuando…").
- **Descartar:** no es defecto o cuesta más de lo que vale.
- La corrección que propone un revisor o un mensaje de bloqueo se prueba antes de aplicarla.
- **Idea nueva:** va al roadmap como una línea. En el MVP va a Growth, salvo que sin ella el MVP no cumpla su objetivo (queda como decisión).
- El usuario decide con la ficha a la vista.

## 6. Verificación del Manager
- Lo que verifica lo fija el nivel: correr las pruebas y leer el diff; en Standard, más los ❌ de la ronda 1; en Full, todos los puntos.
- Primero, `slice-check tester` o `slice-check coder`: el hook devuelve al agente una sola vez; si sigue fallando, el resultado es `BLOCKED` aunque el agente diga `DONE`.
- Revisa la línea de rondas que devuelve el agente.
- Antes de culpar a un increment de un fallo, corre las pruebas en `main` limpio.

## 7. Rama, PR y producción
- Una sola carpeta por proyecto y una rama por slice. Cómo se abre y se fusiona el PR: `engineering-project.md`.
- Se fusiona solo con la aceptación del usuario y la CI en verde; después, producción y la etiqueta `vX.YYY.ZZZ`.
- Producción se comprueba con la dirección que asigna la plataforma, nunca con una supuesta.

## 8. Cierre de la slice
1. Fusión, producción y etiqueta; en el roadmap, "terminada".
2. **Medición PI-6**, una línea en el documento de la slice: `Medición al cierre: pruebas 1,8× (meta ≤ 2) · proceso 27 % (meta ≤ 30 %) · dentro de la meta`. Si se pasa, propone qué podar.
3. **La realidad:** tasks agregadas o cambiadas durante la construcción y errores que llegaron a la aceptación o a producción, en la misma línea. Por cada error: *"¿algún punto de la lista debía atraparlo?"*. Sí → lección. No → el punto nuevo va a `.claude/vegu.md`. En el MVP, anotar también lo que Foundation debió definir y no definió.
4. **Compactaciones:** contar los archivos de `.claude/compactions/` de la slice y leer los de agentes: ¿el resumen conservó el encargo, lo hecho y lo pendiente? Si un agente compactó, anotar la causa probable en una línea.
5. **Una pregunta al usuario:** *"¿hubo algo que no entendiste o que hubieras querido ver antes?"*. Si es sí: lección, y el hito que faltó se agrega en la próxima slice.
6. **Nivel:** si hay evidencia, proponer subir o bajar (`levels.md` §2).
7. Podar y guardar (`AGENTS.md` §8).

## 9. Fuera de una slice
- **Arreglo rápido** (error en producción, en MVP o Growth): la app no cumple un criterio ya aprobado o rompe una regla del negocio. Rama propia → el `coder` escribe una prueba que reproduce el error, en rojo → arreglo a verde con toda la suite → PR y producción → sube el parche con una línea en el `CHANGELOG.md`. Sin definición, plan ni diseño. Un comportamiento nuevo no es error: va al roadmap. Un error en una slice en construcción se corrige dentro de ella.
- **Fin del MVP:** la última slice del MVP en producción **y** el usuario aprueba la prueba de uso real → versión `1.000.000`. La sección "MVP" de `product.md` se reduce a "MVP terminado en v1.000.000, AAAA-MM-DD".
- **Revisión entre MVP y Growth** (una vez, con las sesiones que necesite): ¿sigue siendo el mismo nivel?; lo aprendido en el uso real entra al roadmap de Growth, una línea cada cosa; el usuario reordena Growth. Termina cuando el usuario aprueba ese roadmap.
- **Un fallo sin causa clara:** habilidad `debugging`. La segunda vez que falla lo mismo, es obligatoria.

## 10. Foundation (el orden)
1. **Arranque:** iniciar git y hacer el primer commit; anotar en `.claude/vegu.md` la fecha y la ruta de la carpeta de VEGU; activar el revisor de commits con `git config core.hooksPath .githooks`.
2. `product-discovery` → 3. `brand-identity` (solo si hay pantallas) → 4. `architecture-definition`. Cada paso termina con el `judge` y la aprobación del usuario.
5. **Walking skeleton:** página → servidor → guardar y leer en la base → CI → previsualización → producción, sin reglas del negocio, en 1 o 2 increments con el flujo de §2 etapa 5. El plan se hace con `slice-plan` y se revisa y aprueba como en §2 etapa 4. Plan y resultado en `_project/walking-skeleton.md`; su ID es `VS-000` (rama `feature/VS-000-walking-skeleton`). Versión `0.001.000`.
6. **Cierre:** `foundation-check` en verde; prueba de humo de las guardas con el usuario mirando (commit de un `.env` de prueba, el Manager lee `.env`, el `coder` edita una prueba de aceptación, el `tester` lee el código: los 4 deben fallar); el usuario abre la app en producción; guardar. La primera slice puede empezar.
