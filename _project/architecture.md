# Arquitectura — Leídos

> Cómo es la app y por qué así. El stack exacto (versiones, carpetas y comandos) vive solo en `.claude/rules/engineering-project.md`; aquí se cita. Las razones de cada elección están en `_persistence/decisions.md` (D-002 a D-010).

## Carga
- **Usuarios:** 1 (el dueño).
- **Escrituras:** 1 o 2 libros al mes.
- **Lecturas:** unas pocas aperturas al mes.
- **Datos:** cada libro pesa menos de 1 KB; en décadas de uso no pasa de 1 MB.
- **Crecimiento:** ninguno relevante. No hay picos ni procesos en segundo plano.

## Forma
**Monolito, sin Docker ni microservicios** (D-002). Con esta carga, una sola aplicación es lo más simple de construir, probar y publicar; separar piezas no resuelve ningún problema que tengamos.

Una sola app de Next.js (en `web/`) tiene las dos partes:

```
Celular (navegador)
   │
   ▼
┌─────────────────── Next.js en Vercel (un solo proyecto) ───────────────────┐
│  Puerta de acceso (proxy) ── ¿trae la cookie de acceso? si no → pide clave │
│                                                                             │
│  FRONTEND (pantallas, React)          BACKEND (API, funciones del servidor) │
│  - Pantalla de clave                  - POST /api/access  (entra con clave) │
│  - Pantalla principal:                - POST /api/books   (anota un libro)  │
│    formulario + lista                 - GET  /api/books   (lista)           │
│                                              │                              │
│                                       Reglas del negocio (funciones puras)  │
│                                              │                              │
│                                       Repositorio de libros (Drizzle)       │
└──────────────────────────────────────────────┼──────────────────────────────┘
                                               ▼
                                   PostgreSQL en Neon (tabla de libros)
```

- **Frontend:** las pantallas en React. El servidor arma la página con la lista ya cargada (llega rápido al celular) y el formulario envía el libro a la API. Estilos con CSS propio y los tokens del sistema de diseño (D-008).
- **Backend:** rutas de API de Next.js que corren como funciones en Vercel. Reciben, validan, aplican las reglas y guardan. Responden JSON con un código de error en inglés cuando algo no se puede hacer (equivalencia "mensaje o código exacto" en `engineering-project.md`).
- Las rutas exactas de la API y la forma de las pantallas se fijan en cada slice; las de arriba son la idea general.

### Patrones de diseño
1. **Capas:** pantalla → API → reglas del negocio → repositorio → base. Cada capa solo habla con la de abajo; así una regla se prueba sin pantalla ni base.
2. **Reglas como funciones puras:** "sin título no se guarda" (R-002) o "autor opcional" (R-003) son funciones sin base ni red: entra un dato, sale "válido" o el código de error.
3. **Repositorio:** todo acceso a la base pasa por un módulo (`guardar libro`, `listar libros`). En las pruebas, el mismo repositorio corre sobre PGlite (Postgres en memoria), sin tocar la base real.
4. **Validación en el servidor:** la pantalla puede ayudar, pero la regla se aplica siempre en la API; nada se guarda sin pasar por ella.
5. **Doble puerta de acceso:** el proxy revisa la cookie antes de mostrar cualquier pantalla, y cada ruta de la API la vuelve a revisar (la documentación de Next.js advierte que el proxy no debe ser la única defensa).
6. **Configuración por variables de entorno:** claves y conexiones nunca en el código.

## Stack
Ver `.claude/rules/engineering-project.md` §Stack (D-003, D-004, D-006, D-007, D-008).

## Integraciones
- **Neon** (base de datos), conectada con la integración de Vercel: Vercel pone `DATABASE_URL` en cada entorno.
- Ninguna otra: sin correo, pagos ni inicio de sesión externo.

## Seguridad
- **Quién entra:** solo el dueño, con una **clave de acceso** (D-005). La primera vez que abre la app en un celular escribe la clave; si es correcta, el servidor deja una cookie que dura 1 año. Sin cuentas, correo ni registro (R-006).
- **La cookie:** `HttpOnly`, `Secure`, `SameSite=Lax`; guarda una firma derivada de la clave, nunca la clave. Cambiar la clave en Vercel cierra la entrada en todos los celulares.
- **La clave:** la escribe el dueño en Vercel; el Manager y los agentes nunca la ven (R-001). Debe ser larga (20 caracteres o más).
- **Datos:** solo títulos y autores del dueño; no hay datos de otras personas (Lite, D-001).
- La walking skeleton todavía no tiene puerta de acceso: solo guarda y lee un dato de prueba sin valor. La puerta llega con VS-001.
- Dudas para VS-001: ¿límite de intentos de clave?; ¿qué dice la pantalla con una clave incorrecta?

