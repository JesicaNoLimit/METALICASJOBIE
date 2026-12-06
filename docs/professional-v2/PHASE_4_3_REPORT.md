# Informe de Fase 4.3 — Nosotros y Servicios

## Resultado

Se sustituyeron las páginas provisionales de Nosotros y Servicios por páginas editoriales de demostración en español, gallego e inglés. Se añadieron cuatro fichas dinámicas por idioma (12 rutas estáticas), generadas únicamente desde entradas publicadas y validadas de Astro Content Collections. Los avisos identifican el proyecto como ficticio; no se atribuyen instalaciones, maquinaria, personal, certificaciones, garantías, clientes, obras ni actividad real.

## Preflight y preservación

- Rama de trabajo: `develop/v2-professional-edition`.
- Commit base de esta fase: `5dfa6fa57d2b64258a9e1301c309225d2db7c153`.
- `main` verificada en `3791d7539718d845e8b2e71bec478f4718352030`.
- `v1.0.0-academic` verificado sobre `86772b8954ce8c876c580d3f417e8837410b2aa`.
- La documentación y capturas de `docs/academic-v1/` no se modificaron.
- Se detectaron y conservaron los cambios pendientes legítimos de las fases anteriores. El archivo raíz anómalo `tablish v2 architecture and technical foundations` permaneció intacto.
- Ya existía una instancia Astro dev en el puerto 4321 (proceso reportado por Astro como PID 28484) y presentaba overlays con estado previo de compilación. No se cerró. La validación E2E final se ejecutó contra preview estático local en `localhost:4322` usando una configuración temporal de Playwright, después del build del estado de trabajo.
- No se creó commit, merge, push ni despliegue.

## Implementación

### Nosotros

Hero editorial con ilustración SVG local, filosofía, seis valores, materiales conceptuales, proceso previsto y CTA hacia Servicios y Presupuesto. El contenido distingue la intención de diseño de una actividad empresarial real.

### Servicios

El índice utiliza colecciones como fuente principal y presenta cuatro bloques editoriales alternados. Cada ficha incluye breadcrumb, titular, descripción, tres listas estructuradas (aplicaciones, materiales y personalización), aviso demostrativo, enlaces a las otras áreas y CTA contextual. El query param `service` solo se construye si coincide con un `serviceId` publicado; la función de resolución rechaza valores desconocidos. No existe aún formulario ni envío.

### Idiomas y SEO

ES, GL y EN tienen contenido y metadatos separados; el cambio de idioma mantiene el mismo `serviceId`. Se conserva `lang` por página, hreflang equivalente donde se pueden resolver rutas, título/descripción/Open Graph localizados y política `noindex, nofollow`. Sin dominio aprobado no se emiten direcciones absolutas. Las traducciones GL/EN son provisionales y requieren revisión humana.

### Recursos visuales

Se reutilizan ilustraciones SVG originales generadas por código; no se descargaron imágenes, no se cargaron imágenes académicas y no se realizaron solicitudes a servicios de imagen. Los placeholders reservan proporciones en CSS. [IMAGE_PRODUCTION_PLAN.md](IMAGE_PRODUCTION_PLAN.md) añade el recurso opcional para el hero de Nosotros y registra la reutilización conceptual de cuatro ilustraciones de servicio.

## Rutas nuevas

| Servicio             | ES                                   | GL                                      | EN                                 |
| -------------------- | ------------------------------------ | --------------------------------------- | ---------------------------------- |
| `doors-windows`      | `/servicios/puertas-ventanas/`       | `/gl/servizos/portas-fiestras/`         | `/en/services/doors-windows/`      |
| `railings-stairs`    | `/servicios/barandillas-escaleras/`  | `/gl/servizos/varandas-escaleiras/`     | `/en/services/railings-stairs/`    |
| `metal-structures`   | `/servicios/estructuras-metalicas/`  | `/gl/servizos/estruturas-metalicas/`    | `/en/services/metal-structures/`   |
| `repair-fabrication` | `/servicios/reparacion-fabricacion/` | `/gl/servizos/reparacions-fabricacion/` | `/en/services/repair-fabrication/` |

Las páginas de Nosotros y el índice de Servicios conservan sus rutas localizadas ya creadas: `/nosotros/`, `/gl/sobre/`, `/en/about/`; `/servicios/`, `/gl/servizos/`, `/en/services/`.

## Cambios de código

