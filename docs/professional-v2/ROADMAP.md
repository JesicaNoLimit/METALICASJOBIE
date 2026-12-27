# Hoja de ruta V2

## Estado actual — Fase 5.4

La comparación reproducible de laboratorio V1/V2 de la homepage se completó el 8 de diciembre de 2026 sobre el checkpoint `d7560b7`. Se midieron tres muestras por versión y perfil. Resultados, condiciones y límites: [PHASE_5_4_REPORT.md](PHASE_5_4_REPORT.md). No se inició Fase 6; cualquier fase posterior requiere autorización expresa.

## Estado tras Fase 5.3

Auditoria de seguridad frontend, privacidad, dependencias, CI y compatibilidad funcional completada localmente. `npm ci` limpio en carpeta temporal, `npm audit` sin avisos, 40 unitarias, 46 E2E por cada motor Chromium/Firefox/WebKit, 214 axe, Astro Check de 114 archivos y build de 52 paginas aprobados. Se unifico el preview a `4397` y se cambio la imagen hero de Servicios por un recurso local distinto al de Nosotros. CI remota, hosting, lector real, zoom nativo y cabeceras de produccion siguen pendientes. Ver `PHASE_5_3_REPORT.md`. Siguiente propuesta: Fase 5.4, previa autorizacion y consolidacion explicita de estos cambios.

## Estado vigente — cierre de Fase 4.7.1

La integración funcional y revisión global se completó localmente. Se verificaron 52 páginas generadas, recorridos generales, de portfolio y contacto, privacidad, rutas localizadas y responsive representativo. Se corrigió la navegación/selección de idioma en móvil sin JavaScript. Resultados y limitaciones están en [PHASE_4_7_1_REPORT.md](PHASE_4_7_1_REPORT.md), con requisitos en [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md). No se hizo commit ni se desplegó. La siguiente fase autorizable es 4.7.2 (producción e integración de recursos), no iniciada. Fase 5 tampoco iniciada.

Los estados históricos de fases descritos abajo se conservan como registro de cada momento; este apartado es el estado más reciente.

## Estado actual — cierre de Fase 4.3

Fase 4.3 está implementada; cierre sujeto a la validación final reflejada en [PHASE_4_3_REPORT.md](PHASE_4_3_REPORT.md). Nosotros, Servicios y las cuatro fichas por idioma ya están integrados desde contenido tipado. El siguiente alcance propuesto es Fase 4.4 (portfolio), pero no comenzará sin autorización expresa.

## Fase 4.2 — Homepage premium e identidad visual

**Estado: implementada y validada localmente; sin commit.** Portada ES/GL/EN, marca MJ original, categorías desde colecciones, portfolio vacío, proceso conceptual, CTA simulado, cabecera/footer refinados, temas claros/oscuros y capturas responsivas. Typecheck, lint, 20 unit tests, 14 E2E y build estático pasan. Lighthouse no medido y traducciones GL/EN pendientes de revisión humana. Ver [PHASE_4_2_REPORT.md](PHASE_4_2_REPORT.md).

## Registro de cierre de Fase 4.3

Fase 4.3 implementó Nosotros, el índice de Servicios y doce fichas con contenido tipado. Quedan pendientes revisiones humanas de gallego e inglés, derechos de imágenes, dominio y aprobación de contenido legal; estas limitaciones mantienen `noindex`. Los resultados están en [PHASE_4_3_REPORT.md](PHASE_4_3_REPORT.md).

Fases 3, 4.1, 4.2 y 4.3 completadas sin commit. La Fase 4.4 requiere autorización expresa. Se mantienen los límites de producto y preservación descritos abajo.

## Fase 3 — Base técnica y contratos de diseño

