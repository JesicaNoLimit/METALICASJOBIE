# METÁLICAS JOBIE 2.0 — Diseño, arquitectura y preparación de publicación

## Estado vigente — cierre local de publicación, Fase 6.5

La implementación funcional y visual de V2 está cerrada. El README raíz presenta ambas ediciones e incluye la evaluación académica auténtica autorizada, sin alteraciones, en `docs/academic-v1/evaluation/grade-10-feedback.png`; el build corporativo la excluye. La autora autorizó sus recursos propios. El override de dependencias sigue siendo temporal y debe revisarse cada 30 días. Firefox queda pendiente de una ejecución real de GitHub Actions. No se ha hecho push, merge ni despliegue; no hay URL pública aprobada y se mantiene `noindex, nofollow`.

El estado y las condiciones restantes están en [RELEASE_READINESS.md](RELEASE_READINESS.md), [PUBLICATION_CHECKLIST.md](PUBLICATION_CHECKLIST.md), [PUBLICATION_MANIFEST.md](PUBLICATION_MANIFEST.md), [LICENSING_AND_ATTRIBUTION.md](LICENSING_AND_ATTRIBUTION.md) y [DEPENDENCY_AUDIT.md](DEPENDENCY_AUDIT.md). Los estados fechados de fases anteriores que siguen son **registros históricos**, no afirmaciones del estado actual.

## Estado tras Fase 4.3 — registro histórico

Nosotros, Servicios y las doce fichas de servicio localizadas están implementados. Consulte [PHASE_4_3_REPORT.md](PHASE_4_3_REPORT.md). La validación final y las capturas siguen en curso; la revisión humana de gallego e inglés, derechos de imágenes, dominio y contenido legal continúa pendiente. No se ha hecho commit, merge, push ni despliegue. La Fase 4.4 no ha comenzado.

## Estado tras Fase 4.2

La homepage premium, identidad SVG y layout global se implementaron en tres locales. Consulte [PHASE_4_2_REPORT.md](PHASE_4_2_REPORT.md), [BRAND_IDENTITY.md](BRAND_IDENTITY.md), [IMAGE_PRODUCTION_PLAN.md](IMAGE_PRODUCTION_PLAN.md) y capturas en `screenshots/phase-4-2/`. El resultado histórico de esa fase queda documentado en su informe.

Estado: **Fases 0–4.3 implementadas; el cierre de Fase 4.3 está documentado en PHASE_4_3_REPORT.md. Fase 4.4 pendiente de autorización expresa.**

Esta carpeta define la propuesta de producto, arquitectura, contenido, identidad, internacionalización, calidad y migración de la V2. La aplicación académica y `docs/academic-v1/` quedan preservados.

## Documentación

| Documento | Propósito |
|---|---|
| [PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md) | Alcance funcional, requisitos no funcionales y reglas de producto |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Arquitectura, versiones recomendadas, organización del repositorio y alternativas |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Dirección artística, temas, tokens, tipografía, componentes y movimiento |
| [SITEMAP.md](SITEMAP.md) | Rutas, jerarquía, navegación y recorridos |
| [WIREFRAMES.md](WIREFRAMES.md) | Wireframes textuales de escritorio y móvil |
| [CONTENT_MODEL.md](CONTENT_MODEL.md) | Colecciones, campos, contratos y tratamiento de imágenes |
| [I18N.md](I18N.md) | Locales, rutas equivalentes, traducciones y SEO internacional |
| [QUOTE_FLOW.md](QUOTE_FLOW.md) | Modelo de estados, validación y transporte simulado del presupuesto |
| [QUALITY_STRATEGY.md](QUALITY_STRATEGY.md) | Pruebas, accesibilidad, rendimiento y medición comparativa |
| [MIGRATION_PLAN.md](MIGRATION_PLAN.md) | Preservación académica, migración gradual y reglas Git |
| [ROADMAP.md](ROADMAP.md) | Fases de V2 y criterios de aceptación |
| [DECISIONS.md](DECISIONS.md) | Decisiones recomendadas, alternativas y aprobaciones pendientes |
| [DEPENDENCIES.md](DEPENDENCIES.md) | Versiones exactas instaladas, licencias y justificación |
| [DEVELOPMENT_SETUP.md](DEVELOPMENT_SETUP.md) | Requisitos y comandos para desarrollo local |
| [FOUNDATION_REPORT.md](FOUNDATION_REPORT.md) | Cambios, validación ejecutada, estado Git y limitaciones de Fase 3 |
| [PHASE_4_7_1_REPORT.md](PHASE_4_7_1_REPORT.md) | Integración global, pruebas, rutas, tamaños y limitaciones |
| [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md) | Requisitos contrastados con rutas, código, pruebas y estado |
| [IMAGE_PRODUCTION_MANIFEST.md](IMAGE_PRODUCTION_MANIFEST.md) | Inventario deduplicado y prompts para recursos futuros |
| [RELEASE_READINESS.md](RELEASE_READINESS.md) | Condiciones pendientes antes de publicar |
| [GIT_CONSOLIDATION_PLAN.md](GIT_CONSOLIDATION_PLAN.md) | Inventario seguro de cambios y propuesta de commits |

