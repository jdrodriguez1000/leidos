# Decisiones vigentes

> ¿Qué se decidió y por qué? **Solo las vigentes:** una decisión reemplazada se borra y el commit lo dice (`D-012 — reemplazada por D-040`). Máximo 150 líneas. Último ID usado: D-011.

Formato (3 líneas):
```
### D-012 — 2026-12-06 — Errores del servidor en inglés, texto en español solo en pantalla
Por qué: el código se compara en las pruebas; el texto puede cambiar sin romperlas.
Descartado: textos en español desde el servidor.
```

---

### D-001 — 2026-12-15 — Nivel del proyecto: Lite
Por qué: (1) solo la usa el dueño → Lite; (2) no guarda dinero ni datos de otras personas, solo títulos y autores → Lite; (3) si falla, es una molestia → Lite.
Descartado: Standard y Full; ninguna respuesta los pide.

### D-002 — 2026-12-15 — Forma: un monolito, sin Docker ni microservicios
Por qué: 1 usuario y 1 o 2 escrituras al mes; una sola app de Next.js con pantallas y API es lo más simple de construir, probar y publicar.
Descartado: microservicios y Docker (ninguna carga ni necesidad los justifica); frontend y backend en proyectos separados (doble publicación sin ganancia).

### D-003 — 2026-12-15 — Next.js con TypeScript, publicado en Vercel Hobby
Por qué: el dueño ya lo usa en otro proyecto; gratis; sirve en el celular sin instalar nada; pantallas y API en un solo proyecto.
Descartado: HTML con funciones sueltas (menos ayuda para pruebas y estructura); otros hostings (sin ventaja y el dueño no los conoce).

### D-004 — 2026-12-15 — Datos en PostgreSQL de Neon Free (integración de Vercel), con Drizzle ORM y `pg`
Por qué: gratis y sobrado (1 GB contra < 1 MB); Vercel pone `DATABASE_URL` en cada entorno; restauración de 6 horas incluida; el dueño ya lo conoce.
Descartado: Vercel Blob o archivos (sin consultas ni orden fiable); Supabase (otra cuenta sin ventaja); SQL a mano sin ORM (sin migraciones).

### D-005 — 2026-12-15 — Acceso con una clave (`ACCESS_KEY`) y una cookie de 1 año
Por qué: cumple R-006 sin cuentas ni registro; la clave vive solo en Vercel y en `web/.env.local`; la cookie guarda una firma, no la clave; doble puerta (proxy y cada ruta de la API).
Descartado: protección de Vercel (obliga a iniciar sesión en Vercel desde el celular); correo con código (necesita un servicio externo); app sin protección (rompe R-006).

### D-006 — 2026-12-15 — Pruebas con Vitest + PGlite y Playwright (vista de celular); CI en GitHub Actions con PostgreSQL 17
Por qué: Vitest y PGlite prueban reglas y repositorio sin red; Playwright prueba como el dueño en el celular; la CI corre todo en cada push, gratis en un repositorio público.
Descartado: probar contra la base real de Neon (lenta y gasta cómputo); pruebas solo en escritorio (el dueño usa el celular).

### D-007 — 2026-12-15 — Repositorio público `jdrodriguez1000/leidos` en GitHub
Por qué: lo pidió el dueño; GitHub Actions sin costo.
Descartado: privado (recomendado por el Manager; el dueño eligió público). Consecuencia: ningún secreto en el código ni en git.

### D-008 — 2026-12-15 — Estilos con CSS propio y los tokens del sistema de diseño
Por qué: pocas pantallas; los tokens de `design-system.md` pasan directo a variables de CSS; sin dependencias.
Descartado: Tailwind u otra librería (una dependencia más para dos pantallas).

### D-009 — 2026-12-15 — Respaldo: solo la restauración de 6 horas de Neon Free
Por qué: el dueño dijo que perder la lista es una molestia, no algo grave; cuesta $0 y no agrega trabajo.
Descartado: plan pago de Neon con más historia (costo sin necesidad); copia propia antes del MVP (queda como VS-005).

### D-010 — 2026-12-15 — Errores en producción: mensaje en pantalla, correos de Vercel y de la CI, y registros de Vercel
Por qué: un solo usuario que ve el error al usarla; Lite.
Descartado: servicios de monitoreo como Sentry (otra cuenta y configuración sin necesidad).

### D-011 — 2026-12-15 — Revisor de código: ESLint con `eslint-config-next`
Por qué: Next.js 16 quitó `next lint` y pide elegir uno; ESLint con la configuración oficial de Next.js es la opción que su documentación muestra primero y la que el dueño aprobó.
Descartado: Biome (más rápido, pero sin las reglas propias de Next.js); ninguno (`npm run lint` está en los comandos y en la CI).
