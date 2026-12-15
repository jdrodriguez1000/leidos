# Estado del proyecto

> ¿Dónde quedamos y qué sigue? Se **reescribe** completo al guardar (`AGENTS.md` §8). Máximo 60 líneas. Último ID de tarea: T-004.

## Ahora
- Phase: Foundation, paso 6 (cierre). La walking skeleton (VS-000) está en producción desde el 2026-12-15: https://leidos.vercel.app, versión `0.001.000`, etiqueta `v0.001.000`, PR #1 fusionado.
- Prueba de humo en producción: OK. CI de `main` en verde (`npm run ci-status` = 0). `foundation-check`: OK.
- Vercel: Root Directory `web`, Next.js, Node 24; Neon con rama por previsualización (solo Preview). Producción usa la rama `main` de Neon.

## Siguiente paso
- Cierre de Foundation (`manager-playbook` §10 paso 6), al iniciar la próxima sesión: prueba de humo de las guardas con el usuario mirando (commit de un `.env` de prueba, el Manager lee `.env`, el `coder` edita una prueba de aceptación, el `tester` lee el código: los 4 deben fallar). Luego guardar y cerrar Foundation.
- Después: VS-001 (puerta de acceso con clave), con `slice-definition`. Su plan empieza por la poda T-001 y aplica las reglas nuevas del método (commit `5eb70f7`): el `tester` solo escribe bordes donde hay una regla del negocio, datos o acceso, y se hacen pocos commits de proceso.
- Medición de VS-000 (PI-6): pruebas 2,7× (meta ≤ 2) · proceso 43 % (meta ≤ 30 %) · fuera de la meta; la poda T-001 y las reglas nuevas lo corrigen.

## Tareas abiertas
| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| T-001 | Poda (aprobada por el usuario el 2026-12-15): quitar la API de datos de prueba (`/api/checks`, `/api/checks/{id}` y la ruta de conteo), su código (`web/src/checks`, `web/src/db/checks.ts`), la tabla `checks` con una migración nueva y sus pruebas (`checks.spec.ts`, las unitarias de checks, nota e id). La prueba de humo queda con 1 prueba de éxito y 1 de fallo sobre la ruta real de VS-001. Se hace como primera task de VS-001 | Media | Pendiente |
| T-004 | Agregar al plan de cada slice una línea "Configuración de la plataforma que cambia" (Vercel, Neon), para revisarla a mano. Se hace al planear VS-001 | Baja | Pendiente |
| T-002 | Agregar cabeceras de seguridad (`frame-ancestors`, `Referrer-Policy`, `X-Content-Type-Options`). Se hace en VS-001 | Baja | Pendiente |
| T-003 | Quitar de Vercel las variables de Neon que no se usan (Neon Auth, AI Gateway, AWS S3). Se hace al cerrar VS-001 | Baja | Pendiente |

## Pendientes del usuario
- Ya abrió la app en producción en el celular y se ve bien (2026-12-15).
- Mirar la prueba de humo de las guardas (cierre de Foundation).

## Por registrar
- Nada.