**Estado: completada.** Preflight de rama, árbol y refs; Astro estático, TypeScript estricto, Tailwind 4, integración React, Zod y colecciones con loaders; tokens, fuentes locales, componentes base, i18n, tema claro/oscuro/sistema, transport simulado, Vitest/Playwright y CI sin despliegue. Node 24.12.0/npm 11.6.2 fijados para reproducir el entorno. Archivos originales y baseline académico preservados.

**Validación:** `npm ci`; typecheck, lint, formato, Vitest, Playwright, build de producción; tres rutas ES/GL/EN, cambio/persistencia del tema, teclado, ausencia de tráfico externo, ausencia de errores de consola y overflow horizontal en anchuras de referencia. Capturas de la shell en `screenshots/` (390×844, 768×1024, 1440×900). Resultados detallados en [FOUNDATION_REPORT.md](FOUNDATION_REPORT.md).

## Fase 4 — Shell, navegación e internacionalización

**Estado: Fases 4.1, 4.2 y 4.3 completadas.** Navegación, rutas localizadas, 404, Inicio, Nosotros, Servicios y doce fichas localizadas están implementadas. Contacto y Legal conservan páginas demostrativas mínimas; Portfolio y el asistente de presupuestos continúan pendientes.

- Layout, header/footer, skip link, navegación responsive, selector idioma equivalentes y tema.
- Diccionarios completos de UI; selector conserva la página; canonical/hreflang/sitemap/404.
- **Aceptación:** checker impide traducciones incompletas; `lang` correcto; tema no parpadea, persiste preferencia solamente; teclado/lector y reduced motion revisados.

## Fase 5 — Contenido editorial y servicios

- Schemas/collections de servicios, categorías, páginas SEO y aviso demo; traducciones revisadas.
- Decidir derechos de activos y seleccionar fotografías.
- **Aceptación:** schema rechaza contenido inválido/claims sin estado; no se publican PII ni claims no verificados; tres locales listos o el scope final de idiomas se aprueba de nuevo.

## Fase 6 — Portfolio

- Listado, filtros, fichas, galerías accesibles, relaciones por ID estable, optimización de imágenes.
- **Aceptación:** IDs compartidos; slugs localizados; sin filtros que ocultan resultado a teclado/lector; rights check y generación responsive; peso ≤15% de baseline equivalente en inventario aceptado, sin calidad degradada.

## Fase 7 — Asistente de presupuesto demo

- Cinco pasos, schemas Zod, navegación/edición, resumen, estados y transporte simulado.
- **Aceptación:** todos los casos del documento QUOTE_FLOW; no hay network call ni persistencia PII; prueba de doble submit y error; mensaje deja claro que no se envió nada; no hay precios.

## Fase 8 — Páginas de soporte y acabado

- Nosotros, Contacto, Legal demo, 404, CTA y copy final; fotografía/autoría; responsive y microinteracciones.
- **Aceptación:** sin datos de negocio inventados; todos enlaces se resuelven; teclado/foco/contraste/reduced motion revisados manualmente; legales revisados antes de publicar.

## Fase 9 — Hardening, auditoría y entrega

- Pruebas unitarias/E2E/accessibility, SEO, builds y benchmark reproducible; dependencias/supply-chain review; README.
- **Aceptación:** objetivos técnicos medidos y archivados; issues críticas 0; findings restantes aceptados; smoke test de artifact; comparación V1/V2 produce mismos perfiles declarados; preview de deploy solo si se autoriza.

## Fase 10 — Revisión final, merge y release

Fuera de autorización actual. Requiere revisión de Pull Request, aprobación explícita para merge a `main`, autorización explícita para tag `v2.0.0` y una autorización independiente para publicación si se desea. No crear tag o deploy como automatismo.

## Estado actualizado — Fase 4.1 (2026-12-05)

**Completada:** mapa central con 21 rutas equivalentes, cabecera responsive, navegación activa, selector de idioma por página, temas, footer, páginas mínimas no indexables, 404 estática, robots y sitemap sin URLs publicadas. El detalle se registra en [PHASE_4_1_REPORT.md](PHASE_4_1_REPORT.md).

