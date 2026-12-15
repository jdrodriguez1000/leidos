# Ingeniería en este proyecto

> Aterriza `engineering.md` en este proyecto; si chocan, manda este archivo. **Único lugar** del stack, las carpetas y los comandos: los demás archivos lo citan, no lo copian (salvo las carpetas que reciben las guardas de `.claude/agents/`, porque un hook no lee otro archivo). Cada pieza se llena en `architecture-definition` o cuando se decide, con su `D-XXX`; hasta entonces queda `COMPLETAR AL DECIDIR`. Máximo 45 líneas.

## Stack
- Node.js 24 LTS · Next.js 16.5 (App Router, React 19.3) · TypeScript 5.9 (la que instala Next.js 16.5, comprobada en la walking skeleton). Todo en `web/`. (D-003)
- PostgreSQL en Neon Free, creado desde la integración de Vercel · Drizzle ORM 0.45 + drizzle-kit 0.31 · `pg` 8.23. (D-004)
- Publicación en Vercel Hobby (Root Directory `web`). Repositorio público `jdrodriguez1000/leidos`. Estilos: CSS propio con los tokens de `_project/design-system.md`, sin librería. (D-003, D-007, D-008)
- Pruebas: Vitest 5.1 + PGlite 0.6 (unitarias e integración) · Playwright 1.66, Chromium con vista de celular (aceptación y punta a punta) · CI en GitHub Actions con PostgreSQL 17 · herramientas en el equipo: `gh` y `gitleaks`. (D-006)

## Carpetas
- Código de la app (cuenta para el tamaño del increment y para PI-6): `web/src`
- Pruebas de aceptación (las escribe el `tester`; el `coder` no las toca): `web/tests/acceptance`
- Pruebas del `coder` (las de su ciclo rojo → verde): `web/tests/unit`
- Reproducciones del `breaker-user` (fuera de git): no aplica (Lite)
- Rutas de riesgo Alto, por tipo (`delivery-risk`): (1) datos: `web/src/db`, `web/drizzle` · (2) acceso: `web/src/proxy.ts`, `web/src/access` · (3) secretos y despliegue: `web/next.config.ts`, `web/vercel.json`, `web/.env.example` · (5) dependencias: `web/package.json`, `web/package-lock.json` · (6) cadena de entrega: `.github`, `.githooks`, `.claude`

## Comandos
Los de pruebas muestran solo los fallos y el resumen: la salida larga llena el contexto. Los scripts de `.claude/scripts/` leen esta tabla: un comando que no aplica dice `no aplica`.

| Para qué | Comando |
|---|---|
| Revisión estática (lint y tipos) | `cd web && npm run lint && npm run typecheck` |
| Pruebas unitarias e integración | `cd web && npx vitest run --reporter=dot` |
| Pruebas de punta a punta | `cd web && npx playwright test --reporter=line` |
| Pruebas de aceptación de un archivo (`{archivo}`) | `cd web && npx playwright test {archivo} --reporter=line` |
| Servidor local | `cd web && npm run dev` |
| Seguridad: secretos en el historial (siempre enmascarado) y dependencias | `gitleaks git --redact --no-banner && cd web && npm audit --omit=dev` |
| Mutación (solo Full) | no aplica |
| Estado de la CI en `main` (falla si no está en verde) | `cd web && npm run ci-status` |
| Prueba de humo en producción (guarda y lee un dato) | `cd web && npm run smoke -- <dirección de producción>` |

## Equivalencias
- "PR a `main`": en `github.com/jdrodriguez1000/leidos`; se abre con `gh pr create --base main` y se fusiona con `gh pr merge --merge --delete-branch`, solo con la aceptación del usuario y la CI en verde.
- "Mensaje o código exacto": la API responde un código de error en inglés (por ejemplo `TITLE_REQUIRED`) con su estado HTTP; la pantalla muestra el texto en español de `_project/design-system.md` o de la slice. La prueba comprueba los dos donde apliquen.

## Excepciones
- Ninguna.

## Si trabajas en Mac o Linux
En Windows no hay sandbox: un script que abre `.env` por dentro es un riesgo aceptado. En Mac, Linux o WSL2 (revisar antes la documentación de Claude Code):
1. Activar `/sandbox` con el modo estricto (pestaña *Overrides*).
2. Las reglas `deny` de lectura de `.env` ya valen para el sandbox: no se escriben dos veces.
3. Sumar a la prueba de humo de las guardas un 5.º intento: leer `.env` con un script (por ejemplo `node -e`) → debe fallar.
4. Quitar el riesgo aceptado de arriba.
