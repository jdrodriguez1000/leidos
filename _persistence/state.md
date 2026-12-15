# Estado del proyecto

> ¿Dónde quedamos y qué sigue? Se **reescribe** completo al guardar (`AGENTS.md` §8). Máximo 60 líneas. Último ID de tarea: T-003.

## Ahora
- Phase: Foundation, paso 6 (cierre). La walking skeleton (VS-000) está en producción desde el 2026-12-15: https://leidos.vercel.app, versión `0.001.000`, etiqueta `v0.001.000`, PR #1 fusionado.
- Prueba de humo en producción: OK. CI de `main` en verde (`npm run ci-status` = 0). `foundation-check`: OK.
- Vercel: Root Directory `web`, Next.js, Node 24; Neon con rama por previsualización (solo Preview). Producción usa la rama `main` de Neon.

## Siguiente paso
- Cierre de Foundation (`manager-playbook` §10 paso 6), al iniciar la próxima sesión: prueba de humo de las guardas con el usuario mirando (commit de un `.env` de prueba, el Manager lee `.env`, el `coder` edita una prueba de aceptación, el `tester` lee el código: los 4 deben fallar). Luego guardar y cerrar Foundation.
- Después: VS-001 (puerta de acceso con clave), con `slice-definition`.

## Tareas abiertas
| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| T-001 | Cerrar la API de datos de prueba (`/api/checks`) detrás de la puerta de acceso o quitarla. Se hace en VS-001 | Media | Pendiente |
| T-002 | Agregar cabeceras de seguridad (`frame-ancestors`, `Referrer-Policy`, `X-Content-Type-Options`). Se hace en VS-001 | Baja | Pendiente |
| T-003 | Quitar de Vercel las variables de Neon que no se usan (Neon Auth, AI Gateway, AWS S3). Se hace al cerrar VS-001 | Baja | Pendiente |

## Pendientes del usuario
- Ya abrió la app en producción en el celular y se ve bien (2026-12-15).
- Mirar la prueba de humo de las guardas (cierre de Foundation).

## Por registrar
- Nada.
