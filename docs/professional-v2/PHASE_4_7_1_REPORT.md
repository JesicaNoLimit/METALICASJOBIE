# Informe de Fase 4.7.1 — integración funcional y revisión global

## 1. Resumen ejecutivo

Se revisó la aplicación V2 como producto integrado. Los recorridos generales, de portfolio y de contacto llegan al resultado simulado; las rutas, idioma, temas, filtrado, galería, privacidad y páginas estáticas tienen pruebas asociadas. Se corrigió una limitación encontrada al desactivar JavaScript: en móvil el menú quedaba oculto y no existía una navegación de idioma operable. Ahora la navegación principal y las alternativas de idioma son HTML; se informa que el tema sigue la preferencia del sistema.

La aplicación continúa siendo una demo ficticia, noindex, sin backend y sin envío real. No se produjeron imágenes, no se inició Fase 4.7.2 ni Fase 5, y no se realizaron commits o despliegues. El estado de cada requisito, con evidencias y límites, está en [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md).

## 2. Preflight y preservación

- Rama: `develop/v2-professional-edition`.
- HEAD al inicio: `5dfa6fa57d2b64258a9e1301c309225d2db7c153`.
- `main`: `3791d7539718d845e8b2e71bec478f4718352030`.
- `v1.0.0-academic^{commit}`: `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- `git status --short -- docs/academic-v1`: vacío; el tag resuelve al commit esperado. No se alteró `main` ni el árbol académico.
- El árbol ya estaba sucio con el código/documentación acumulados desde Fases 3–4.6; todo se preservó. No se hizo staging, commit, merge, push o deploy.
- El archivo anómalo de raíz se identificó (2.108 bytes), se mantuvo intacto y se excluye del plan de staging.
- `debug.log` (12.672 bytes) contiene errores GPU/SharedImageManager de Chromium; no presentó marcadores comunes de credenciales. Se conservó y se excluye de Git hasta que se apruebe su tratamiento.
- No se encontró un `.env` real; existe `.env.example` de 95 bytes. La búsqueda de marcadores de secreto en fuente, configuración y ejemplo no dio hallazgos confirmados. La inspección de la WMI para obtener commandlines de procesos Node fue denegada; no se detuvieron procesos ajenos.

## 3. Funcionalidad y coherencia integradas

- Se comprobaron los tres recorridos completos: Inicio → Nosotros → Servicios → ficha → presupuesto → simulación; Portfolio → filtro → ficha conceptual → galería → presupuesto contextual → simulación; Contacto → FAQ por teclado → configurador → simulación.
- El recorrido del portfolio conserva `serviceId` y `projectId` válidos, relación entre proyecto y servicio, y no incorpora información personal en URL.
- Las pruebas de equivalencia de idioma cubren páginas, fichas de servicio y de proyecto; filtros de categoría sobreviven al cambio de locale. Cuando no hay equivalente, el selector aplica la estrategia existente de volver al inicio localizado.
- Las suites comprobaron modos claro/oscuro/sistema, persistencia solo de `jobie-theme-preference`, almacenamiento bloqueado, parámetros manipulados, filtros desconocidos, 404, FAQ, controles de teclado, errores/éxito del adaptador simulado, prevención de pérdida silenciosa al cambiar idioma con borrador y ausencia de peticiones externas observadas.
- Sin JavaScript se comprobó el contenido estático del portfolio, el aviso del configurador y ahora la navegación/idioma móvil. El catálogo queda visible sin filtros interactivos.
- Se corrigió una inconsistencia documental de rutas de presupuesto en `SITEMAP.md` (`service/project` antiguo pasó a `serviceId/projectId`).
- Las implementaciones heredadas `FoundationPage.astro`, `PlaceholderPage.astro` y fixtures `foundation-demo` permanecen en el árbol, pero no se encontraron conectadas a una ruta publicada. El build confirmó que no aparece una ruta de demostración técnica. Se registran como deuda de limpieza futura, no se eliminaron.
- No se detectaron Lorem ipsum, solicitudes de red ajenas, canales empresariales falsos ni claves de traducción visibles durante los recorridos. Los textos heredados de componentes/diccionarios sin ruta activa no se trataron como contenido publicado.

## 4. Rutas generadas

El build produjo **52 páginas estáticas**: 17 rutas de producto por idioma (51) y una `/404.html` española. El endpoint `/sitemap.xml` se produce como archivo XML separado, no se cuenta como página HTML. La agrupación de cada locale es:

- Inicio, Nosotros, índice de Servicios y cuatro fichas de servicio.
- Índice de Portfolio y seis fichas de proyecto.
- Presupuesto, Contacto e Información Legal.
- 404 común en español; no se presume que el hosting localizará automáticamente la página de error.

Las rutas ES/GL/EN concretas y slugs están enumerados en [SITEMAP.md](SITEMAP.md). Los 12 detalles de servicios y 18 de proyectos se probaron con sus campos localizados y metadata.

## 5. Diseño, responsive y accesibilidad

- Se inspeccionaron capturas full-page de Inicio, Servicios, ficha de proyecto y configurador. La composición sigue editorial amplia, el contenido conceptual se identifica, el hero y portadas vectoriales cargan localmente y el layout conserva contraste visual en los temas capturados. No se detectó overflow en la muestra visual.
- Ocho rutas representativas (Inicio, Servicios GL, detalle de Servicio EN, Portfolio, detalle de Proyecto GL, Presupuesto, Contacto EN y Legal GL) pasaron comprobación de overflow horizontal a 320, 390, 768, 1024, 1440 y 1920 px. Suites preexistentes verifican ampliación de texto al 200 %, teclado, Escape, foco de galería, menú móvil, FAQ nativa y `prefers-reduced-motion`.
- Esto no es auditoría WCAG completa. No se probaron lectores de pantalla, Safari/Firefox ni todas las combinaciones de locale/viewport/componente.

## 6. Validaciones finales

Ejecución local final:

| Comprobación                   | Resultado                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| Typecheck Astro/TypeScript     | 105 archivos, 0 errores, 0 advertencias, 0 hints                                     |
| ESLint                         | Aprobado                                                                             |
| Prettier `--check`             | Aprobado                                                                             |
| Vitest                         | 39 pruebas aprobadas en 13 archivos                                                  |
| Build estático                 | Aprobado; 52 páginas                                                                 |
| Playwright funcional           | 43 pruebas aprobadas (Chromium; recorridos, rutas, privacidad, JS/no-JS, responsive) |
| Playwright evidencia integrada | 1 prueba aprobada; genera las nueve capturas listadas abajo                          |

El código declara en total 49 casos Playwright: 43 funcionales y seis pruebas dedicadas a capturas. No se ejecutaron las cinco pruebas antiguas de capturas de Fases 4.1–4.6 porque escriben en sus carpetas históricas; no se han contado como parte de las 43 pruebas funcionales. No hubo duplicación de casos en el total ejecutado (43 + 1 visual). Las advertencias `NO_COLOR`/`FORCE_COLOR` observadas pertenecen al entorno Node/Playwright y no fueron errores de página.

No se ejecutó Lighthouse ni se midieron LCP, CLS o transferencia comprimida. No se atribuyen puntuaciones ni resultados de usuario real.

## 7. Capturas de integración

Se generaron nueve capturas full-page, tres resoluciones representativas y ambos temas, distribuyendo ES/GL/EN:

1. `home-desktop-es-light.png` — 1920×1080.
2. `about-desktop-es-dark.png` — 1920×1080.
3. `services-desktop-gl-light.png` — 1920×1080.
4. `service-detail-desktop-en-dark.png` — 1920×1080.
5. `portfolio-tablet-es-light.png` — 768×1024.
6. `project-detail-tablet-gl-dark.png` — 768×1024.
7. `quote-mobile-es-dark.png` — 390×844.
8. `contact-mobile-en-light.png` — 390×844.
9. `legal-desktop-en-dark.png` — 1440×900.

Ubicación: [`screenshots/phase-4-7-1/`](screenshots/phase-4-7-1/). Las nueve capturas ocupan **3.348.518 bytes** en total; no forman parte del build de la aplicación.

## 8. Recursos, build y privacidad

- Producción pendiente consolidada: 20 masters únicos (hero, Nosotros, seis portadas y doce complementarias); cuatro visuales de categoría se reutilizan desde portadas, no se duplican. [IMAGE_PRODUCTION_MANIFEST.md](IMAGE_PRODUCTION_MANIFEST.md) especifica prompts, alts ES/GL/EN, proporciones, zonas seguras, tamaños y derechos.
- El build conserva placeholders SVG conceptuales locales; no se descargó ni generó fotografía.
- El build actual contiene 93 archivos y suma **1.520.491 bytes**. Es el tamaño total de artefactos, no bytes descargados por una visita.

| Recurso en `dist/`            | Archivos |   Bytes |
| ----------------------------- | -------: | ------: |
| HTML, incluye las 52 páginas  |       52 | 818.492 |
| JavaScript, tres bundles      |        3 | 342.223 |
| CSS                           |        1 |  72.638 |
| Fuentes WOFF2                 |       10 | 266.452 |
| SVG                           |       22 |  11.270 |
| Otros (`.txt`, `.xml`, `.md`) |        5 |   9.416 |

Bundles JS: `client.9NqZJ6MY.js` 212.317 B; `QuoteWizard.CPd-N4W0.js` 121.997 B; `react.DWvVetPl.js` 7.909 B. El directorio `public/` suma 26 archivos/20.579 B. Estos tamaños son bytes de archivo sin compresión. No se midió qué subconjunto descarga cada ruta, transferencia gzip/Brotli, caché ni tamaño transferido de fuentes por página; no deben interpretarse como presupuesto real por página.

- La privacidad local permanece sin cambios funcionales: la única persistencia de app es el tema. El adaptador simulado no transmite solicitudes ni incluye PII en consola, red o almacenamiento en los flujos probados. Los tratamientos del futuro hosting siguen desconocidos.

## 9. Publicación y riesgos

No está listo para publicación. Permanecen pendientes dominio, proveedor y sus condiciones, revisión humana GL/EN, revisión legal, responsable aplicable, derechos de recursos y autoría compartida, evidencia académica auténtica, SEO indexable, auditoría de accesibilidad y rendimiento, y CI remota/branch protection. [RELEASE_READINESS.md](RELEASE_READINESS.md) detalla el gate.

`debug.log` y el archivo anómalo siguen sin clasificar para versionado y no deben añadirse inadvertidamente. El plan de consolidación propuesto está en [GIT_CONSOLIDATION_PLAN.md](GIT_CONSOLIDATION_PLAN.md); requiere aprobación antes de staging o commits.

## 10. Criterios de entrada a Fase 4.7.2

La persona responsable debe aprobar el manifiesto/dirección común de imágenes, derechos y procedencia esperados; confirmar qué masters generará y bajo qué herramienta/licencia; y autorizar explícitamente el alcance de generación e integración. Esta fase 4.7.1 no genera imágenes. Tras recursos visuales, se puede plantear Fase 4.7.3 de pulido y cierre; Fase 5 requiere autorización aparte.
