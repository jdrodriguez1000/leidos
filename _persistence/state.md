# Estado del proyecto

> ¿Dónde quedamos y qué sigue? Se **reescribe** completo al guardar (`AGENTS.md` §8). Máximo 60 líneas. Último ID de tarea: T-000.

## Ahora
- Phase: Foundation, paso 5: walking skeleton (VS-000) en la rama `feature/VS-000-walking-skeleton`. Plan aprobado el 2026-12-15 (`_project/walking-skeleton.md`), con D-011 (ESLint).
- Increment 1 terminado el 2026-12-15: página con la marca, CI y `npm run ci-status`. CI de la rama en verde (corrida 49654326796). TypeScript fijado en 5.9.
- La CI falló una vez: `LayoutProps` no existe en una copia limpia; se arregló con `next typegen` antes de `tsc`.

## Siguiente paso
- Increment 2 (tasks 4 a 9): `tester` (checks.spec.ts y smoke.spec.ts) → commit del rojo → `coder` cuando exista `web/.env.local`.
- Luego: revisión por riesgo (`delivery-risk`: datos, `.github`, `package.json` → Alto), aceptación del usuario en la previsualización, versión `0.001.000` y `CHANGELOG.md` en el PR.

## Tareas abiertas
| ID | Tarea | Prioridad | Estado |
|---|---|---|---|

## Pendientes del usuario
- Crear el proyecto en Vercel (Root Directory `web`; el primer intento sobre `main` falla y es lo esperado), agregar Neon (Free, us-east, los 3 entornos, rama por previsualización) y crear la rama `dev` de Neon. Pasos dados en la sesión del 2026-12-15.
- Escribir `DATABASE_URL` de la rama `dev` en `web/.env.local` (el Manager no lo lee ni lo pide, R-001). Hace falta antes del `coder` del increment 2.

## Por registrar
- Nada.
