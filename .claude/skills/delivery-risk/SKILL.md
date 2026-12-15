---
name: delivery-risk
description: Clasifica el riesgo de una entrega (Bajo, Normal, Alto) por los archivos que cambió y dice qué revisión extra corre y quién la hace según el nivel del proyecto. La usa solo el Manager, antes de cada revisión de una slice o de un arreglo rápido ("¿qué revisiones corren?", "revisemos el increment").
---

# Riesgo de la entrega

> Genérico de VEGU 3.0. "Riesgo" es de cada entrega; "nivel" (Lite, Standard, Full) es del proyecto. El proyecto traduce cada tipo de riesgo Alto a sus rutas en `engineering-project.md` ("Rutas de riesgo Alto").

## 1. Qué se clasifica
Cada entrega que va a revisión, por los archivos que cambió desde la revisión anterior (`git diff --name-only <base>...HEAD`). Manda el archivo más riesgoso.

| Riesgo | La entrega toca… |
|---|---|
| **Alto** | (1) **Datos guardados**: esquema, migraciones, borrado. (2) **Identidad y acceso**: inicio de sesión, permisos, sesiones. (3) **Secretos y despliegue**: variables de entorno, configuración de la plataforma, cabeceras de seguridad. (4) **Dinero o datos personales de terceros**. (5) **Dependencias** nuevas o cambiadas. (6) **Cadena de entrega**: CI, guardas, definiciones de agentes |
| **Normal** | Lógica: código de servidor y de pantalla, validaciones, cálculos y fechas que no son de dinero |
| **Bajo** | Solo textos, estilos, imágenes o documentos |

En Lite y Standard solo importa si la entrega es **Alto** o no; Normal y Bajo se distinguen solo en Full.

## 2. Qué revisión extra corre y quién la hace
| Revisión | Lite | Standard | Full |
|---|---|---|---|
| Seguridad (`security-audit`) | Alto: Manager | Alto: Manager | Alto: agente `security` |
| Caja negra: usar la app como un usuario torpe o malicioso | — | Alto: agente `breaker-user` | Normal y Alto: agente `breaker-user` |
| Caja blanca: leer el código buscando dónde se rompe (`quality-review` §4) | — | Alto: Manager | Alto: agente `reviewer` |
| Calidad del código (`quality-review`) | — | — | Normal y Alto: agente `reviewer` |

La calidad del código al cerrar la slice en Standard no depende del riesgo: la fija el nivel (`AGENTS.md` §2).

## 3. Reglas
1. Ante la duda, se sube.
2. El Manager decide el riesgo y lo anota en una línea en el documento de la slice, con los archivos que lo deciden: `Increment 2 — riesgo Alto: (1) datos, migración nueva`. **Bajar** un riesgo necesita la aprobación del usuario, en los tres niveles.
3. En una ronda de corrección, la caja negra y la caja blanca se repiten solo si la corrección agrega comportamiento nuevo.
