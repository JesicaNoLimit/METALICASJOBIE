# Estrategia de calidad y medición

## Comparación V1/V2 — Fase 5.4

Se midió Inicio en Lighthouse 13.7.0 sobre previews estáticos locales con tres repeticiones por versión y perfil, y se informan medianas/rangos. V2 obtuvo LCP mediano de 365 ms escritorio y 1.656 ms móvil; transferencia observada 431.058 B y 545.369 B. V1: 2.005 ms y 11.779 ms de LCP; 2.224.187 B en ambos perfiles. Estas cifras son laboratorio local, no campo ni hosting de producción. SEO difiere por el `noindex, nofollow` intencional de V2. Detalle y JSON: [PHASE_5_4_REPORT.md](PHASE_5_4_REPORT.md), `reports/comparison-5-4/`.

## Evidencia de Fase 4.7.2

El build comprobó las variantes en 52 páginas estáticas; un test E2E añadido recorre rutas representativas y valida que las imágenes locales se decodifican con dimensiones y alt y que los `<picture>` ofrecen fuentes responsive. La suite funcional de Playwright registró 44/44 aprobadas sobre preview estático; se excluyeron los tests de captura que escriben sobre carpetas históricas. El inventario del build mide 13,349,077 bytes en total, con 136 derivados de imagen que suman 11,629,900 bytes; no es una medición de descarga por visita. No se ejecutó Lighthouse. Los originales PNG no forman parte del `dist`.

## Revisión integrada Fase 4.7.1

Se amplió Playwright con recorridos A/B/C de Inicio→Servicio→presupuesto, Portfolio→filtro→ficha→galería→presupuesto contextual y Contacto→FAQ→presupuesto. Se añadieron controles de reflow en ocho rutas a 320, 390, 768, 1024, 1440 y 1920 px, y navegación/idioma móvil sin JavaScript. El inventario completo y estados se encuentran en [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md).

Resultado real de la validación final: typecheck 105 archivos, 0 errores/advertencias/hints; lint y Prettier pasan; 39 pruebas unitarias pasan; build genera 52 páginas; suite funcional integrada y capturas se detallan en [PHASE_4_7_1_REPORT.md](PHASE_4_7_1_REPORT.md). Solo Chromium local, no es una auditoría formal WCAG, lector de pantalla ni Lighthouse. El tamaño de artefactos no equivale a transferencia de una página.

## Cobertura de Fase 4.4

La fase añade validación de clasificación de proyecto, derechos/evidencia, publicación de borradores, relaciones de servicio/categoría y slugs equivalentes; además de filtros por ID, limpieza de parámetros inválidos, generación de rutas por locale y query contextual servicio/proyecto. Playwright debe cubrir el catálogo, las 18 fichas, estado de filtros, enlaces a homepage/servicios, galería nativa (teclado/Escape/restauración de foco), ausencia de peticiones externas, errores de consola y reflow en los viewports de referencia. Se guardarán capturas de catálogo, filtro, detalle y galería en claro/oscuro a 1920×1080, 768×1024 y 390×844.

La colección implementada tiene al menos un proyecto por cada categoría, por lo que la UI de cero resultados se conserva y el fallback de catálogo vacío se mantiene, pero no se simula un dataset vacío en producción. Los SVG son locales y no generan requests externas. Estos checks no prueban calidad de ingeniería estructural ni constituyen conformidad WCAG completa. Lighthouse solo se reportará si una versión de herramienta realmente se ejecuta.

## Cobertura añadida en Fase 4.3

La suite incorpora comprobaciones para los tres idiomas en Nosotros/Servicios, doce fichas con breadcrumbs, metadatos, listas, CTAs con contexto validado y equivalencias lingüísticas, además de enlaces locales, peticiones externas y errores de consola. La revisión de responsive contempla 390×844, 768×1024, 1920×1080 y ampliación de texto al 200 %. Las capturas son de preview estático local, no son mediciones de producción.

Una instancia Astro dev previa permanecía abierta y mostraba overlays de compilación antiguos. Se conservó sin cerrarla y la verificación se aisló mediante preview estático en otro puerto. Consulte el informe de fase para el comando y resultados. Los objetivos Lighthouse y WCAG continúan siendo objetivos: no se declara puntuación ni conformidad completa sin medición y revisión manual.

