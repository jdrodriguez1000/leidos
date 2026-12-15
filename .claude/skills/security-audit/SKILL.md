---
name: security-audit
description: Revisión de seguridad de una entrega de riesgo Alto, que se suma a la `/security-review` de Claude Code: secretos, dependencias, acceso a datos ajenos, inyección, sesiones, entradas, configuración, logs, datos de prueba y cadena de entrega, con severidad y origen. La usa el Manager en Lite y Standard ("revisión de seguridad del increment 2"); en Full la carga el agente `security`.
---

# Revisión de seguridad

> Genérico de VEGU 3.0. Cuándo corre: `delivery-risk` §2. **Solo lectura:** encuentra, explica y clasifica; nunca corrige. Si hay duda de cómo funciona una opción de una librería, se revisa su documentación vigente antes de reportar.

## 1. Orden
1. **La `/security-review` de Claude Code** sobre la rama de la slice. La lanza siempre el Manager; en Full le pasa el resultado al agente `security`. Sus hallazgos entran a §3 como los demás.
2. **Herramientas** (comando "Seguridad" de `engineering-project.md`): detector de secretos en **todo** el historial, siempre enmascarado, y auditoría de dependencias. Un código de salida de error puede ser "encontró algo" o "falló": leer el mensaje.
3. **Lectura por riesgo** (§2): primero lo nuevo de la slice; en inicio de sesión y acceso a datos, **todo** el código relacionado.
4. **Severidad y origen** (§3), y entrega (§4).

## 2. Dónde mirar
1. **Acceso a datos ajenos:** cada función de servidor y cada ruta es una puerta pública y verifica la sesión **dentro de sí misma**. Las consultas filtran por el dueño (`id` **y** usuario de la sesión). El usuario sale siempre de la sesión, nunca del formulario, la URL o el cuerpo. Al navegador llegan solo los campos necesarios.
2. **Inyección:** consultas o comandos armados pegando texto del usuario → Crítica. Constructores de consultas y plantillas parametrizadas, bien.
3. **Secretos (R-001):** ninguno en el código, las pruebas, las capturas ni los logs. Las variables que el framework publica al navegador nunca llevan un secreto. El archivo de ejemplo trae solo nombres. En la entrega, el secreto va enmascarado: archivo, línea y tipo.
4. **Dependencias:** vulnerabilidad crítica o alta en lo que llega a producción → Alta; solo en desarrollo → Media o Baja. Cada dependencia nueva tiene su decisión y es un paquete conocido y mantenido; desconfiar de nombres parecidos a uno famoso.
5. **Inicio de sesión y sesiones:** registro público solo si se decidió; límite de intentos activo donde corre la app; expiración decidida; cookies `HttpOnly`, `Secure` y `SameSite`; cerrar sesión la invalida en el servidor; el error de inicio no dice si falló el usuario o la clave.
6. **Entradas:** validación en el servidor (rangos, fechas, largo máximo); HTML con texto del usuario sin escapar → Alta; redirecciones solo a destinos internos.
7. **Configuración:** cabeceras de seguridad (`Content-Security-Policy` o `frame-ancestors`, `Referrer-Policy`, `X-Content-Type-Options`); en producción, errores sin detalles internos y sin mapas de código públicos; previsualizaciones protegidas y nunca con la base de producción.
8. **Logs:** sin objetos completos, datos personales, correos, tokens ni la sesión.
9. **Datos de prueba:** la base de pruebas no es la de producción; ni pruebas ni capturas muestran datos reales.
10. **Inteligencia artificial** (si la slice la usa): el texto del usuario o de terceros es dato, nunca instrucción; la IA no actúa ni lee datos sin la verificación del punto 1.
11. **Cadena de entrega** (CI, guardas, definiciones de agentes): cada opción de un comando permitido a un agente que escriba archivos, cargue configuración o ejecute código está prohibida en su guarda. En cada diff de pruebas, buscar código que lea o escriba archivos o lance procesos: un agente que corre sus propias pruebas puede rodear las guardas.

## 3. Severidad y origen
1. ¿Permite ver o cambiar datos sin ser el dueño, entrar sin credenciales, registrarse sin permiso o expone un secreto? → **Crítica**.
2. Si no: ¿se aprovecha con poco esfuerzo y sin acceso especial? → **Alta**.
3. Si no: ¿es un riesgo real que exige condiciones difíciles (límite de intentos débil, sesión muy larga, cabecera faltante)? → **Media**.
4. Si no: buena práctica pendiente sin riesgo directo hoy → **Baja**.
5. Con duda entre dos, la más alta, y se dice por qué.
- **Origen:** del cambio (la slice lo agregó, o el código nuevo provoca o expone el riesgo) o preexistente. El origen no cambia la severidad; una Crítica o Alta preexistente se lleva al usuario en el momento.

## 4. Cómo se entrega un hallazgo
**Qué pasa** (empezando por el tipo de fallo) · archivo:línea · severidad · origen · cómo podría aprovecharse (una frase) · cómo se corrige. Cada hallazgo pasa por la ficha (`manager-playbook` §5): seguridad Crítica o Alta del cambio va "ahora", al `coder`, con su caso exacto.

## 5. Lista de autorrevisión
Los puntos que fija el nivel (`AGENTS.md` §2). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2.
1. Corrí la `/security-review` y las dos herramientas, o dije cuál no corrió y por qué.
2. Revisé cada punto de §2 en cada archivo del diff: hallazgo, "resistió" o "no aplica".
3. En inicio de sesión y acceso a datos leí todo el código relacionado, no solo el diff.
4. Ningún secreto aparece sin enmascarar en lo que entrego.
5. Cada hallazgo tiene severidad con su razón y su origen.
6. Cada "cómo podría aprovecharse" está en una frase, sin pasos de ataque.
7. Lo que no pude demostrar va como sospecha.
8. Cada hallazgo de la `/security-review` está clasificado aquí, no copiado tal cual.
