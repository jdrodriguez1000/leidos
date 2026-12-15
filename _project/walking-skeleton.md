# VS-000 — Walking skeleton

> Lo mínimo de Leídos corriendo de punta a punta y de verdad: página → servidor → guardar y leer en la base → CI → previsualización → producción. Sin reglas del negocio ni puerta de acceso (llega con VS-001). Versión al publicar: `0.001.000`. Rama: `feature/VS-000-walking-skeleton`.

## Qué podrá hacer el usuario
- Abrir Leídos en el celular, en su dirección de producción, y ver la página de inicio con la marca.
- Saber que la app guarda y lee en la base de verdad: la prueba de humo guarda un dato de prueba sin valor y lo vuelve a leer.
- Por dentro: cada push corre todas las pruebas en la CI, y cada rama tiene su previsualización en Vercel. Esto no tiene criterio propio: se demuestra corriéndolo (PI-5).

## Criterios de aceptación
1. Dado que abro la app en el celular en modo claro, cuando carga la página de inicio, entonces veo el nombre "Leídos" con la letra serif sobre el fondo color papel y debajo el texto "Aquí vas a anotar los libros que terminas." (en modo oscuro, los mismos textos sobre el fondo oscuro de la marca).
2. Dado que la app está corriendo, cuando envío un dato de prueba válido, entonces se guarda y al pedirlo por su número recibo la misma nota.
3. Dado un dato de prueba sin nota, con la nota vacía, con más de 100 caracteres o que no es JSON, cuando lo envío, entonces la respuesta es 400 con el código `INVALID_NOTE` y no se guarda nada.
4. Dado un número de dato de prueba que no existe, cuando lo pido, entonces la respuesta es 404 con el código `CHECK_NOT_FOUND`.
5. Dado que la app está publicada, cuando corro la prueba de humo con su dirección, entonces guarda un dato, lo lee igual, dice "Prueba de humo: OK" y termina bien; si algo falla, dice "Prueba de humo: FALLÓ — <motivo>" y termina con error.

## Dudas respondidas
- ¿Qué guarda la skeleton si todavía no hay libros? → un "dato de prueba" sin valor (una nota corta) en su propia tabla, solo por la API.
- ¿Cómo se protege si aún no hay clave? → no se protege; solo acepta notas de 1 a 100 caracteres, y la puerta llega con VS-001 (`architecture.md` §Seguridad).
- ¿Qué base usan las pruebas? → Vitest, PGlite en memoria (D-006); Playwright en el PC, la rama `dev` de Neon (`architecture.md` §Entornos), y en la CI, PostgreSQL 17. Guardar unas notas de prueba en `dev` gasta segundos de cómputo y se acepta.
- ¿Qué revisor de código usa `npm run lint`? → ESLint con la configuración oficial de Next.js (`eslint-config-next`); pendiente de aprobación como D-011.

## Fuera de alcance
- La puerta de acceso con clave (VS-001) y todo lo de libros (anotar, listar): ninguna regla del negocio.
- Pantallas de error: el dato de prueba solo se maneja por la API.
- Borrar los datos de prueba: pesan unos bytes; se ve en VS-001 si estorban.

## Plan

### Contrato para el tester
**Cómo corren las pruebas.** Playwright con `@playwright/test`, Chromium en vista de celular y `workers: 1` (un archivo a la vez, para que los conteos no se crucen). La configuración (`web/playwright.config.ts`, la escribe el `coder` en la task 1) da la dirección base y arranca el servidor con la base ya migrada: las pruebas usan rutas relativas (`page.goto("/")`, `request.post("/api/checks", …)`). Cada nombre de prueba empieza con `criterio N:`. Archivos: `web/tests/acceptance/home.spec.ts` (increment 1), `web/tests/acceptance/checks.spec.ts` y `web/tests/acceptance/smoke.spec.ts` (increment 2). Hoy `web/` no existe: el rojo del increment 1 falla porque no hay app ni Playwright, y es lo esperado.

**Página de inicio** — ruta `/`, navegador en modo claro (`colorScheme: "light"`):
- `data-testid="app-name"`: un `h1` con el texto exacto `Leídos` (con tilde en la "i"). Su `font-family` calculado empieza con `Georgia`.
- `data-testid="app-tagline"`: un párrafo con el texto exacto `Aquí vas a anotar los libros que terminas.` (con tilde en "Aquí" y punto final).
- El `body` tiene `background-color` calculado `rgb(250, 246, 239)` (token `background` claro, `#FAF6EF`). En modo oscuro (`colorScheme: "dark"`): `rgb(28, 25, 23)` (`#1C1917`).
- El documento dice `lang="es-CO"` y su título es `Leídos`.

