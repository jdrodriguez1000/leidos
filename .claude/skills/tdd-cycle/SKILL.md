---
name: tdd-cycle
description: Cómo se aplica la prueba primero (rojo → verde → refactor) a cada task del plan: rojo válido, verde mínimo, refactor acotado, un commit por task y cómo se escribe una buena prueba (valores exactos, fechas fijas, sin red real). La carga el agente `coder`; el `tester` usa su §5 para escribir las pruebas de aceptación.
---

# Ciclo de prueba primero

> Genérico de VEGU 3.0. Si algo de aquí choca con el plan aprobado, manda el plan: detente y devuelve `BLOCKED` con la razón. Carpetas y comandos: `engineering-project.md`.

## 1. Antes de empezar
- Las pruebas de aceptación del `tester` ya están en rojo, en su commit. **No se tocan** (lo revisa el hook): si crees que una está mal, `BLOCKED` con la razón.
- Una task a la vez, en el orden del plan.

## 2. Rojo: la prueba que falla
1. Escribe la prueba que pide la task, y solo esa (o una tabla de casos del mismo comportamiento). Si la task ya la cubre una prueba de aceptación, esa es tu rojo; escribe una propia solo si cubre algo que la de aceptación no cubre.
2. Corre solo ese archivo y **confirma la razón del fallo**: falta el comportamiento (la aserción no se cumple). No vale un fallo por un error de escritura, un import, la configuración o los tipos: corrígelo primero.
3. Si la función o la ruta no existen, crea un **esqueleto** con la firma del contrato del plan (lanza "no implementado" o devuelve un valor neutro) y mira que falle por el motivo correcto. Una prueba de rechazo que falla solo porque la ruta no existe no prueba nada.
4. **Si pasa a la primera, detente:** o el comportamiento ya existe o la prueba no prueba nada. Si no lo puedes explicar, `BLOCKED`.
5. Si a veces pasa y a veces falla, no sigas: `BLOCKED` con la causa que sospechas.

## 3. Verde: el mínimo que pasa
- El mínimo código que hace pasar la prueba. Nada de ramas, parámetros u opciones que ninguna prueba pida.
- Corre **toda** la suite. Si se rompe una prueba anterior, corrige tu código, nunca la prueba.
- Lo que una herramienta no confirma (un valor, un orden, un formato) se verifica con el dato, no con la suposición.

## 4. Refactor y commit
- Limpia solo lo escrito en esta task (nombres claros, sin duplicación, funciones cortas), sin comportamiento nuevo, y vuelve a correr la suite.
- **Un commit por task**, con su prueba y su código: `feat(VS-XXX): N. <nombre de la task>` (N es su número en el plan; `fix(VS-XXX)` si corrige un hallazgo). Nunca con una prueba marcada "solo esta" o "saltar", ni con una prueba comentada.

## 5. Cómo se escribe una buena prueba
- **Una prueba, un comportamiento**, en Preparar → Actuar → Verificar. El nombre dice el comportamiento y el criterio o la task: `"criterio 3: rechaza un enlace sin http"`.
- **Valores exactos:** las reglas del dominio (dinero, cantidades, conteos) se comparan con igualdad exacta, nunca "aproximadamente". El dinero se guarda y compara en la unidad entera que diga el proyecto. El formato de pantalla se prueba solo en la función que formatea.
- **Fechas fijas**, en la zona horaria del usuario (`AGENTS.md` §1): se fija la hora al inicio y se restaura al final. Nada depende del reloj ni de la zona de la máquina.
- **Sin red real ni servicios externos** en las unitarias. La base de pruebas nunca es la de producción.
- **Toda conexión remota** en pruebas tiene un límite de tiempo menor que el de la prueba.
- **Una prueba de humo** lleva su caso malo a propósito, que debe fallar.
- Se prueba el resultado visible, no los detalles internos. Ninguna prueba depende del orden, de otra prueba ni de la fecha real.
- Datos de prueba realistas, con los nombres del glosario si existe.

## 6. Lista de autorrevisión
Al terminar el increment, los puntos que fija tu nivel (`AGENTS.md` §2). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2; lo que siga en ❌ se reporta. Lo que revisa el hook (suite en verde, lint y tipos, un commit por task, pruebas del `tester` intactas, tope de líneas) no está aquí.
1. Vi fallar cada prueba nueva por la razón correcta, y anoté esa razón.
2. Ninguna prueba pasó a la primera sin explicación.
3. Las interfaces son idénticas al contrato del plan: nombres, rutas, parámetros, errores, identificadores y textos.
4. El código es el mínimo que piden las pruebas; nada "por si acaso".
5. Un rechazo devuelve el mensaje o código exacto y no guarda nada, y su prueba lo comprueba.
6. Los valores del dominio se comparan con igualdad exacta.
7. Las fechas están fijas en la zona del usuario.
8. Cuando se rompió una prueba ajena, corregí mi código, no la prueba.
9. Ninguna prueba usa red real ni la base de producción; toda conexión remota tiene su límite de tiempo.
10. Cada prueba de humo tiene su caso malo, que falla.
11. El refactor solo tocó lo de esta task y no agregó comportamiento.
12. Nombres que dicen qué es o qué hace, con los del glosario; los comentarios dicen el porqué.
13. Las pruebas no dependen del orden, de otra prueba ni de la fecha real.
