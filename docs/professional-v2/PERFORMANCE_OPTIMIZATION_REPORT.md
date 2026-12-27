# Informe de optimización — Fase 5.1

## Intervenciones basadas en evidencia

### A. Prioridad de la imagen LCP de servicios

- **Problema:** Lighthouse baseline detectó que la imagen principal de una ficha de servicio era `loading="lazy"` y no tenía `fetchpriority`.
- **Evidencia:** `lcp-discovery-insight` de `service-detail-mobile-r1.report.json` mostraba `eagerlyLoaded=false` y `priorityHinted=false` para el hero.
- **Hipótesis/cambio:** se añadieron props de carga a `ServiceArtwork.astro`; `ServiceDetailPage.astro` marca la imagen hero `loading="eager"` y `fetchPriority="high"`. Se incluyó una aserción E2E.
- **Resultado:** en informes finales el hero aparece inmediatamente descubrible, eager y prioritario. LCP móvil mediano de ficha de servicio: 2.105→2.031 ms; Performance 99→99. El ahorro de 74 ms es indicativo, no prueba de causalidad exclusiva.
- **Efectos/decisión:** aumenta prioridad solo para el recurso principal; se conserva. No se aplicó preload indiscriminado.

### B. Imágenes que no son inicialmente visibles

- **Problema:** el componente de tarjeta de proyecto cargaba eager las dos primeras tarjetas en todos los contextos; esto incluía recomendaciones y destacados bajo el pliegue.
- **Evidencia:** la portada móvil baseline solicitó 13 recursos y transfirió mediana 659.220 B. Tras diferir tarjetas secundarias de Inicio, la matriz final mostró 11 solicitudes y 462.142 B.
- **Hipótesis/cambio:** carga lazy por defecto; la página de catálogo promociona eager solo la primera tarjeta visible y difiere el resto. ServiceArtwork mantiene lazy por defecto fuera del hero de servicio.
- **Resultado:** Inicio móvil transfirió 197.078 B menos (29,9 %) en la medición local; dos solicitudes menos. No se cargan las galerías completas desde el catálogo.
- **Efectos/decisión:** Lighthouse aún identifica oportunidades de dimensionado en imágenes de algunas rutas. Se conserva la carga diferida; no se reduce calidad visual ni se cambian variantes por una oportunidad de laboratorio que requiere validar recorte y DPR.

### C. Cambio de layout al aplicar tipografías

- **Problema:** trazas de Lighthouse de Portfolio desktop detectaron CLS 0,123 en dos ejecuciones iniciales; el movimiento afectaba texto tras la carga de las fuentes locales.
- **Evidencia:** `portfolio-diagnostic-2-0.trace.json` registra `LayoutShift` y elementos de texto impactados. Tres ejecuciones diagnósticas confirmaron valores 0,118–0,123 sin preload; la ejecución diagnóstica separada sin el salto fue 0,009.
- **Hipótesis/cambio:** iniciar antes la descarga de las mismas tipografías locales con `<link rel="preload" as="font">` para Inter Latin y Space Grotesk Latin desde `BaseLayout.astro`. No se añadieron recursos ni dependencias de terceros.
- **Resultado:** tres ejecuciones desktop de Portfolio con preload dieron CLS 0. La matriz final dio CLS mediano 0 en las 16 combinaciones ruta/perfil.
- **Efectos/decisión:** se añaden dos hints de preload de fuentes locales en cada página; los archivos ya se utilizaban antes y el cambio de transferencia mediana por ruta fue ~108–131 B (cabeceras/contabilidad de request), no el tamaño íntegro de los WOFF2. Se conserva porque corrige un salto repetible sin peticiones externas.

## Observaciones sin cambio

- `image-delivery-insight` sigue señalando candidatos de 960 px para imágenes mostradas a menor tamaño en Homepage, Portfolio y ficha de servicio. La selección por `srcset` depende de DPR y layout; no se agregaron variantes ni se alteraron `sizes` en esta fase porque el consejo de Lighthouse no confirma por sí solo el encuadre/calidad necesaria. Revisar con medición de viewport real en la siguiente optimización.
- `render-blocking-insight` señala la hoja CSS como recurso de renderizado bloqueante, comportamiento esperado para estilos críticos. No se separó CSS ni se añadió critical CSS, pues la app tiene una sola hoja compartida y los scores son altos; verificar el beneficio antes de introducir complejidad.
- La página del configurador es la que solicita el JavaScript de la isla React. La descarga observada en esa ruta fue 104.165 B en tres scripts; no hubo recursos `Script` externos en el informe móvil de Inicio. En `dist` hay tres bundles JS con 342.359 B totales sin compresión. No se reescribió el wizard.
- SEO permanece en 66 por `noindex, nofollow`, intencionado antes de publicar.
- FCP y Speed Index suben de forma uniforme entre tandas, de modo que no se atribuye una mejora/regresión de renderizado a un cambio concreto. La matriz completa muestra variación y se conserva en vez de seleccionar runs favorables.

## Conclusión

Las mejoras causales más claras son reducir recursos bajo el pliegue de Inicio y corregir el descubrimiento del hero de servicio. El preload de fuentes se conserva por la evidencia de CLS. Scores agregados no demuestran una ganancia general de Performance (se mantienen 99–100); transferencia de Inicio móvil sí mejora en el entorno de laboratorio. No se añadieron herramientas al proyecto, no se tocaron formatos maestros y no se usó compresión o caché de producción no verificada.
