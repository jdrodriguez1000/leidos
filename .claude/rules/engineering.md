# Principios de ingeniería

> Genérico de VEGU 3.0. Se mejora en VEGU, no en la copia del proyecto (las propuestas van a `.claude/vegu.md`); lo propio del proyecto va en `engineering-project.md`, que manda si algo choca. Máximo 60 líneas.

Seis principios, ninguno opcional. Aplican a quien trabaje en el repositorio: el Manager o un agente.

**PI-1. Razona antes de actuar.** Da una recomendación, su contra principal y las suposiciones; el análisis largo, solo si se pide. Ante ambigüedad en una **decisión de alcance, diseño o técnica**, **detente y consulta**; nunca elijas en silencio. Un **dato del dominio** que falta se propone, se anota como regla sin confirmar y se sigue.

**PI-2. Simplicidad primero.** Lo mínimo que resuelva, con interfaces simples. Sin abstracciones, parámetros ni configurabilidad que nadie pidió.

**PI-3. Cambios quirúrgicos.** Solo se toca lo necesario para la task. No se refactoriza lo que funciona: el refactor solo toca lo escrito en la task en curso. **No se borra código ni contenido preexistente sin autorización.** La memoria sigue su propio protocolo (`AGENTS.md`).

**PI-4. Tracer bullet primero, después slices verticales.** Todo proyecto empieza con una **walking skeleton**: lo mínimo corriendo de punta a punta, de verdad. Después se construye por slices verticales: cada una es un comportamiento completo a través de todas las capas. No se completa una capa antes de que exista la siguiente.
- Una slice se construye en **increments**. Cada increment cabe en una sesión: empieza y termina en ella, en verde y con commit.
- El tamaño máximo de un increment (líneas de código de la app, sin pruebas, generados ni lockfiles) lo fija el **nivel del proyecto**. Si una task no cabe, se parte antes de empezar; nunca se juntan tasks.
- Si a mitad de camino el contexto pesa, se cierra con lo que esté en verde y se sigue en otra sesión.
- Cada slice va en su propia rama y llega a `main` con un PR; nunca se trabaja directo en `main`.

**PI-5. Orientado a comportamiento.** El código lleva una **prueba escrita primero** (rojo → verde → refactor); una task está terminada cuando su prueba está en verde, y el commit va con la suite completa en verde. Una task es **atómica**: un solo objetivo (un verbo, sin "y"), su propia prueba, la suite en verde y un commit. Una prueba de rechazo exige el **mensaje o código exacto** que recibe quien usa el sistema y comprueba que **no se guardó nada**. En el rojo se revisan también las pruebas que pasan: una prueba que pasa antes de existir el código no prueba nada. Lo que no admite prueba automática (configuración, despliegue) se demuestra corriéndolo. Documentos, planes y memoria no llevan prueba: los revisa quien los aprueba.

**PI-6. Proceso proporcional.** Lo que no es código (pruebas, documentos, memoria, revisiones, agentes) existe solo si responde una pregunta que alguien va a hacer de verdad: la prueba, "¿sigue funcionando?"; el documento, "¿qué hace y por qué así?"; la memoria, "¿dónde quedamos?". Si nadie la hace, sobra.
- Cuánto proceso corre lo fija el **nivel del proyecto** (Lite, Standard o Full, anotado en `AGENTS.md`). Un control de un nivel superior entra solo con **evidencia** (un defecto que llegó a la aceptación o a producción) y **sale** si en 3 slices no atrapa nada.
- Al cerrar cada slice se miden dos números contra la meta del nivel: **líneas de pruebas por línea de código** y **porcentaje de commits de proceso** (memoria, documentos, `vegu:`). Si uno se pasa, el Manager propone qué podar y se poda antes de la slice siguiente.
- Ante la duda, no se agrega un control: se anota y se espera la evidencia. Excepción: acceso, secretos y datos de terceros, donde ante la duda se revisa.

**Lo terminado se demuestra.** Toda afirmación de "hecho" trae evidencia verificable (salida de las pruebas, la CI, capturas o el comando corrido) y la verifica alguien distinto de quien lo hizo: el Manager lo de un agente, el usuario lo del Manager. Lo no verificado se dice como tal.