## Evidencia de Fase 4.2

La suite E2E comprueba presencia de las cinco secciones posteriores al hero y cuatro categorías en ES/GL/EN, estado vacío de portfolio, menú móvil, selector de idioma equivalente, botones de tema/persistencia/fallback, rutas, enlaces internos, solicitudes externas, overflow a viewports 390×844, 768×1024, 1920×1080 y texto ampliado al 200 %, metadatos, reduced motion y generación de las seis capturas. En esta ejecución: 14/14 E2E, 20/20 unitarias, Astro Check 0 diagnósticos, lint y build estático correctos.

La evidencia no supone conformidad WCAG completa. Lighthouse, lector de pantalla y revisión integral manual de contraste no se ejecutaron; revisar antes de publicación junto con traducciones y contenido final.

## 1. Pirámide de comprobaciones

### Estáticas y build

- `astro check` sobre páginas/props/content schemas.
- `tsc --noEmit` si el proyecto necesita comprobación explícita adicional.
- ESLint en TS/JS; `astro check` analiza `.astro`. El plugin comunitario de Astro se omite mientras su madurez siga marcada experimental.
- Prettier `--check` sin reescritura automática de contenido editorial en CI.
- Test de integridad de enlaces/rutas y de claves de traducción.
- Build estático; no incluir llamadas de red o credenciales para construir.

### Vitest

- Schemas Zod por cada paso y validación de casos límite.
- Mapeo `projectId`/locale/slug; filtros, conteos y orden estable.
- Enlace de locale a página equivalente y ausencia de equivalencias incompletas.
- Funciones puras de metadata/canonical/hreflang.
- `QuoteTransport` simulado: éxito, error, latencia y deduplicación del cliente.
- Tema: preferencia sistema/manual y estado inicial de helper puro donde aplique.

### Playwright

- Navegación de páginas y todos los links/rutas locales.
- 360×800, 390×844, 768×1024, 1280×800 y 1920×1080; móvil táctil/teclado; sin overflow horizontal; test de zoom/reflow manual.
- Selector de tema con `prefers-color-scheme`, valor manual, persistencia, reload y `prefers-reduced-motion`.
- Cambio de idioma en portada, servicios y detalle; conserva entidad equivalente y el `lang` cambia.
- Filtros portfolio, cero resultados, nombres accesibles; galería abrir/cerrar, Escape, foco, anterior/siguiente.
- Wizard: paso siguiente/anterior, errores localizados, resumen editar cada paso, loading/error/simulated success y doble submit.
- Verificar que `DemoQuoteTransport` no emite requests y que no existe PII en URL, local/session storage o logs observables.
- Pruebas de screenshot con imágenes/font/assets controlados, sin servicios externos.

### Accesibilidad manual y automática

- Lighthouse/Axe en rutas principales, 3 locales, 2 temas, 3 breakpoints.
- Teclado completo: skip link, orden de foco, foco visible, menú, idioma/tema, filtros, diálogo, wizard, error, success y 404.
- Lector de pantalla en desktop y móvil (NVDA/VoiceOver u opción disponible): nombres, grupos, estado actual, avisos y foco.
- WCAG 2.2 AA: contraste, reflow, foco no oculto/obstruido, target size, labels, error identification, headings y reduced motion.
- Axe/Lighthouse no sustituyen prueba humana; anotar exclusiones y revisar manualmente regiones de diálogo y live updates.

### SEO y publicación

- Comprobar título/description únicos/localizados, idioma correcto, canonical, hreflang recíprocos, Open Graph, sitemap y robots.
- Link-checker debe distinguir links de rutas intencionadamente no publicadas y evitar abrir enlaces externos empresariales.
- Build produce rutas locales equivalentes y 404 propia.
- Probar preview de artefacto estático local antes de cualquier Vercel preview autorizado.

## 2. Criterios cuantitativos de producto

