# Ingeniería en este proyecto

> Aterriza `engineering.md` en este proyecto; si chocan, manda este archivo. **Único lugar** del stack, las carpetas y los comandos: los demás archivos lo citan, no lo copian (salvo las carpetas que reciben las guardas de `.claude/agents/`, porque un hook no lee otro archivo). Cada pieza se llena en `architecture-definition` o cuando se decide, con su `D-XXX`; hasta entonces queda `COMPLETAR AL DECIDIR`. Máximo 45 líneas.

## Stack
- COMPLETAR AL DECIDIR

## Carpetas
- Código de la app (cuenta para el tamaño del increment y para PI-6): COMPLETAR AL DECIDIR
- Pruebas de aceptación (las escribe el `tester`; el `coder` no las toca): COMPLETAR AL DECIDIR
- Pruebas del `coder` (las de su ciclo rojo → verde): COMPLETAR AL DECIDIR
- Reproducciones del `breaker-user` (fuera de git): COMPLETAR AL DECIDIR
- Rutas de riesgo Alto, por tipo (`delivery-risk`): COMPLETAR AL DECIDIR

## Comandos
Los de pruebas muestran solo los fallos y el resumen: la salida larga llena el contexto. Los scripts de `.claude/scripts/` leen esta tabla: un comando que no aplica dice `no aplica`.

| Para qué | Comando |
|---|---|
| Revisión estática (lint y tipos) | COMPLETAR AL DECIDIR |
| Pruebas unitarias e integración | COMPLETAR AL DECIDIR |
| Pruebas de punta a punta | COMPLETAR AL DECIDIR |
| Pruebas de aceptación de un archivo (`{archivo}`) | COMPLETAR AL DECIDIR |
| Servidor local | COMPLETAR AL DECIDIR |
| Seguridad: secretos en el historial (siempre enmascarado) y dependencias | COMPLETAR AL DECIDIR |
| Mutación (solo Full) | COMPLETAR AL DECIDIR |
| Estado de la CI en `main` (falla si no está en verde) | COMPLETAR AL DECIDIR |
| Prueba de humo en producción (guarda y lee un dato) | COMPLETAR AL DECIDIR |

## Equivalencias
- "PR a `main`": COMPLETAR AL DECIDIR (repositorio, cómo se abre y cómo se fusiona)
- "Mensaje o código exacto": COMPLETAR AL DECIDIR

## Excepciones
- Ninguna.

## Si trabajas en Mac o Linux
En Windows no hay sandbox: un script que abre `.env` por dentro es un riesgo aceptado. En Mac, Linux o WSL2 (revisar antes la documentación de Claude Code):
1. Activar `/sandbox` con el modo estricto (pestaña *Overrides*).
2. Las reglas `deny` de lectura de `.env` ya valen para el sandbox: no se escriben dos veces.
3. Sumar a la prueba de humo de las guardas un 5.º intento: leer `.env` con un script (por ejemplo `node -e`) → debe fallar.
4. Quitar el riesgo aceptado de arriba.
