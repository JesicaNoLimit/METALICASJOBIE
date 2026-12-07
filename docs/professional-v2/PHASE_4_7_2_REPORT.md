# Informe de Fase 4.7.2 — Recursos visuales

## Resultado

Se preservaron los masters disponibles, se inspeccionaron visualmente, se clasificaron por su contenido y se integraron 16 originales únicos en 17 grupos de imágenes optimizadas. La aplicación sirve 136 variantes AVIF/WebP con `srcset`, `sizes`, dimensiones intrínsecas, carga diferida y prioridad alta limitada al hero. Las páginas académicas y sus evidencias no se tocaron. La procedencia se documenta como imágenes conceptuales generadas por ChatGPT Image Generation.

**Falta `04.png`.** La colección entregada en el repositorio contiene 20 PNG (01–03 y 05–21), no 21. La desarrolladora indicó que añadirá o identificará esa imagen; no se ha inferido su contenido ni se ha producido un reemplazo. El inventario se completó para los veinte archivos disponibles y esta entrega queda condicionada a la revisión futura de la imagen ausente si aún debe formar parte de la colección.

## Cambios realizados

- Se trasladaron sin modificación los veinte masters desde `public/images/` a `image-sources/originals/`, fuera del directorio de publicación para evitar que PNG pesados aparezcan en el build.
- Se añadió el optimizador local reproducible `scripts/optimize-images.mjs`, que usa Sharp ya disponible en el entorno de dependencias, sin sumar una dependencia directa.
- Se centralizó el catálogo/selección responsive en `src/lib/image-assets.ts` y el marcado `<picture>` en `src/components/ResponsivePicture.astro`.
- Se integraron recursos en el hero y sección editorial de Inicio, cuatro categorías de servicios y los seis conceptos de portfolio, incluyendo sus galería(s) disponibles. Servicios reutiliza derivados existentes, no duplica masters.
- Se añadieron campos localizados `alt`, dimensiones y procedencia a los recursos de Content Collections. Los derechos se mantienen como pendientes y se exige referencia de procedencia; los conceptos publicados continúan etiquetados como demostración.
- Se ajustó el concepto «Precisión» para describir la imagen 21 como brasero ornamental y no sugerir condiciones funcionales o de seguridad verificadas.
- Se añadió prueba E2E de carga de imágenes locales, dimensiones, textos alternativos y variantes responsivas.
- Se generaron capturas nuevas en `screenshots/phase-4-7-2/` sin sobrescribir las evidencias previas.

## Correspondencias e imágenes sin uso

La tabla completa, checksums, tamaños y clasificación están en [IMAGE_ASSET_INVENTORY.md](IMAGE_ASSET_INVENTORY.md). Integradas: 01, 02, 03, 05–10, 12–14, 16–18 y 21. No usadas, intactas: 11 (redundante con imágenes de loft), 15 (muy similar a 14), 19 (estilo ornamental distinto), 20 (repetición de pérgola/escena residencial). Pendiente: 04 (ausente).

La imagen 18 se usa como referencia de cerramiento/portón para el servicio conceptual de puertas y ventanas. La 21 alimenta el concepto existente Precisión; no se añadió un proyecto nuevo. Algunas escenas contienen iluminación cálida de atardecer; su uso se restringió para mantener la coherencia general carbón/acero/cobre.

## Métricas comprobadas

| Medición                                                   |             Resultado |
| ---------------------------------------------------------- | --------------------: |
| Masters disponibles                                        | 20 / 52,415,468 bytes |
| Masters únicos utilizados                                  | 16 / 41,223,798 bytes |
| Grupos de derivados                                        |                    17 |
| Variantes generadas                                        |     136 (AVIF y WebP) |
| Bytes de variantes                                         |            11,629,900 |
| Reducción agregada de almacenamiento vs masters utilizados |               71.79 % |
| Tamaño total observado de `dist`                           |      13,349,095 bytes |
| Masters PNG incluidos en `dist`                            |                     0 |

La reducción agregada compara todos los tamaños y ambos formatos; no es una medida de descarga por visita. Los detalles reproducibles están en [IMAGE_OPTIMIZATION_REPORT.md](IMAGE_OPTIMIZATION_REPORT.md).

## Integración e inspección visual

Se inspeccionaron homepage ES escritorio claro y móvil oscuro, Nosotros en escritorio/tablet, Servicios en gallego oscuro, ficha de servicio en tablet, portfolio escritorio/móvil, ficha de proyecto EN oscuro y galería abierta en tablet claro. El script de captura verificó que las imágenes se decodifican, que el ancho de documento coincide con el viewport y que no hubo errores de página. Se observó una presentación coherente y no se detectaron recursos rotos. No se ejecutó Lighthouse.

## Validación

Resultados reales a la fecha:

- Astro Check: **107 archivos, 0 errores, 0 advertencias, 0 hints**.
- Vitest: **40 pruebas aprobadas**.
- Build: **52 páginas estáticas generadas**.
- Playwright: **44 pruebas funcionales E2E aprobadas**, en servidor preview aislado; los tests de captura que escriben en carpetas de fases anteriores se excluyeron para proteger esas evidencias.
- Lint y formato: **correctos**. Se retiraron los scripts temporales de captura.

La prueba visual Playwright creó diez capturas, separada de la suite funcional. La legibilidad de la etiqueta superpuesta de Nosotros se mejoró con un fondo de tema y se regeneraron sus capturas de escritorio y tablet.

## Capturas generadas

Todas están bajo `screenshots/phase-4-7-2/`:

- `home-desktop-es-light.png` — 1920 px, claro.
- `home-mobile-es-dark.png` — 390 px, oscuro.
- `about-desktop-es-light.png` — 1440 px, claro (regenerada tras ajuste de contraste).
- `about-tablet-es-dark.png` — 768 px, oscuro (regenerada tras ajuste de contraste).
- `services-desktop-gl-dark.png` — 1920 px, oscuro.
- `service-detail-tablet-es-light.png` — 768 px, claro.
- `portfolio-desktop-es-light.png` — 1440 px, claro.
- `portfolio-mobile-es-dark.png` — 390 px, oscuro.
- `project-detail-desktop-en-dark.png` — 1920 px, oscuro.
- `gallery-open-tablet-es-light.png` — 768 px, claro, diálogo de galería abierto.

## Riesgos y pendientes

- Recibir y revisar 04.png si la colección debe contenerla.
- Derechos y términos de uso aplicables a los resultados generados por IA pendientes de revisión; no se declara titularidad exclusiva.
- Traducciones y textos alternativos gallego/inglés requieren revisión humana.
- Revisión legal del tratamiento y mención de contenido generado con IA pendiente antes de publicar.
- La prueba de captura previa no constituye una auditoría de lector de pantalla, WCAG, Lighthouse o red real bajo condiciones de usuario.

El HEAD permanece en el commit de checkpoint autorizado; esta fase no crea un commit. No se desplegó, no hubo envíos externos, y el único preview creado por esta fase se detuvo.