**Siguiente propuesta: Fase 4.2 — Contenido editorial de Nosotros y Servicios.** Requiere aprobación del contenido demostrativo y revisión humana para gallego e inglés. Mantener `noindex` hasta aprobar textos, legales y dominio. Sin imágenes hasta verificar derechos.

La ficha del portfolio, el asistente de presupuestos, las imágenes y el contenido comercial continúan fuera del alcance implementado.

## Estado de Fase 4.4 — Portfolio conceptual

Implementación en curso sobre develop/v2-professional-edition. Catálogo localizado y seis conceptos explícitamente demostrativos, con filtros, 18 rutas de detalle, galería local y relaciones con homepage/servicios. Resultados de validación y evidencias: PHASE_4_4_REPORT.md. La siguiente fase propuesta es 4.5 (asistente de presupuesto simulado); requiere aprobación expresa.

## Final check - Phase 4.4

Completed and validated locally: 6 conceptual projects, 18 detail routes, and 24 screenshots. Build: 52 pages; unit tests 26/26; E2E tests 26/26; typecheck, lint, and format checks pass. Fase 4.5 remains pending express approval.

## Fase 4.5 — Configurador de presupuesto simulado (completada)

Implementado el wizard accesible de cinco pasos en ES/GL/EN con React, reducer y validación Zod; contexto validado desde servicios/proyectos; edición y conservación en memoria; transporte simulado, sin precios ni red; protección ante duplicados, reinicio y confirmación de pérdida al cambiar idioma. Sin persistencia de datos personales.

Aceptación verificada localmente: 37/37 unit tests, 35/35 E2E, Astro Check limpio, lint/format correctos y build estático de 52 páginas. Se archivaron 13 capturas. No se registró Lighthouse ni baseline previo comparable de JavaScript. Ver `PHASE_4_5_REPORT.md` y `QUOTE_FLOW.md`.

**Siguiente propuesta: Fase 4.6**, limitada al alcance que se autorice expresamente. No se inició aquí; conexión real, publicación o tratamiento persistente de datos requieren una aprobación distinta.

## Fase 4.6 — Contacto, transparencia e información legal (completada)

Contacto y Legal se implementaron en tres idiomas. Contacto prioriza el wizard existente y FAQ nativas; Legal describe la naturaleza ficticia, el flujo en memoria, la única preferencia persistida, las solicitudes de red observadas, derechos/recursos y límites. No se añadieron canales comerciales, analytics, cookies, backend ni receptor.

Validación local: 39 unit tests; 38 pruebas E2E funcionales/regresión y una prueba E2E de capturas aprobadas; typecheck limpio, lint, formato y build de 52 páginas correctos. Capturas: 4. Lighthouse y revisión legal profesional no ejecutados. Ver `PHASE_4_6_REPORT.md` y `PRIVACY_TECHNICAL_AUDIT.md`.

**Siguiente propuesta: Fase 4.7**, pendiente de autorización expresa y del alcance que se apruebe.

## Estado de Fase 4.7.2 — Recursos visuales (implementación completada; sin commit)

Se preservaron e inspeccionaron 20 masters disponibles, se integraron derivados AVIF/WebP responsive en Inicio, Nosotros, Servicios y Portfolio, y se documentaron procedencia, checksums y optimización. `04.png` no estaba presente y queda pendiente de recepción. Ver `PHASE_4_7_2_REPORT.md`, `IMAGE_ASSET_INVENTORY.md`, `IMAGE_PROVENANCE.md` e `IMAGE_OPTIMIZATION_REPORT.md`. Derechos/licencias y revisión humana de traducciones siguen pendientes. No se creó un segundo commit. La Fase 4.7.3 y la Fase 5 no comienzan con este cambio.

# Estado de Fase 4.7.3

