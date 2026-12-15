# Estado del proyecto

> ¿Dónde quedamos y qué sigue? Se **reescribe** completo al guardar (`AGENTS.md` §8). Máximo 60 líneas. Último ID de tarea: T-000.

## Ahora
- Phase: Foundation. Pasos 1 a 3 aprobados el 2026-12-15: producto Leídos (nivel Lite, D-001), identidad visual y arquitectura (D-002 a D-010).
- Repositorio público: https://github.com/jdrodriguez1000/leidos (rama `main`, al día).

## Siguiente paso
- Foundation paso 5: walking skeleton (`VS-000`, rama `feature/VS-000-walking-skeleton`). Plan con `slice-plan` en `_project/walking-skeleton.md`, revisión del `judge` y aprobación del usuario; luego construir en 1 o 2 increments (`tester` → `coder`).
- Comprobar en la skeleton lo de `_project/architecture.md` §"Para probar en la walking skeleton".

## Tareas abiertas
| ID | Tarea | Prioridad | Estado |
|---|---|---|---|

## Pendientes del usuario
- Para la walking skeleton: crear el proyecto en Vercel (Root Directory `web`), conectarlo al repositorio y agregar la integración de Neon. El Manager guía cada paso; no hay costo.
- Escribir `DATABASE_URL` de la rama `dev` de Neon en `web/.env.local` (el Manager no lee ni pide secretos, R-001).

## Por registrar
- Nada.