| Medida                    | Objetivo | Condición                                                                                          |
| ------------------------- | -------: | -------------------------------------------------------------------------------------------------- |
| Lighthouse Performance    |      ≥95 | 3 ejecuciones de laboratorio; usar mediana por ruta clave, perfil móvil y escritorio declarados.   |
| Lighthouse Accessibility  |      100 | Score automatizado; además WCAG manual. No es garantía de conformidad.                             |
| Lighthouse SEO            |      100 | Cada página indexable.                                                                             |
| Lighthouse Best Practices |      100 | Cada página clave.                                                                                 |
| LCP                       |   ≤2,5 s | Mediana de laboratorio con perfil declarado; también clasificar CrUX por separado cuando exista.   |
| CLS                       |     ≤0,1 | Mismo perfil/artefacto; revisar layout shifts visualmente.                                         |
| Bytes imágenes            |     −85% | Bytes de salida descargables para un inventario de activos equivalente frente al tamaño fuente V1. |

No declarar cumplimiento logrado hasta generar y archivar evidencia durante la implementación.

## 3. Reconciliación de inventario de imágenes V1

La Fase 0 anotó aproximadamente **18,3 MB**. Fase 1 enumeró 13 archivos de imagen y sumó **27.202.286 bytes**, equivalente a **27,20 MB decimales** o **25,94 MiB**. Los valores no son conversiones de unidad: la discrepancia es **8.902.286 bytes** (la medición de Fase 1 es ~48,6% mayor que la aproximación de Fase 0). Al coincidir nombres/conteo de inventario y existir tamaños por archivo en [baseline académico](../academic-v1/ARCHITECTURE.md), se toma el recuento byte a byte de Fase 1 como referencia reproducible; 18,3 MB se considera una estimación aritmética anterior incorrecta, no otra versión de los assets. No hay evidencia para atribuir un motivo más específico.

Objetivo −85% respecto a 27.202.286 bytes significa ≤**4.080.343 bytes (~4,08 MB / 3,89 MiB)** para los equivalentes optimizados. Medir fuentes descargables en build/manifest, sin mezclar thumbnails repetidos, assets no usados ni assets externos. Igualar inventario semántico y comparar calidad/crops, no solo total bruto.

## 4. Metodología reproducible y comparación V1/V2

### Separar las muestras

- **Laboratorio:** Lighthouse CI y performance trace sintético, con configuración congelada. Repetir 3–5 veces y reportar mediana/rango; no extrapolar a visitas reales.
- **Campo:** CrUX/Core Web Vitals u otra medición de usuarios reales solo cuando haya tráfico y exista aprobación de analítica/privacidad. Informar número de páginas/datos de campo y ventana temporal; si no hay muestra, indicar “n/a”.
- Nunca combinar una traza Fast 3G/CPU ralentizada con reporte CrUX como una misma cifra.

### Perfil de medición V1 existente

Fase 1 dejó Lighthouse 13.6.0/Chrome 158 para la portada: móvil Lighthouse 412×823 DPR1.75 y desktop 1350×940 DPR1; categorías a11y/best-practices/SEO fueron 100/96/91 en ambos perfiles. Herramienta no dio Lighthouse Performance score. Una traza independiente de móvil 390×844 DPR1, Fast 3G, CPU 4× y caché desactivada obtuvo LCP 14.294 ms y CLS 0,00 en una sola ejecución. Reports/trace originales están en `docs/academic-v1/reports/`.

### Perfil V2 propuesto

- Para comparación directa de scores de Inicio, fijar Lighthouse 13.6.0 + Chrome for Testing 158 en el mismo SO cuando sea técnica y temporalmente viable; imitar device emulation Lighthouse mobile/desktop de reportes V1 y ejecutar el mismo build local sobre HTTP.
- Los únicos scores V1 existentes son Inicio; no declarar comparación por ruta para Nosotros, Servicios o Contacto.
- Para equivalencia de métricas LCP/CLS, repetir al menos móvil 390×844 DPR1, Fast 3G, CPU 4×, caché fría como la traza V1, y documentar versión de browser, SO, host, hora, URL, modo de servidor y hash/build.
- Capturas visuales comparativas usar los viewports V1 1920×1080, 768×1024, 390×844, DPR1 y las mismas rutas/contenido aprobado. Para V2 generar full page y también viewport screenshots, fijar `scrollbar-gutter`/scrollbar treatment o documentar width de canvas.
- Para score de release, actualizar a la versión vigente de Lighthouse y Chrome estable, fijarla en CI y mantenerla para toda la tanda de aceptación. No comparar scores de majors distintos sin etiquetar.
- Dejar cache/network/CPU definidos; desactivar extensiones, usar build producción/preview, visitar rutas directas, font/image assets locales, evitar third-party requests; cinco runs en CI y guardar JSON/HTML/raw trace.
- Reportar Lighthouse de todas las rutas indexables en el perfil objetivo y el máximo de bytes de imagen por página.