**API de datos de prueba** — todas responden JSON:
| Ruta | Entra | Sale bien | Errores |
|---|---|---|---|
| `POST /api/checks` | `{ "note": <texto> }` | `201` `{ "id": <entero ≥ 1>, "note": <la misma nota> }` | `400` `{ "error": "INVALID_NOTE" }` si falta `note`, no es texto, tiene 0 caracteres o más de 100, o el cuerpo no es JSON. No se guarda nada. |
| `GET /api/checks` | — | `200` `{ "count": <entero ≥ 0> }`: cuántos datos de prueba hay guardados | — |
| `GET /api/checks/{id}` | `id` en la ruta | `200` `{ "id": <id>, "note": <nota guardada> }` | `404` `{ "error": "CHECK_NOT_FOUND" }` si no existe o no es un entero positivo |

- La nota se guarda tal cual, sin recortar espacios: `" "` (1 espacio) es válida. Los límites se cuentan en caracteres: 1 y 100 son válidos; 0 y 101 no.
- "No se guarda nada" se comprueba con `GET /api/checks`: el conteo es el mismo antes y después del envío rechazado.

**Prueba de humo** — se corre desde `web/` con `npm run smoke -- <dirección>` (por ejemplo `http://localhost:3000`, sin barra final):
- Envía `POST <dirección>/api/checks` con una nota que incluye la fecha y hora, luego `GET <dirección>/api/checks/<id>` y compara la nota.
- Si todo coincide: imprime en la salida normal (stdout) la línea exacta `Prueba de humo: OK` y termina con código 0.
- Si falla cualquier paso (no responde, estado distinto de 201 o 200, nota distinta): imprime en la salida normal (stdout) una línea que empieza exactamente con `Prueba de humo: FALLÓ — ` (con tilde en la "O", raya larga "—" U+2014 con un espacio a cada lado) seguida del motivo, y termina con código 1.
- Sin dirección: el mismo `FALLÓ — ` y código 1. Una dirección donde no escucha nadie (por ejemplo `http://127.0.0.1:9`) sirve para probar el fallo.
- La prueba de aceptación la corre con `child_process` desde `web/`, contra la dirección base de Playwright.

### Increment 1 — ~90 líneas
1. Mostrar la página de inicio con la marca — criterio 1 — primero falla: `home.spec.ts` no corre porque en `web/` no hay app, `package.json` ni Playwright. Incluye: crear la app de Next.js en una carpeta temporal y moverla a `web/` sin tocar `web/tests/acceptance` (el instalador no acepta una carpeta con archivos), con el stack de `engineering-project.md` (Node 24, Next.js 16.5, React 19.3) y ESLint con `eslint-config-next` (D-011); `npm run lint` y `npm run typecheck`; los tokens de color, letra y espacios de `design-system.md` como variables de CSS, claro y oscuro; Playwright (Chromium, vista de celular, `workers: 1`, carpeta `tests/acceptance`); Vitest instalado con `include: ["tests/unit/**"]` y `passWithNoTests`, para que la suite corra desde ya sin tomar las pruebas de Playwright; `web/.gitignore` sin ignorar `.env.example`. La versión de TypeScript es la que instala Next.js 16.5: el `coder` la reporta y el Manager la fija en `engineering-project.md`.
2. Correr la CI en cada push — criterio 1 (ancla: es infraestructura y se demuestra corriéndola) — primero falla: `gh run list --branch feature/VS-000-walking-skeleton` no muestra ninguna corrida porque no existe `.github/workflows/`. Un solo flujo de GitHub Actions con Node 24 que corre los comandos de `engineering-project.md`: lint, tipos, Vitest y Playwright. Lo comprueba el Manager después del push.
3. Consultar el estado de la CI de `main` con `npm run ci-status` — criterio 1 (ancla: infraestructura) — primero falla: la prueba unitaria de la función que decide "verde o no" (con respuestas de `gh` simuladas: verde, rojo, en curso, sin corridas) no encuentra el módulo. Termina con código 0 solo si la última corrida de la CI en `main` está en verde, y con 1 en los demás casos. Hoy `main` no tiene corridas: debe dar 1; el caso del 0 lo comprueba el Manager después de la fusión.