- Contenido y modelos: `src/content/services/` (12 entradas), `src/schemas/content.ts`.
- Resolución y validación de rutas/IDs: `src/i18n/services.ts` y su suite de unidad.
- Traducciones: `src/i18n/dictionaries.ts`.
- Páginas: `src/pages/nosotros/`, `src/pages/gl/sobre/`, `src/pages/en/about/`, índices de Servicios y rutas dinámicas `[slug].astro` en ES/GL/EN.
- Componentes: `AboutPage.astro`, `AboutIllustration.astro`, `ServicesIndexPage.astro`, `ServiceDetailPage.astro`, `ServiceAttributeList.astro`; se integraron enlaces de categorías de la homepage y del footer.
- Estilos: `src/styles/global.css`, con reflujo editorial y soporte de ambos temas.
- Pruebas: `src/i18n/services.test.ts`, `e2e/services.spec.ts` y ajustes de expectativas/rutas en `e2e/foundation.spec.ts`.
- Documentación: este informe y actualizaciones de `README.md`, `ROADMAP.md`, `DECISIONS.md`, `SITEMAP.md`, `CONTENT_MODEL.md`, `IMAGE_PRODUCTION_PLAN.md` y `QUALITY_STRATEGY.md`.

## Validación ejecutada

| Comprobación                                              | Resultado                                                                     |
| --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Astro Check / TypeScript                                  | 0 errores, 0 advertencias, 0 hints (83 archivos)                              |
| ESLint                                                    | Correcto                                                                      |
| Prettier check                                            | Correcto                                                                      |
| Vitest                                                    | 22/22 pruebas en 8 archivos                                                   |
| Playwright E2E                                            | 19/19 pruebas aprobadas, incluida la comprobación de las 12 fichas y capturas |
| Build estático                                            | Correcto; 34 páginas/rutas emitidas                                           |
| Enlaces locales, errores de consola y requests no locales | Sin hallazgos en las rutas recorridas por E2E                                 |
| Reflow                                                    | Sin overflow en 390×844, 768×1024, 1920×1080 y texto al 200 %                 |
| Lighthouse                                                | No ejecutado; no hay métrica que declarar                                     |

La captura E2E se hizo con Playwright/Chromium en un preview local del build. La instancia Astro preexistente en 4321 mostró overlay antiguo; para evitar modificar o terminar ese proceso se usó el preview aislado de 4322. El test completo terminó con 19/19 aprobadas.

## Capturas

Se generaron 18 capturas de página completa en `screenshots/phase-4-3/`: Nosotros, Servicios y Puertas y ventanas, cada una en escritorio 1920×1080, tablet 768×1024 y móvil 390×844, con temas claro y oscuro. Los nombres siguen `{about|services|service-doors-windows}-{viewport}-{light|dark}.png`. Las capturas son evidencia local de presentación; no son métricas ni una auditoría de conformidad.

La inspección visual confirmó jerarquía editorial, lectura y continuidad entre temas; detectó inicialmente un quiebre de palabra en el hero de Servicios y exceso de ancho al ampliar el texto. Se ajustaron la proporción de la columna editorial, el salto de palabras y el reflow de listas; se regeneró la evidencia. La inspección manual fue visual y acotada; no certifica WCAG 2.2 AA ni sustituye revisión con lectores de pantalla.

## Limitaciones y asuntos pendientes

- Las traducciones al gallego y al inglés requieren revisión humana.
- Los SVG son placeholders conceptuales, no fotografías de actividad real. Derechos de fotografías y recursos académicos continúan sin confirmar.
- Dominio, canonicals absolutos, legal definitivo y cualquier dato empresarial siguen pendientes; la política `noindex` se mantiene.
- No se añadieron proyectos publicables, formulario de presupuesto ni envío real.
- El proceso descrito es una representación prevista de la experiencia demostrativa, no una promesa de prestación o fabricación.
- No se midió Lighthouse ni rendimiento de usuarios reales.
- La instancia de desarrollo previa que estaba abierta en `localhost:4321` no se detuvo. La configuración temporal `playwright.temp.config.ts` fue utilizada para aislar las pruebas y no forma parte del producto; su eliminación se registra en el cierre de fase.

## Siguiente fase propuesta

Fase 4.4: portfolio y fichas de proyecto, comenzando con la política de contenido publicable, estados vacío/conceptual, filtros accesibles y galerías. Precondiciones: autorización expresa, aprobación del esquema de contenido, revisión lingüística y derechos/identificación conceptual de cada recurso. Mantener el índice vacío si no existe material publicable; no inventar obras, clientes ni testimonios.