Lighthouse 13.6 no incluye el estado actual de herramientas; para preservar baseline, usar el JSON registrado. En el futuro, fijar versión de Lighthouse CI y navegador para poder reconstruir tanto perfil legacy como perfil actual.

## Evidencia de Fase 4.5 — Configurador

Validación ejecutada en preview estático local sobre el puerto aislado 4325: Astro Check (99 archivos, 0 errores/avisos/pistas), ESLint, Prettier `--check`, Vitest 37/37, build estático 52 páginas y Playwright Chromium 35/35 E2E (34 regresiones sin reescribir capturas previas y una prueba de captura del wizard; la suite propia del wizard fue 12/12). Las dos pruebas de regresión inicialmente desactualizadas se corrigieron para usar el puerto/contrato actual y se volvieron a ejecutar satisfactoriamente.

Playwright comprobó los tres idiomas, cinco pasos, validación, revisión editable, campos condicionales, cambio de servicio, parámetros válidos e inconsistentes, error determinista, éxito, reinicio, aviso antes de cambiar idioma, foco/teclado, tema, no persistencia, ausencia de peticiones externas, no-JS informativo y reflow con texto al 200 %. Se archivaron 13 capturas en `screenshots/phase-4-5/` en claro/oscuro, incluyendo anchos de escritorio, tablet y móvil para la vista de selección.

El archivo de isla generado tiene 121.997 bytes; React compartido, 7.909 bytes; JavaScript total bajo `dist/_astro/`, 342.223 bytes sin compresión. No hay baseline comparable registrado en Fase 4.4, por lo que no se reporta incremento. Lighthouse, lector de pantalla y declaración WCAG completa no se realizaron; las traducciones GL/EN siguen pendientes de revisión humana.

## Evidencia de Fase 4.6 — Contacto, legal y privacidad

Se añadieron 2 pruebas unitarias de estructura/equivalencia de traducciones y 5 Playwright: rutas en tres idiomas, FAQ por teclado, enlaces locales, ausencia de canales empresariales, auditoría de almacenamiento/red, capturas y reflow al 200 %. Resultado de la fase: Vitest 39/39; E2E 39 distintas aprobadas (38 pruebas funcionales/regresión y 1 captura de Fase 4.6). No se reescribieron capturas de fases anteriores. El auditor E2E verificó localStorage, sessionStorage, cookies e IndexedDB en Chromium y requests de terceros durante los recorridos seleccionados; no extrapolar este resultado a un hosting futuro.

Se detectó y corrigió un desbordamiento de texto al 200 % en la página de Contacto. Las rutas contacto/legal pasan los viewports de 390, 768 y 1920 px y la ampliación verificada. Lighthouse, lector de pantalla y asesoramiento legal profesional no se ejecutaron; no se declara conformidad WCAG ni legal.

## 5. Seguridad, privacidad y abuso

- Revisar dependencias/lockfile y alertas CI; actualizar Node/acciones según parches de seguridad.
- Revalidar en servidor un futuro request; límite de tamaño, rate limiting, honeypot con semántica accesible y política antiabuso aprobada.
- No publicar secrets, dominios/correos/teléfonos ficticios ni datos de prueba parecidos a PII.
- Verificar que build de demo no contacta Google Maps, Formspree, WhatsApp u otros servicios no aprobados.
- Selección de proveedor, base legal, retención y política de privacidad bloquean cualquier envío real.

## 6. Evidencias de aceptación

Archivar logs de CI, reportes Lighthouse por URL/perfil, screenshots, versión de navegador, resultado manual de teclado/lector, resumen de axe con findings y justificación de excepciones, inventario de assets optimizados, checker de traducciones y estado de derechos. No simular resultados y no copiar calificación académica al área de evidencias.

## Evidencia de Fase 4.1