### Increment 2 — ~170 líneas
4. Crear el repositorio de datos de prueba — criterio 2 — primero falla: la prueba unitaria en `web/tests/unit` (Vitest sobre PGlite) no encuentra el módulo del repositorio ni la tabla. Tabla `checks` (`id` entero automático, `note` texto, `created_at` con zona horaria) con Drizzle en `web/src/db` y su migración en `web/drizzle`; funciones guardar, buscar por id y contar. `web/.env.example` lista `DATABASE_URL`, sin valor. `DATABASE_URL` se carga sin librerías nuevas (`process.loadEnvFile` o `node --env-file-if-exists` de Node 24), sin `dotenv`.
5. Validar la nota de un dato de prueba — criterio 3 — primero falla: la prueba unitaria de la función pura (nota ausente, no texto, 0, 1, 100 y 101 caracteres, `" "`) no encuentra el módulo.
6. Recibir un dato de prueba por la API — criterio 2, criterio 3 — primero falla: en `checks.spec.ts`, `POST /api/checks` responde 404 porque la ruta no existe. Las migraciones se aplican solas antes de arrancar el servidor en local, en la CI y en el build de Vercel. La CI suma un servicio PostgreSQL 17 con un `DATABASE_URL` fijo, no secreto.
7. Contar los datos de prueba por la API — criterio 3 — primero falla: `GET /api/checks` responde 405 porque la ruta solo acepta `POST`.
8. Leer un dato de prueba por su número — criterio 2, criterio 4 — primero falla: `GET /api/checks/{id}` responde 404 sin el cuerpo `{ "error": "CHECK_NOT_FOUND" }` porque la ruta no existe.
9. Escribir la prueba de humo `npm run smoke` — criterio 5 — primero falla: `smoke.spec.ts` recibe "Missing script: smoke" en vez de `Prueba de humo: OK`. Vive fuera de `web/src` (por ejemplo `web/scripts/`), usa el `fetch` de Node, sin librerías nuevas.

### Lo que hace el usuario a mano
- **Después del push del increment 1 y antes del `coder` del increment 2** (el Manager guía cada clic con la documentación vigente de Vercel; sin costo):
  - Crear el proyecto en Vercel desde el repositorio `jdrodriguez1000/leidos`, con Root Directory `web`. Vercel intenta publicar primero `main`, que aún no tiene `web/`: ese primer intento falla y es lo esperado. Lo que cuenta es que la rama muestre la página en su previsualización.
  - Agregar la integración de Neon al proyecto (crea la base y pone `DATABASE_URL` en cada entorno, con una rama de Neon por previsualización).
  - En Neon, crear la rama `dev` y escribir su dirección como `DATABASE_URL` en `web/.env.local`. El Manager no la lee ni la pide (R-001).
- **En la aceptación:** abrir la previsualización en el celular y en el computador.
- **Al publicar:** aprobar la fusión del PR. Lo corre el Manager: la fusión, `npm run smoke -- <dirección de producción>` con la dirección que asigna Vercel, `npm run ci-status` en verde, la etiqueta `v0.001.000`, la dirección de producción en `AGENTS.md` y, en un commit `vegu:`, el marcador `<dirección de producción>` de `engineering-project.md` reemplazado por la dirección real (si no, `foundation-check` no puede correr la prueba de humo).

### Para comprobar en la skeleton
De `architecture.md` §"Para probar en la walking skeleton"; cada uno se resuelve en la task indicada:
- Versión de TypeScript → task 1 (la reporta el `coder`; el Manager la fija).
- Que `cd web && npx playwright test web/tests/acceptance/<archivo>` encuentra el archivo → con el increment 1 en verde, el Manager corre `cd web && npx playwright test web/tests/acceptance/home.spec.ts --reporter=line` y debe ver "passed", no "No tests found". En el rojo no se puede saber: falla por cualquier motivo.
- Que Vitest no toma las pruebas de Playwright → task 1.
- `gh` y `gitleaks` → comprobados el 2026-12-15 (gh 2.96.0, gitleaks 8.30.1). `npm run ci-status` → task 3 y la publicación.
- Prueba de humo sin puerta de acceso → task 9 y la publicación.
- Que `web/.env.example` entra al commit → el Manager lo mira con `git status` en la task 4.

## Resultado
- Increment 1 — riesgo Alto: (5) dependencias nuevas y (6) cadena de entrega (`web/package.json`, `.github/workflows/ci.yml`). Increment 2 — riesgo Alto: (1) datos (`web/src/db`, `web/drizzle`), (3) `web/.env.example`, (5) y (6). Revisión de seguridad del Manager: sin hallazgos Críticos ni Altos; gitleaks sin fugas y `npm audit` con 0 vulnerabilidades. Quedan para VS-001: la API de datos de prueba abierta y las cabeceras de seguridad.
- `tester` incr. 1: 8 pruebas del criterio 1 en rojo; sin ronda 2 · `coder` incr. 1: tasks 1 a 3 en verde; sin ronda 2; la CI falló una vez (`LayoutProps` en una copia limpia), corregido con `next typegen` (commit `fix`).
- `tester` incr. 2: 31 pruebas de los criterios 2 a 5 en rojo; sin `mode: "serial"` (con `workers: 1` basta) · `coder` incr. 2: tasks 4 a 9 en verde (39 pruebas de Playwright, 36 de Vitest); sin ronda 2.
- Vercel: hubo que fijar a mano Root Directory `web`, el framework y Node 24, y activar en la conexión de Neon la rama por previsualización (solo Preview). Aceptada por el usuario el 2026-12-15.
