# Reglas del Proyecto — Genealogía Zavaro – Sarasa (1627–2027)

Este documento recoge las normas obligatorias de autenticidad documental y diseño editorial para toda la aplicación.

## 1. Autenticidad estricta de imágenes
- **Prohibido usar imágenes de stock**, avatares genéricos, siluetas genéricas ni rostros o escenas generadas por IA.
- **Toda imagen referenciada en la aplicación debe existir físicamente** en `public/images/familia/` o `public/images/historicas/`, procedente de `recursos-origen/`.
- **Fichas sin fotografía real:** Cuando una persona no dispone de fotografía documentada en el archivo local, se debe mostrar un **monograma tipográfico elegante** con sus iniciales, fechas de nacimiento/fallecimiento y lugar de origen, nunca un icono de imagen rota ni un avatar ficticio.

## 2. Encuadre y visualización documental
- **Retratos verticales antiguos:** Deben renderizarse siempre con `object-cover object-top` para respetar el rostro y no cortar cabezas.
- **Casas solares, lápidas, barcos y documentos históricos:** Deben poder abrirse en un **visor lightbox a pantalla completa** con pie de foto detallado, año y contexto histórico.

## 3. Fidelidad de datos y fuentes
- Los nombres, fechas, oficios, lugares, barcos y notas históricas provienen exclusivamente de `recursos-origen/GENEALOGIA 2025.pdf` (elaborado por Rafael Zavaro Böcker entre 1998 y 2025) y de `recursos-origen/art Zabbar de Sefarad. Historia de un apellido (1).doc`.
- Todos los datos estructurados se centralizan en `src/data/genealogia.ts` (y `src/data/zabbarArticulo.ts` para el texto íntegro del artículo) para facilitar futuras ediciones y ampliaciones familiares.

## 4. Accesibilidad y estética editorial
- Fondo marfil cálido (`#F7F4EE`), texto carbón (`#1F2421`), acento principal verde azulado profundo (`#0F5F63`) y detalles sepia/piedra (`#8C7355`).
- Tipografía serif clásica para títulos y citas (`Playfair Display` / `Cormorant Garamond`) y sans-serif muy legible para cuerpo (`Source Sans 3`).
- Contraste alto, tamaños de fuente cómodos y navegación clara en móvil para familiares de todas las edades.