La suite E2E cubre las 21 rutas localizadas, navegación activa, selector equivalente, menú/teclado/Escape, tema y persistencia, estado de 404, metadatos/robots/sitemap/favicon, enlaces internos, solicitudes externas y overflow en viewport de referencia. Se hicieron comprobaciones manuales de teclado y reflow a tamaño de texto 200 %. Esto no equivale a conformidad WCAG completa; quedan lector de pantalla, auditoría con contenido definitivo y Lighthouse para una fase posterior.

# Resultados de Fase 4.7.3

- Astro Check: 110 archivos, sin diagnósticos.
- ESLint y Prettier check: aprobados.
- Vitest: 40/40 en 13 archivos.
- Build estático: 52 páginas.
- Playwright funcional sobre preview estático local: 44/44 con cuatro workers.
- Prueba independiente de captura: aprobada; 14 screenshots.
- Responsive verificado por la suite en 320/390/768/1024/1440/1920 px y zoom 200 % en pruebas pertinentes.
- La ejecución de captura y la suite funcional no deben ejecutarse simultáneamente: comparten `test-results` y pueden colisionar con los artefactos. En Windows, se recomienda el preview estático aislado; CI inicia y finaliza el proceso que crea en su propio paso.
- No se ejecutó Lighthouse ni se declara conformidad WCAG. La revisión manual realizada es preliminar y no cubre tecnologías de asistencia ni cross-browser.

## Rendimiento — Fase 5.1

Se generó una matriz Lighthouse reproducible para ocho rutas ES, perfiles móvil/escritorio y tres ejecuciones, antes y después. Se midieron 12 variantes GL/EN adicionales en rutas representativas. Lighthouse 13.7.0/Chrome 158, Astro preview estático local, sin compresión. HTML/JSON originales, configuración, variabilidad y límites están en [PHASE_5_1_REPORT.md](PHASE_5_1_REPORT.md), [PERFORMANCE_BASELINE.md](PERFORMANCE_BASELINE.md) y [PERFORMANCE_METHODOLOGY.md](PERFORMANCE_METHODOLOGY.md).

Astro Check (110 archivos), ESLint, Prettier, 40 unit tests, build de 52 páginas y 44 E2E funcionales aprobaron. En la matriz final, Performance fue 99–100, Best Practices 100, SEO 66 por `noindex, nofollow`, y Accessibility 96–100. LCP móvil máximo de la muestra: 2,031 s; CLS mediano final 0; TBT mediano 0. No hay datos de campo/INP ni se declara conformidad WCAG completa.

## Accesibilidad - Fase 5.2

Referencia WCAG 2.2 AA. Se anadio `@axe-core/playwright`/axe-core 4.14.1 solo a desarrollo y una matriz Playwright para 52 paginas estaticas por cuatro estados de tema (208 escaneos), ademas de pruebas de menu movil, galeria, los cinco pasos del wizard, espaciado de texto y `forced-colors`. Se corrigieron contraste, orden de encabezados y nombres visibles/accesibles; Lighthouse de las tres rutas inicialmente inferiores a 100 dio 100 en tres repeticiones por dispositivo. Veanse `ACCESSIBILITY_AUDIT.md`, `ACCESSIBILITY_FINDINGS.md` y `WCAG_TRACEABILITY_MATRIX.md`.

La suite automatizada no equivale a conformidad. No se verifico locucion con Narrador/NVDA; el arbol Chromium es evidencia complementaria. Quedan pendientes lector real, zoom nativo al 200/400 %, revision manual completa y traduccion profesional. El protocolo esta en `ASSISTIVE_TECHNOLOGY_TEST_PLAN.md`.

## Security, cross-browser and CI - Phase 5.3

Current local validation: 40 unit tests, 46 functional Playwright cases in Chromium, Firefox and WebKit independently, and 214 axe runs over the existing 52-page/state matrix in Chromium. Final browser checks use Astro Preview over `dist`, not the development server. CI runs `npm ci`, `npm audit --audit-level=high`, Astro Check, ESLint, Prettier, Vitest, build, three-engine E2E and Chromium axe. Remote GitHub Actions, a real screen reader, native zoom and formal cross-device visual review remain pending. See `PHASE_5_3_REPORT.md` and `CI_VALIDATION_REPORT.md`.
