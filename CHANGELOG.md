# Registro de cambios

Formato `X.YYY.ZZZ`. Solo sube lo que **llega a producción**: **X** mayor (se rompe algo que el usuario ya tenía) · **YYY** menor (una slice en producción; la walking skeleton es `0.001.000` y el MVP terminado, `1.000.000`) · **ZZZ** parche (una corrección en producción). No suben documentos, planes, memoria, pruebas solas, CI ni cambios a VEGU. Al subir un número, los de la derecha vuelven a cero. Cada versión lleva la etiqueta `vX.YYY.ZZZ`. Lo más reciente va arriba; cada entrada dice qué puede hacer ahora el usuario.

## 0.001.000 — 2026-12-15
Primera versión publicada de Leídos: puedes abrir la app en tu celular y ver su página de inicio con la marca. Por dentro ya guarda y lee en la base de datos, y cada cambio se prueba solo antes de publicarse.