Pulido visual y cierre funcional completados: se seleccionó una imagen existente adecuada para el hero de Servicios, se corrigieron dos duplicaciones visibles, se verificó la suite de integración y se generó evidencia visual representativa. Siguiente paso propuesto: Fase 5 (QA formal y optimización basada en mediciones), previa autorización expresa.

## Estado actual — Fase 5.1 (2026-12-07)

Fase 5.1 completada localmente. Checkpoint de Fases 4.7.2–4.7.3 confirmado como `f86de5b`; medición Lighthouse before/after de ocho rutas en desktop/móvil (tres repeticiones), idiomas GL/EN en rutas representativas y optimización guiada por prioridad de imagen, carga diferida y CLS por fuentes. 40 unitarias y 44 E2E pasan; build de 52 páginas. Ver `PHASE_5_1_REPORT.md`.

**Siguiente propuesta: Fase 5.2**, auditoría formal de accesibilidad y experiencia asistiva, seguida de ajuste dirigido de imágenes responsive que se confirme visual y técnicamente. La comparación V1/V2 sigue reservada a Fase 5.4. No quitar `noindex` antes de aprobación.

## Estado tras Fase 5.2

Barrido axe de 52 paginas HTML en tema claro, oscuro y sistema con ambas preferencias del sistema; teclado y estados interactivos muestreados; correccion de contraste, encabezados, etiquetas accesibles y autocompletado semantico. Las tres rutas con Lighthouse 96/98 alcanzan 100 en las tres repeticiones de movil/escritorio. Siguen pendientes lector de pantalla real, zoom nativo, revision manual exhaustiva y auditoria de publicacion. Ver `PHASE_5_2_REPORT.md` y `WCAG_TRACEABILITY_MATRIX.md`. Proxima propuesta: Fase 5.3, solo con autorizacion expresa.

## Fase 5.3.1 — Revisión editorial (completada localmente)

Se revisó el copy de Inicio, Nosotros, Servicios, Portfolio, fichas y configurador en ES/GL/EN. El lenguaje repetitivo de demostración se redujo a avisos contextuales suficientes; Contacto y el contenido legal se preservaron. Se mantuvieron el transporte simulado, privacidad y `noindex`. Validaciones: 40 unitarias, 47 casos funcionales por cada motor Chromium/Firefox/WebKit, 214 axe, Astro Check de 114 archivos y build de 52 páginas. Revisión humana profesional de idiomas/legal y tareas de publicación continúan pendientes. Ver `PHASE_5_3_1_REPORT.md` y `COPY_AUDIT.md`.

Fase 5.4 (comparativa V1/V2) sigue pendiente de autorización expresa.

# Estado de cierre — Fase 6.1

Fase 6.1 completa el cierre técnico y la preparación de publicación sin ampliar producto: consolidación documental y de código de la comparativa Fase 5.4 y revisión legal, protección del artefacto frente a la captura privada y checklist de release. No se ha desplegado ni integrado `main`.

La publicación real sigue bloqueada por las condiciones de `PUBLICATION_CHECKLIST.md`: dominio/alojamiento, revisión legal y lingüística humana, derechos, tratamiento de evidencia académica, validación CI remota y comprobaciones del host. La siguiente actividad aprobada es la preparación del README en Fase 6.2; no se inicia en esta fase.

## Fase 6.3.3 — Remediación controlada de dependencias

Se aplicó un override temporal de la cadena Astro/SVGO para css-select 7.0.0 y css-what 8.1.0, con domutils 4.1.2 transitivo. `npm audit` informa cero avisos y las pruebas Chromium, WebKit, axe, build, Astro Check, ESLint y Vitest aprobaron. Firefox no pudo ejecutar casos por `Target crashed`; Prettier detecta un documento previo. El override excede los rangos declarados por SVGO y requiere revisión cada 30 días y retirada al existir soporte oficial compatible. Ver `PHASE_6_3_3_REPORT.md`. Esta actualización no autoriza publicación ni cambia otras condiciones de release.
