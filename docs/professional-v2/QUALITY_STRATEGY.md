# Estrategia de calidad y medición

## 1. Pirámide de comprobaciones

### Estáticas y build

- `astro check` sobre páginas/props/content schemas.
- `tsc --noEmit` si el proyecto necesita comprobación explícita adicional.
- ESLint en TS/JS y `.astro` si `eslint-plugin-astro` demuestra compatibilidad.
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

| Medida | Objetivo | Condición |
|---|---:|---|
| Lighthouse Performance | ≥95 | 3 ejecuciones de laboratorio; usar mediana por ruta clave, perfil móvil y escritorio declarados. |
| Lighthouse Accessibility | 100 | Score automatizado; además WCAG manual. No es garantía de conformidad. |
| Lighthouse SEO | 100 | Cada página indexable. |
| Lighthouse Best Practices | 100 | Cada página clave. |
| LCP | ≤2,5 s | Mediana de laboratorio con perfil declarado; también clasificar CrUX por separado cuando exista. |
| CLS | ≤0,1 | Mismo perfil/artefacto; revisar layout shifts visualmente. |
| Bytes imágenes | −85% | Bytes de salida descargables para un inventario de activos equivalente frente al tamaño fuente V1. |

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

## 5. Seguridad, privacidad y abuso

- Revisar dependencias/lockfile y alertas CI; actualizar Node/acciones según parches de seguridad.
- Revalidar en servidor un futuro request; límite de tamaño, rate limiting, honeypot con semántica accesible y política antiabuso aprobada.
- No publicar secrets, dominios/correos/teléfonos ficticios ni datos de prueba parecidos a PII.
- Verificar que build de demo no contacta Google Maps, Formspree, WhatsApp u otros servicios no aprobados.
- Selección de proveedor, base legal, retención y política de privacidad bloquean cualquier envío real.

## 6. Evidencias de aceptación

Archivar logs de CI, reportes Lighthouse por URL/perfil, screenshots, versión de navegador, resultado manual de teclado/lector, resumen de axe con findings y justificación de excepciones, inventario de assets optimizados, checker de traducciones y estado de derechos. No simular resultados y no copiar calificación académica al área de evidencias.
