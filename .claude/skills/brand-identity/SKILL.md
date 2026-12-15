---
name: brand-identity
description: Paso 2 de Foundation, solo si el producto tiene pantallas. Define con el usuario la identidad visual (colores, letras, espacios, tono de voz, logo) y deja la base del sistema de diseño en `_project/design-system.md`. La usa el Manager.
---

# Identidad visual

> Genérico de VEGU 3.0. Aplica la regla común de Foundation (`product-discovery` §1): decidir lo justo, las dudas al roadmap, sin repreguntar en círculo. **Si el producto no tiene pantallas, este paso se salta completo** y se anota en `state.md`.

## 1. De dónde sale la marca
- **Si el cliente ya tiene marca** (logo, colores, tipografía, manual de marca), se toma de ahí; no se rediseña.
- **Si no la tiene**, se crea con el usuario.

## 2. Qué se define
- **Tono de voz:** cómo le habla la app al usuario (tú o usted, cercano o formal), con un ejemplo de botón y uno de mensaje de error.
- **Referencias:** apps o páginas que le gustan y que no le gustan, y por qué.
- **Modo claro, oscuro o los dos.**
- **Colores:** nombrados por su **uso** (`primary`, `destructive`, `muted`…), no por cómo se ven.
- **Letras y espacios:** familia, escala de tamaños, escala de espacios y bordes.
- **Accesibilidad:** contraste WCAG AA (4,5:1 en texto normal; 3:1 en texto grande, bordes e iconos) y tamaño mínimo de letra.

**No hace** el diseño de las pantallas: eso es de cada slice, con `ui-design`, que amplía este sistema solo cuando una slice lo necesita.

## 3. Lo que deja
`_project/design-system.md` (el logo y las imágenes, en `_project/assets/`):
```
# Sistema de diseño
## Tono de voz    ← con el ejemplo de botón y de error
## Referencias    ← lo que le gusta y lo que no, y por qué
## Colores        ← token | uso | claro | oscuro | contraste medido
## Letras
## Espacios y formas
## Accesibilidad  ← mínimos del proyecto
```
La página de la walking skeleton ya sale con esta marca.

## 4. Antes de pedir la aprobación
1. Recorrer la lista de §5 (toda, en cualquier nivel). Ronda 2 solo si la ronda 1 corrigió algo; máximo 2.
2. Lanzar el agente `judge` con esta lista, `design-system.md` y `product.md`.
3. El usuario recibe todo en lenguaje sencillo, con cada hallazgo del `judge` y cómo se resolvió. Aprueba, y va un commit `docs: identidad visual`.

## 5. Lista de revisión (también es la rúbrica del `judge`)
1. Cada par de texto y fondo tiene su contraste **medido** y cumple AA.
2. Si el cliente tenía marca, se respetó; nada de ella se cambió sin su aprobación.
3. Los colores se nombran por su uso, no por cómo se ven.
4. El tono de voz trae los dos ejemplos (botón y error) y cuadra con el perfil del usuario de `product.md`.
5. Lo que el usuario dijo que le gusta y que no le gusta se refleja.
6. Está decidido el modo claro, oscuro o los dos, y cada color tiene valor en cada modo elegido.
7. Hay tamaño mínimo de letra y escala de espacios.
8. No hay diseño de pantallas (eso es de `ui-design`, en cada slice).
