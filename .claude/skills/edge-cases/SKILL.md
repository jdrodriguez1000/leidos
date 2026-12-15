---
name: edge-cases
description: Catálogo de casos borde (valores límite, clases de equivalencia, cantidades, textos, fechas, servidor y uso de la app) y cómo el `tester` escribe las pruebas de aceptación en rojo sin ver el código. La carga el agente `tester`; el Manager la usa en Full al definir los casos borde de una slice, y quien busca "dónde se rompe" (`quality-review` §4, `breaker-user`) la usa como ideas de ataque.
---

# Casos borde

> Genérico de VEGU 3.0. Los **valores** (topes, largos, plazos) no se copian aquí: se leen en `_persistence/rules.md` al usarlos. Los bordes propios del dominio están en `product.md`, sección "Casos borde" (solo Full).

## 1. Cómo se usa
1. Por cada criterio de la slice, se eligen **los bordes que le aplican** (§3 a §7). No todos aplican siempre.
2. **Valores límite:** para cada tope, justo debajo, exactamente en el límite y justo encima (tope − 1, tope, tope + 1).
3. **Clases de equivalencia:** se agrupan las entradas que se comportan igual (válidas, cero, negativas, texto) y se prueba un representante por grupo, más sus límites.
4. **Si el resultado de un borde no está definido** en un criterio, una regla o una decisión, no se inventa: el `tester` lo devuelve como "criterio no verificable"; quien busca fallas lo anota como sospecha.
5. **"Esto no aparece":** antes de exigir que un texto corto no aparezca, comprobar que la app no lo contiene ya; si lo contiene, usar igualdad exacta o una lista cerrada de lo permitido.

## 2. El `tester`: pruebas de aceptación en rojo
- Escribe una prueba por criterio del increment (con sus bordes), **solo con el contrato del plan**: rutas, nombres, identificadores y textos exactos. No lee el código ni supone detalles internos.
- Las escribe como dice `tdd-cycle` §5, en su carpeta (`engineering-project.md`).
- No agrega comportamientos que ningún criterio pide: un borde que falta en los criterios va a su reporte como propuesta.
- **Foco en las reglas del negocio.** Los bordes de §3 a §7 se escriben solo para los criterios que aplican una regla del negocio (`_persistence/rules.md`, R-XXX) o que protegen datos o acceso. Un criterio técnico, temporal o de infraestructura (rutas de prueba, scripts, configuración, una pantalla sin reglas) lleva solo lo mínimo: una prueba del caso que funciona y, si el criterio nombra un fallo, una del fallo. Ante la duda, menos pruebas: lo que falte va al reporte como borde propuesto.
- Corre sus pruebas y anota **por qué falla cada una**. Si una falla solo porque la ruta o la pantalla aún no existen, lo dice: el `coder` confirma el motivo con su esqueleto.

## 3. Valores y cantidades
- **Cero, uno y negativos:** ¿se aceptan, se rechazan o significan algo?
- **Valores muy grandes:** totales y acumulados por encima del máximo del tipo de dato; se guardan y suman sin desbordarse.
- **Exactitud:** ninguna operación deja decimales sueltos y la suma de las partes es igual al total. Un reparto con residuo necesita una regla de redondeo decidida.
- **Entrada de números:** con y sin separadores de miles, con símbolo, con espacios, con el separador decimal de la región del usuario y el de otra, letras, vacío y solo espacios.
- **Salida:** el formato de la región del usuario, también con cero y negativos.

## 4. Textos y entradas que identifican algo
- Vacío, solo espacios, 1 carácter, máximo − 1, máximo y máximo + 1; espacios al inicio o al final.
- Tildes, ñ, mayúsculas y minúsculas, emojis, nombres muy largos y sin espacios.
- **Formas equivalentes** de una entrada que identifica algo (correo, código, dirección): mayúsculas, espacios, tildes, caracteres codificados, separadores repetidos. ¿Se tratan como la misma entrada?
- Una regla que dice "en silencio" o "se ignora" se prueba con lo ignorado **pegado a algo que sí entra**, no solo suelto.
- Renombrar no cambia el identificador ni rompe el historial.

## 5. Fechas y tiempo (zona horaria del usuario, `AGENTS.md` §1)
- Cambio de día y de mes: un evento a las 11:30 p. m. del último día del mes en la zona del usuario es de ese mes, aunque en UTC ya sea el siguiente.
- Meses de 30 y 31 días, febrero de 28 y 29, cambio de año, horario de verano si la zona lo tiene, festivos si una regla depende de ellos.
- Vencimientos: justo antes, exactamente al vencer y justo después.
- Una prueba de "en N s o menos" lleva también la cota inferior: la superior sola deja pasar un tiempo de cero.

## 6. Servidor y datos
- **La base de datos caída** o que no responde: qué ve el usuario, y que no se pierda lo que escribió.
- **Peticiones sin tipo de contenido** o con uno inesperado.
- Resultado vacío; una restricción que la base rechaza y el código no maneja.
- Un registro inactivo no recibe datos nuevos, pero su historial se conserva.

## 7. Uso de la app
- **Doble clic o doble envío:** se registra una sola vez.
- **Sesión vencida** a mitad de una tarea: no se pierde el dato en silencio.
- **Otro usuario o sin sesión:** no ve ni cambia lo que no le corresponde.
- **Dos dispositivos a la vez** cambiando el mismo registro.
- **Sin conexión** o con la red a medias, según lo que diga el criterio.
- **Pantallas:** el ancho más pequeño que se soporta y el teclado abierto tapando el botón.
- **Volver atrás, deshacer y rehacer** en una pantalla que reescribe un campo.
- **Estados:** vacío (primer uso), cargando, error y éxito.

## 8. Lista de autorrevisión del `tester`
Al terminar, los puntos que fija tu nivel (`AGENTS.md` §2). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2; lo que siga en ❌ se reporta. Lo que revisa el hook (solo tocaste pruebas, todas fallan, cada criterio del increment tiene prueba) no está aquí.
1. Anoté por qué falla cada prueba, y falla porque falta el comportamiento.
2. Cada tope de un criterio tiene justo debajo, en el límite y justo encima.
3. Cada rechazo exige el mensaje o código exacto y comprueba que no se guardó nada.
4. Ningún resultado sin definir lo inventé: va como "criterio no verificable".
5. Usé solo el contrato del plan; no supuse nada del código.
6. Valores con igualdad exacta y fechas fijas en la zona del usuario.
7. Las formas equivalentes de cada entrada que identifica algo están probadas.
8. Antes de exigir que un texto no aparezca, comprobé que la app no lo contiene ya.
9. Si el criterio guarda datos: doble envío, base caída y petición sin tipo de contenido.
10. Textos con tildes, ñ, emojis y nombres muy largos y sin espacios, donde el criterio recibe texto.
11. Fechas: cambio de día, de mes y de año en la zona del usuario, donde el criterio usa fechas.
12. Cada pantalla del criterio tiene sus estados: vacío, cargando, error y éxito.
13. Ninguna prueba agrega un comportamiento que ningún criterio pide.