| [PHASE_4_7_2_REPORT.md](PHASE_4_7_2_REPORT.md) | Integración y validación de recursos visuales generados |
| [IMAGE_ASSET_INVENTORY.md](IMAGE_ASSET_INVENTORY.md) | Clasificación real, destinos, tamaños y checksums |
| [IMAGE_PROVENANCE.md](IMAGE_PROVENANCE.md) | Procedencia, transformaciones y derechos pendientes |
| [IMAGE_OPTIMIZATION_REPORT.md](IMAGE_OPTIMIZATION_REPORT.md) | Método y tamaños de variantes/build |
| [PHASE_5_4_REPORT.md](PHASE_5_4_REPORT.md) | Comparativa local V1/V2 y metodología Lighthouse |
| [LEGAL_COPY_REVIEW.md](LEGAL_COPY_REVIEW.md) | Revisión informativa legal y privacidad en tres idiomas |
| [PHASE_6_1_REPORT.md](PHASE_6_1_REPORT.md) | Cierre técnico y limitaciones de publicación |
| [PUBLICATION_CHECKLIST.md](PUBLICATION_CHECKLIST.md) | Bloqueos y controles previos a publicación |
| [RELEASE_PLAN.md](RELEASE_PLAN.md) | Secuencia propuesta para una futura release |
| [REPOSITORY_HYGIENE_REPORT.md](REPOSITORY_HYGIENE_REPORT.md) | Selección de evidencias, privacidad y tamaño |
| [LICENSING_AND_ATTRIBUTION.md](LICENSING_AND_ATTRIBUTION.md) | Estado de licencias, recursos y créditos |

## Resumen de propuesta

- Sitio de contenido estático con Astro; TypeScript en modo estricto.
- Tailwind CSS para composición y utilidades, con tokens semánticos propios.
- Astro Content Collections para contenido de servicios y portfolio localizado.
- Una isla React limitada al asistente de presupuestos; Zod comparte contratos tipados.
- Español, gallego e inglés; español predeterminado y slugs traducibles asociados a identificadores estables.
- Tema inicial del sistema, con elección manual persistente y soporte de movimiento reducido.
- Adaptador simulado para el presupuesto. No se envían solicitudes reales ni se guardan datos personales en almacenamiento del navegador.
- Sin CMS, base de datos, autenticación, panel ni proveedor de formularios.
- Identidad empresarial de carácter demostrativo; ningún dato comercial se presenta como real. La evaluación académica enlazada en el README raíz no forma parte del sitio.
- No se usan imágenes académicas; tipografías locales con licencia SIL OFL.

## Pendiente antes de páginas y contenido de producto

Consultar [RELEASE_READINESS.md](RELEASE_READINESS.md) y [DECISIONS.md](DECISIONS.md). Continúan pendientes el dominio y alojamiento, la revisión humana de traducciones y textos legales, comprobaciones del host y la validación remota de CI. El presupuesto permanece simulado y el sitio conserva `noindex, nofollow`.

## Estado Git al completar Fase 3

Preflight: rama `develop/v2-professional-edition`, commit `5dfa6fa57d2b64258a9e1301c309225d2db7c153`, árbol limpio; `main` en `3791d7539718d845e8b2e71bec478f4718352030`; tag `v1.0.0-academic` resuelve al commit `86772b8954ce8c876c580d3f417e8837410b2aa9`. Fase 3 no creó commits, merges, push ni despliegues y no cambió `main` ni el tag. Los archivos legacy de la aplicación y `docs/academic-v1/` no se modificaron.

## Próximo paso

La Fase 4.4 queda pendiente de autorización expresa. Su propuesta y condiciones de entrada están en [ROADMAP.md](ROADMAP.md).

## Estado tras Fase 4.1

La navegación global, rutas localizadas, 404 y la infraestructura SEO inicial están implementadas en `develop/v2-professional-edition`. Las páginas internas siguen siendo marcadores demostrativos no indexables. Consulta [PHASE_4_1_REPORT.md](PHASE_4_1_REPORT.md) y las capturas en `screenshots/phase-4-1/`.

La Fase 4.2 está propuesta, pero requiere autorización expresa y aprobación/revisión de contenido. No iniciar implementación adicional sin esa autorización.

## Estado tras Fase 4.4

El portfolio conceptual está implementado desde Astro Content Collections: seis conceptos en tres idiomas, 18 fichas estáticas, filtros progresivos, galería ampliable y relaciones con portada, servicios y CTA de presupuesto simulado. Ver PHASE_4_4_REPORT.md. La traducción GL/EN requiere revisión humana; las ilustraciones son demostrativas y el sitio permanece noindex. No iniciar Fase 4.5 sin aprobación expresa.

## Estado tras Fase 4.5

El configurador de solicitudes de presupuesto está implementado en cinco pasos como isla React de las tres rutas localizadas. Usa Zod y reducer; recibe contexto validado de servicios/proyectos, conserva respuestas en memoria, permite editar el resumen y utiliza solo el adaptador simulado. No calcula precios, realiza solicitudes de red ni persiste datos personales. Informe, pruebas y capturas: [PHASE_4_5_REPORT.md](PHASE_4_5_REPORT.md), [QUOTE_FLOW.md](QUOTE_FLOW.md), `screenshots/phase-4-5/`.

