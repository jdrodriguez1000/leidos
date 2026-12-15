---
name: debugging
description: Método para investigar un fallo hasta probar su causa (reproducir, guardar la evidencia, una hipótesis, el experimento mínimo, causa probada con una prueba en rojo), con tiempo máximo, cómo reproducir fallos intermitentes, veredicto y quién hace el arreglo. La usa el Manager ante un fallo sin causa clara ("esto falla y no sé por qué", "la CI se cayó otra vez"); la segunda vez que falla lo mismo es obligatoria.
---

# Depuración

> Genérico de VEGU 3.0. Se investiga **una pregunta a la vez**: "¿por qué falla X?". Aquí no se corrige nada: el arreglo lo hace quien corresponde (§5). Comandos: `engineering-project.md`.

## 1. Cuándo se usa
- Un fallo sin explicación al primer intento (el mensaje no dice la causa), un arreglo que no funcionó, o una herramienta o el entorno que fallan sin causa clara (CI, red, base remota).
- **Obligatoria** la segunda vez que falla lo mismo (`manager-playbook` §9).
- **No** para un rojo con mensaje claro ("esperaba 3, recibió 2") ni para un hallazgo que ya trae su caso exacto.
- Antes de empezar: revisar `lessons.md` (si existe) y correr las pruebas en `main` limpio; quizá la causa ya se conoce.

## 2. El método, en orden
1. **Reproducir:** primero aislado (solo esa prueba), luego donde falló (suite completa, misma base, mismo dispositivo). Contar: "falló N de M".
2. **Guardar la evidencia** apenas aparece: la salida exacta, la traza y el comando. La corrida siguiente suele borrar la anterior.
3. **Hipótesis:** una sola frase comprobable ("la prueba lee el aviso del guardado anterior"), y qué la refutaría.
4. **Experimento mínimo:** el cambio más pequeño que distingue la hipótesis de la alternativa. Una variable a la vez; el resultado se anota tal cual.
5. **Causa probada:** la hipótesis que sobrevivió y una **prueba en rojo** que falla por esa causa y no por otra. Sin esa prueba, la causa es solo "probable".

## 3. Cómo reproducir
- **Intermitente:** repetir la prueba unas 20 veces seguidas, sin reintentos y de a una, parando en el primer fallo. Después, en paralelo: si solo falla en paralelo, es competencia por la base o el servidor.
- **Base remota:** un corte de conexión no es un defecto de la app hasta demostrarlo.
- **Red o nombres de servidor:** probar la resolución 2 o 3 veces antes de dar un servicio por caído.

## 4. Tiempo máximo
**45 minutos**, ampliable a 60 si el último experimento acotó la causa. Al llegar, se para y se entrega lo que hay: un "no reproducido" o "probable" honesto vale más que otra hora de vueltas.

## 5. Veredicto y quién arregla
- **Causa confirmada** (con su prueba en rojo) · **probable** (con el experimento que la confirmaría) · **no reproducido** (con lo intentado y cuántas corridas).
- **Del código de la app:** el `coder`, con la prueba en rojo como su prueba. **De una prueba de aceptación:** el `tester`. **De una herramienta o el entorno:** el Manager. **De la definición:** el usuario decide.
- Una línea en el documento de la slice (o en el PR del arreglo rápido): `Depuración: <fallo> → <veredicto> — <causa> — arregla: <quién>`. Si la causa puede repetirse, lección.
- Otro fallo que aparece en el camino no se persigue: se anota aparte.

## 6. Lista de autorrevisión
Antes de dar el veredicto, los puntos que fija el nivel (`AGENTS.md` §2). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2.
1. Se reprodujo, con el conteo "falló N de M", aislado y donde falló.
2. La evidencia quedó guardada antes de la corrida siguiente.
3. La hipótesis es una frase comprobable, con lo que la refutaría.
4. Cada experimento cambió una sola variable, y su resultado está anotado tal cual.
5. "Confirmada" solo con una prueba en rojo que falla por esa causa; si no, "probable".
6. Se revisó primero `lessons.md` y se corrieron las pruebas en `main` limpio.
7. Un intermitente se repitió de a una y sin reintentos antes de concluir.
8. Se respetó el tiempo máximo.
9. Un corte de red o de base remota no se dio por defecto de la app sin demostrarlo.
10. El arreglo va a quien corresponde, con la prueba en rojo; otro fallo encontrado quedó anotado aparte.