## Entornos y secretos
| Entorno | Base de datos | `DATABASE_URL` | `ACCESS_KEY` |
|---|---|---|---|
| Local (tu PC) | Rama `dev` de Neon | `web/.env.local` (fuera de git; lo escribe el dueño) | `web/.env.local`, una clave de prueba |
| CI (GitHub Actions) | PostgreSQL de la CI y PGlite | Valor fijo de la CI, no secreto | Valor fijo de la CI, no secreto |
| Previsualización (Vercel) | Rama de Neon por previsualización (integración) | La pone Vercel | Variable de Vercel (Preview), la escribe el dueño |
| Producción (Vercel) | Rama `main` de Neon | La pone Vercel | Variable de Vercel (Production), la escribe el dueño; distinta de las demás |

- `web/.env.example` lista los nombres de las variables, sin valores.
- Ningún secreto en el código ni en git (el repositorio es público, D-007). `.env*` está en `.gitignore` y el revisor de commits lo bloquea.

## Presupuesto
**$0 al mes.** Límites de los planes gratuitos (revisados el 2026-12-15):

| Servicio | Límite | Por día | Uso esperado |
|---|---|---|---|
| Vercel Hobby | 1.000.000 invocaciones/mes · 4 h de CPU activa/mes · 100 GB de transferencia/mes | 100 publicaciones/día | Decenas de invocaciones al mes; unas pocas publicaciones al día mientras se construye |
| Neon Free | 1 GB por proyecto · 100 CU-h (horas de unidad de cómputo)/mes · 5 GB de transferencia/mes · 10 ramas por proyecto | No publica límites por día | Menos de 1 MB; minutos de cómputo |
| GitHub (repositorio público) | Actions sin costo para repositorios públicos | No aplica: el uso de Actions en repositorios públicos no se cobra ni tiene cupo diario | Una corrida por push |

- **Riesgo conocido:** Neon Free permite 10 ramas por proyecto, y la integración crea una por previsualización. Al cerrar cada slice se borran las ramas de previsualizaciones viejas.
- La base se apaga tras 5 minutos sin uso: la primera apertura tarda unos segundos (aceptado).

## Respaldos
- **Si se pierde o se daña la base:** Neon Free permite restaurar a cualquier momento de las **últimas 6 horas** (hasta 1 GB de cambios) desde su consola, y guardar 1 copia manual.
- Pasadas 6 horas, lo perdido no se recupera. El dueño lo aceptó: perder la lista es una molestia, no es grave (D-009).
- Una descarga de los libros (copia propia) queda como idea para después del MVP.

## Errores en producción
- **En la pantalla:** si algo falla al guardar o al cargar, el dueño ve un mensaje claro (por ejemplo, "No se pudo guardar. Intenta de nuevo.") y no se pierde lo que escribió. El texto exacto se fija en cada slice.
- **Al publicar:** Vercel avisa por correo si una publicación falla, y la CI de GitHub avisa si una prueba falla.
- **Para investigar:** los registros de funciones de Vercel. Sin servicios de monitoreo extra (Lite, D-010).

## Para probar en la walking skeleton
- La versión exacta de TypeScript compatible con Next.js 16.5 (la más reciente, 7.0, no está comprobada con Next).
- Que `cd web && npx playwright test {archivo}` encuentra el archivo cuando `{archivo}` llega desde la raíz (`web/tests/acceptance/…`), como lo pasa `slice-check`. Si no lo encuentra, daría un rojo falso: se ajusta el comando.
- Que Vitest solo tome `web/tests/unit` y no las pruebas de Playwright de `web/tests/acceptance`.
- Que `gh` y `gitleaks` corren en el equipo y que `npm run ci-status` falla si la CI de `main` no está en verde.
- La prueba de humo (`npm run smoke`) en la skeleton guarda y lee un dato de prueba sin valor, sin puerta de acceso. Cómo entra y dónde guarda después de VS-001 es una duda de VS-001.