Validación final: 37 unitarias y 35 E2E aprobadas; typecheck, lint, formato y build correctos. La traducción de gallego e inglés requiere revisión humana. Siguiente propuesta: Fase 4.6, pendiente de autorización expresa.

## Estado tras Fase 4.6

Contacto ahora guía al configurador sin un segundo formulario; Legal resume el comportamiento de privacidad confirmado y mantiene visibles los límites y revisiones pendientes. Ambas páginas funcionan en ES/GL/EN, permanecen `noindex` y no incluyen contactos ficticios. La auditoría técnica y el informe de validación están en [PRIVACY_TECHNICAL_AUDIT.md](PRIVACY_TECHNICAL_AUDIT.md) y [PHASE_4_6_REPORT.md](PHASE_4_6_REPORT.md); capturas en `screenshots/phase-4-6/`.

Resultado: 39 pruebas unitarias; 39 pruebas E2E distintas aprobadas (38 funcionales/regresión más captura), typecheck, lint, formato y build correctos. Los textos legales son provisionales y requieren revisión profesional y lingüística antes de publicar. Fase 4.7 queda pendiente de autorización.

## Estado tras Fase 4.7.2

Se integraron recursos optimizados AVIF/WebP desde 20 masters disponibles; `04.png` no se encontró. Las imágenes generadas se presentan como conceptos y sus condiciones de uso están pendientes de revisión. Véase `PHASE_4_7_2_REPORT.md`. Las modificaciones de Fase 4.7.2 no se han confirmado en un segundo commit; no se han realizado push, merge ni despliegue.

## Estado tras Fase 4.7.3

Pulido visual completado sin commit: la cabecera visual de Servicios usa una imagen optimizada de muestras metálicas y se quitaron dos duplicaciones de texto en proyecto/configurador. Astro Check, ESLint, Prettier, 40 pruebas unitarias, build de 52 páginas y 44 pruebas funcionales Playwright aprobaron. Hay 14 capturas nuevas en `screenshots/phase-4-7-3/`. Informe: [PHASE_4_7_3_REPORT.md](PHASE_4_7_3_REPORT.md). Continúan pendientes la imagen 04, revisión humana de traducciones, derechos de recursos, auditoría formal de accesibilidad/rendimiento y demás gates de publicación.

## Estado actual — cierre de Fase 5.1

Checkpoint de las fases 4.7.2–4.7.3 confirmado en `f86de5b49210f3cdc0483c5586b17e30df50dbb1`. Fase 5.1 midió ocho rutas en móvil/escritorio (tres repeticiones por combinación) antes y después y comprobó GL/EN en rutas representativas. Se corrigieron prioridad de hero, carga diferida de tarjetas secundarias y CLS de fuentes. Consulte [informe](PHASE_5_1_REPORT.md), [baseline](PERFORMANCE_BASELINE.md), [metodología](PERFORMANCE_METHODOLOGY.md), [optimizaciones](PERFORMANCE_OPTIMIZATION_REPORT.md) y [presupuestos](PERFORMANCE_BUDGETS.md). No hay commit posterior, push, merge ni despliegue.

Documentos de rendimiento disponibles: `PHASE_5_1_REPORT.md`, `PERFORMANCE_BASELINE.md`, `PERFORMANCE_OPTIMIZATION_REPORT.md`, `PERFORMANCE_METHODOLOGY.md` y `PERFORMANCE_BUDGETS.md`.

## Estado tras Fase 5.2

Accesibilidad automatizada revisada en 52 paginas estaticas, tres idiomas y cuatro estados de tema; se corrigieron seis problemas de contraste, semantica, nombres y proposito de campo. Las tres rutas con Lighthouse 96/98 puntuaron 100 en tres mediciones movil y escritorio. Esto no es una certificacion WCAG: la prueba real con lector de pantalla y el zoom nativo quedan pendientes. Consulte `PHASE_5_2_REPORT.md`, `ACCESSIBILITY_AUDIT.md`, `ACCESSIBILITY_FINDINGS.md`, `WCAG_TRACEABILITY_MATRIX.md` y `ASSISTIVE_TECHNOLOGY_TEST_PLAN.md`.

## Phase 5.3 status

Clean dependencies installed from the lockfile; npm audit reported no vulnerabilities. Validation: 40 Vitest, 46 Playwright tests per Chromium/Firefox/WebKit engine and 214 axe checks passed; static build, lint, formatting and Astro Check passed. The Services hero uses a different image from About. GitHub Actions is hardened and expanded, but remote execution is unverified. No Phase 5.3 commit, push, merge or deployment was made. See `PHASE_5_3_REPORT.md`, `SECURITY_AUDIT.md`, `DEPENDENCY_AUDIT.md`, `CROSS_BROWSER_COMPATIBILITY.md`, `CI_VALIDATION_REPORT.md` and `REPRODUCIBILITY_GUIDE.md`.
