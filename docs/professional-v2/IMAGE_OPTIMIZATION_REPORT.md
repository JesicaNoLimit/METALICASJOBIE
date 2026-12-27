# Informe de optimización de imágenes — Fase 4.7.2

## Herramienta y método

Se utilizó Sharp 0.35.6, ya disponible en la instalación local del proyecto como dependencia opcional transitiva de Astro. No se añadió ni instaló una dependencia nueva; `npm install --offline` para Sharp se había intentado y no era necesario. El proceso reproducible se encuentra en `scripts/optimize-images.mjs` y se ejecuta con `npm run images:optimize`.

Los masters no se editan. Se generan AVIF (quality 64, effort 6, 4:2:0) y WebP (quality 83, effort 5), con orientación aplicada, espacio de color sRGB, sin ampliación, y dimensiones calculadas según el ratio de destino. Hero: 480/768/1200/1536 px en 3:2; imágenes de contenido: 400/640/960/1200 px en 4:3. El hero es el único recurso con prioridad alta; el resto mantiene carga diferida por defecto. `<picture>`, `srcset`, `sizes`, ancho/alto y `decoding="async"` se centralizan en `ResponsivePicture.astro`.

## Resultados observados

- 20 masters disponibles: **52,415,468 bytes**.
- 16 originales únicos usados por 17 grupos: **41,223,798 bytes**.
- 136 variantes AVIF/WebP: **11,629,900 bytes**.
- Diferencia agregado de almacenamiento derivados frente a masters únicos usados: **29,593,898 bytes (71.79 %)**.
- Build estático `dist`: **13,349,095 bytes** en la medición final; incluye HTML, CSS, JavaScript, fuentes y assets, no es tamaño de descarga de una ruta.
- Recursos optimizados dentro de `dist`: **11,629,900 bytes / 136 archivos**.
- Masters PNG dentro de `dist`: **0**.

El porcentaje compara el conjunto completo de derivados (dos codecs y múltiples anchuras) con una copia de cada master usado. No representa la reducción de una carga individual. Un navegador compatible solicita una alternativa de formato y un candidato de anchura; los bytes transferidos dependen de viewport, DPR, caché y navegador. No se ejecutó Lighthouse ni se informa una medida de transferencia de usuario.

## Verificación visual

La inspección de capturas a escritorio, tablet y móvil confirmó carga de imágenes, encuadres utilizables, jerarquía clara y ausencia de artefactos de decodificación evidentes. Los recortes 4:3 reducen laterales moderadamente frente a los masters 3:2. Se limita la repetición de escenas cálidas usando solo una selección de recursos de atardecer. Los assets conceptuales conservan etiquetas y copy transparente.

## Reproducibilidad y límites

Ejecutar `npm run images:optimize`, después `node scripts/image-inventory.mjs` y `npm run build`. El inventario informa SHA-256, dimensiones, tamaños y el agregado de derivados. El conjunto real solo contiene 20 masters; `04.png` queda pendiente. Los settings son una configuración de compresión, no una garantía perceptual universal; cualquier cambio posterior requiere nueva inspección y medición.

## Verificación de entrega — Fase 5.1

Se volvió a ejecutar el inventario: checksums/dimensiones y tamaños coinciden con el inventario documentado; 20 masters suman 52.415.468 bytes, 16 masters usados suman 41.223.798 bytes y 136 variantes suman 11.629.900 bytes. `dist` contiene los 136 derivados y ningún master PNG.

Lighthouse confirma que el hero de ficha de servicio se descubre eager con prioridad alta. El diferimiento de tarjetas bajo el pliegue redujo la transferencia observada en Inicio móvil 29,9 %. Persisten sugerencias de servir una variante menor en algunas tarjetas; no se alteraron los candidatos porque requieren verificación con DPR, `sizes`, recorte y calidad. Consulte `PERFORMANCE_OPTIMIZATION_REPORT.md`.
