# Informe — Fase 5.1: auditoría y optimización del rendimiento

## Resumen

Se verificó y creó el checkpoint autorizado para las fases 4.7.2–4.7.3. Después se midió el build estático antes y después con Lighthouse 13.7.0 sobre preview local. Se conservaron 48 informes HTML/JSON por matriz comparativa, más comprobaciones por idioma y trazas de diagnóstico. Se hicieron tres cambios pequeños respaldados por evidencia: prioridad del hero de servicio, carga diferida de tarjetas secundarias y precarga de las dos fuentes locales para evitar desplazamiento de texto.

No se desplegó, no hubo servicios externos, ni se hizo push/merge. No se creó segundo commit para la fase de rendimiento.

## Consolidación Git

- Commit creado: [`f86de5b`](../../../../) — `feat(v2): integrate optimized visual assets and finalize product design`.
- Rama: `develop/v2-professional-edition`.
- `main`: `3791d7539718d845e8b2e71bec478f4718352030`.
- Tag académico: `v1.0.0-academic` apunta al commit original `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- Los masters originales se preservaron en `image-sources/originals/`; no se incluyeron en `dist`. Los artefactos históricos `docs/academic-v1/` no se modificaron.
- Los originales excluidos de publicación siguen pendientes de estrategia de backup/versionado independiente, como establece el informe de imágenes.

## Stack y metodología

Windows NT 10.0.26300.0, Node 24.12.0, npm 11.6.2, Astro 7.4.14, Chrome 158.0.8127.108, Lighthouse 13.7.0. Se evaluó el build estático en `astro preview` local, sin compresión, en secuencia. Ocho rutas españolas × móvil/escritorio × tres repeticiones antes y después; se comparan medianas. Además, Inicio y ficha de servicio en GL/EN, tres repeticiones móviles. Fecha: 7 de diciembre de 2026.

La emulación Lighthouse móvil fue 412×823 DPR1,75, CPU 4× y red simulada; escritorio 1350×940 DPR1. Los reports JSON guardan todos los settings y agentes. Vea [metodología](PERFORMANCE_METHODOLOGY.md) y [baseline detallado](PERFORMANCE_BASELINE.md).

## Métricas principales

- Performance mediana final: 99–100; baseline 99–100.
- Accessibility: 96–100. Best Practices: 100. SEO: 66 en todas las páginas por `noindex, nofollow` intencional.
- LCP móvil mediano máximo: 2.031 ms (ficha de servicio); todas las rutas muestreadas ≤2,5 s.
- TBT: 0 ms mediano. CLS: 0 mediano en las 16 combinaciones finales tras la precarga local de fuentes.
- Inicio móvil: 659.220→462.142 bytes reportados, −197.078 bytes (−29,9 %) y 13→11 solicitudes.
- GL/EN no mostró caída material de puntuación frente a español en las rutas revisadas; las fichas de servicio móviles siguen en 99 y las portadas en 100.

Los números por ruta/perfil y sus limitaciones están en [PERFORMANCE_BASELINE.md](PERFORMANCE_BASELINE.md). No existen mediciones de campo, INP ni datos CrUX.

## Recursos y build

- `dist`: 229 archivos, 13.365.428 bytes sin compresión; 52 rutas estáticas.
- Imágenes optimizadas en `dist`: 136 AVIF/WebP, 11.629.900 bytes agregados. No es el consumo de una página.
- Masters: 20 PNG, 52.415.468 bytes, preservados fuera de `dist`; el recurso numerado 04 no está presente.
- JavaScript: 3 bundles, 342.359 bytes agregados sin compresión; la ruta Presupuesto transfirió 104.165 bytes de scripts en el muestreo Lighthouse. Inicio no tuvo recursos de tipo Script en su informe de red; los scripts inline de layout no son transferencias JS independientes.
- CSS: 73.814 bytes; 10 WOFF2 de subconjuntos, 266.452 bytes en `dist`; en Inicio móvil dos fuentes latinas totalizaron 71.184 bytes transferidos.
- El preview local indica `Cache-Control: no-cache` y no comprime. Brotli/Gzip, caché immutable y CDN quedan para configuración de alojamiento, no se atribuyen a Vercel.

## Validación

- Astro Check: 110 archivos, 0 errores, avisos o hints.
- ESLint: aprobado.
- Prettier `--check`: aprobado; los informes Lighthouse crudos se excluyen para preservar sus bytes originales.
- Vitest: 40/40.
- Build: aprobado, 52 páginas.
- Playwright funcional en preview estático: 44/44.
- Lighthouse comparativo: 48/48 ejecuciones antes y 48/48 finales con reportes; sin fallos de herramienta en las matrices terminadas.
- Las pruebas y recorridos previos siguen comprobando solicitudes externas no autorizadas, privacidad, navegación y contenido sin JS. No se habilitó un flujo de envío.

Una primera ejecución de Playwright apuntó al puerto 4397 mientras el preview propio estaba en 4399 y falló con `ERR_CONNECTION_REFUSED`; se inició el preview esperado en 4397 y se repitió la suite completa, que aprobó 44/44. Se clasifica como desajuste de entorno, no como fallo funcional. Un primer Chrome headless dentro del sandbox no pudo iniciar el proceso GPU; las mediciones se completaron con Chrome estable local y flags headless autorizados. No se cerraron instancias ajenas.

## Cambios de rendimiento

Detalle de evidencia, hipótesis, cambio, resultado y efectos en [PERFORMANCE_OPTIMIZATION_REPORT.md](PERFORMANCE_OPTIMIZATION_REPORT.md). La medición final muestra una mejora clara de transferencia en Inicio móvil; no demuestra una subida global de los scores, que ya estaban saturados. La deriva observada de FCP/Speed Index entre tandas se deja explícita y no se atribuye a un cambio concreto.

## Capturas e informes

No se generaron capturas visuales nuevas porque esta fase evalúa rendimiento y no requería sustituir evidencia visual histórica. Los HTML/JSON Lighthouse se encuentran en `reports/performance/before/` y `reports/performance/after/final/`; comprobaciones de idioma en `after/locales/`; diagnósticos/trazas exploratorias en `after/`. El conjunto de informes y trazas ocupa aproximadamente 255.506.749 bytes.

## Estado Git y limitaciones

El HEAD continúa en `f86de5b`; no se creó otro commit ni se preparó staging. Hay modificaciones locales de rendimiento/documentación sin commit. `debug.log` y el archivo anómalo de raíz siguen excluidos y sin tocar. `main`, tag y baseline académico conservan sus refs.

Los resultados son de laboratorio local; no prueban tiempo de campo, compresión, caché o comportamiento del hosting futuro. Los score de accesibilidad 96/98 en algunas páginas requieren seguir la auditoría formal y revisión manual; no se declara conformidad WCAG. Derechos de imagen, traducciones humanas, dominio y revisión legal siguen pendientes.

## Siguiente fase propuesta

Fase 5.2: auditoría formal de accesibilidad y experiencia asistiva, comenzando por los puntos Lighthouse 96/98, teclado/lector de pantalla, contraste y controles interactivos. Después, una ronda dirigida de optimización de selección responsive/bytes de imágenes y verificación de CI. Mantener el benchmark fijado para comparar cada ajuste. La comparativa V1/V2 sigue reservada a Fase 5.4.
