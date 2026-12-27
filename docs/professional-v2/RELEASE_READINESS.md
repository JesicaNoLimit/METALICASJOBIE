# Preparación para publicación

## Estado vigente — Fase 6.5 (27 de diciembre de 2026)

- La autora confirma la autoría de los recursos propios y autoriza su publicación. La captura auténtica de la evaluación colaborativa se publica en el README y conserva 10/10, “Jesica y Artem” y los comentarios originales.
- El respaldo íntegro privado quedó verificado por SHA-256 (`36C51DF059E0415838329FB66CC3667E9A92F332EB130A36481F3FB5B5286AFF`) fuera del repositorio y de la raíz desplegable. Tras verificarlo, se retiraron del checkout los duplicados de `public/images/image.png` y `grade-10-feedback-original.png`. La copia del README es documental y el script del build excluye la ruta de evaluación del artefacto web.
- El override temporal de la cadena Astro/SVGO se conserva bajo aceptación de la autora. Los dos comandos `npm audit` reportan cero avisos para la resolución validada; los rangos de SVGO todavía no garantizan soporte oficial. Próxima revisión: 27 de enero de 2027.
- Chromium, WebKit y axe aprobaron en local; Firefox permanece pendiente de la CI remota y no se marca como aprobado. No hay aún ejecución remota de GitHub Actions.
- Aún no se ha hecho push, merge ni despliegue. Dominio, alojamiento, revisión jurídica/lingüística y validación del host siguen pendientes.

Este estado vigente prevalece sobre menciones de aprobación pendiente que aparecen más abajo como registro histórico de fases anteriores.

## Evaluación de dependencias — Fase 6.3.2 (27 de diciembre de 2026)

El artefacto `dist` inspeccionado es estático y no contiene runtime Node ni los paquetes vulnerables en los JS del navegador. La configuración actual no activa el optimizador SVGO y no se identificó una entrada pública para selectores, HTML/XML o feeds no confiables. Esto reduce la exposición efectiva de esos avisos en el sitio publicado, pero no los resuelve.

La instalación de desarrollo/build conserva cinco paquetes afectados y nueve advisories concretos (dos altos). El workflow vigente ejecuta `npm audit --audit-level=high`; ese gate falla con el audit actual. En consecuencia, la publicación permanece bloqueada hasta disponer de una resolución compatible y validada o una decisión formal distinta de release que no oculte el estado del audit. No se aplicaron overrides ni downgrade. Detalle y condiciones de revisión: [SECURITY_RISK_ASSESSMENT.md](SECURITY_RISK_ASSESSMENT.md).

### Estado posterior — Fase 6.3.3 (27 de diciembre de 2026)

La resolución vigente utiliza un override temporal y acotado a `astro > svgo` para css-select 7.0.0 y css-what 8.1.0; domutils 4.1.2 se resuelve transitivamente. Astro no se degradó. En la instalación limpia actual, `npm audit` y `npm audit --audit-level=high` informan 0 avisos. No se considera una solución oficialmente compatible porque los rangos de SVGO no se han actualizado. La suite Chromium (47), WebKit (47), axe (214), build (52 páginas), Vitest (43), Astro Check y ESLint aprobaron. Firefox no pudo evaluarse por `Target crashed`; `format:check` conserva un fallo preexistente en `DEVELOPMENT_SETUP.md`.

La mitigación se acepta solo como temporal para continuar validación local, sujeta a revisión cada 30 días y retirada cuando upstream publique rangos compatibles. No elimina las demás condiciones de publicación ni significa que exista una garantía de seguridad. El gate de audit de CI queda satisfecho por el estado local actual, pero CI remota sigue pendiente. Ver [PHASE_6_3_3_REPORT.md](PHASE_6_3_3_REPORT.md).

## Actualización pre-README — 26 de diciembre de 2026 (registro histórico)

- La ruta local del equipo en `docs/academic-v1/BASELINE.md` se sustituyó por una invocación relativa. Este commit no elimina la ruta de commits históricos previos.
- `.gitignore` excluye logs locales, los informes Lighthouse brutos no versionados, las dos ubicaciones del original de evaluación y el archivo accidental de raíz. Las reglas no retiran archivos ya versionados del historial.
- La evaluación continúa fuera de Git y de `dist`; la copia candidata redactada queda pendiente de una decisión sobre qué nombre ocultar y de permisos de terceros. No se enlaza en el README.
- La revisión autorizada del registro npm terminó con 5 paquetes vulnerables (2 entradas altas, 3 moderadas). El lockfile fija `css-what@7.0.0` y `domutils@3.2.2`; hay avisos upstream para ambos. Las versiones parcheadas cruzan los rangos requeridos por los consumidores y css-what 8 es ESM-only. npm ofrece un cambio de Astro marcado como major; no se aplicó. La cadena requiere una corrección probada o una decisión explícita de riesgo antes de publicar. Véase [DEPENDENCY_AUDIT.md](DEPENDENCY_AUDIT.md).
- La afirmación histórica de cero avisos en `DEPENDENCY_AUDIT.md` se limita al snapshot del 7 de diciembre de 2026; no debe citarse como resultado actual.

En ese snapshot, la publicación pública seguía bloqueada por permisos de recursos académicos/compartidos, dependencias y condiciones de dominio, alojamiento, traducciones y revisión legal. Las decisiones posteriores de Fase 6.5 están resumidas en el estado vigente al inicio de este documento.

## Cierre técnico de Fase 6.1

La Fase 6.1 consolida la comparación V1/V2 y la revisión editorial legal. El informe de cierre está en [PHASE_6_1_REPORT.md](PHASE_6_1_REPORT.md); la lista operativa, secuencia de release, higiene y licencias se documentan en [PUBLICATION_CHECKLIST.md](PUBLICATION_CHECKLIST.md), [RELEASE_PLAN.md](RELEASE_PLAN.md), [REPOSITORY_HYGIENE_REPORT.md](REPOSITORY_HYGIENE_REPORT.md) y [LICENSING_AND_ATTRIBUTION.md](LICENSING_AND_ATTRIBUTION.md).

La evidencia auténtica de calificación se mantiene fuera del build mediante el paso posterior a `astro build` de `npm run build`. El original aún está bajo `public/` y se sirve en modo desarrollo; no exponer dev ni publicar directamente `public/`. La imagen contiene nombres de pila y comentarios, por lo que queda fuera del commit y del README hasta contar con autorización y una copia pública redactada.

Estado de cierre: **preparación técnica documentada, publicación pública pendiente**. Dominio, alojamiento, derechos, revisión jurídica/lingüística, CI remota y validación de cabeceras siguen pendientes.

La instalación limpia aislada desde lockfile concluyó; npm informó cuatro vulnerabilidades moderadas en la cadena Astro/SVGO/CSS selector. Su auditoría detallada y limitaciones están en `PHASE_6_1_REPORT.md`. El arreglo recomendado automáticamente implica un cambio forzado de versión mayor y no se aplicó; revisar una resolución compatible antes de release.

## Revisión editorial legal

La página Legal presenta ahora una estructura ilustrativa localizada y describe los comportamientos de privacidad comprobados en el código local. No es revisión jurídica ni certificación de cumplimiento. Antes de una actividad real siguen pendientes titular y datos exigibles, tratamientos/bases/plazos según el caso, proveedor de alojamiento y sus registros, canal de derechos cuando proceda, derechos de recursos, dominio/jurisdicción y revisión profesional de textos y traducciones. Véase [LEGAL_COPY_REVIEW.md](LEGAL_COPY_REVIEW.md).

## Comparación de laboratorio V1/V2 (Fase 5.4)

Se registraron nuevas mediciones de Lighthouse sobre Inicio en previews locales comparables. No son métricas de campo ni validan el alojamiento futuro. La política `noindex, nofollow` permanece activa, y dominio, alojamiento, derechos, revisión legal/lingüística humana, cabeceras de producción, CI remota y accesibilidad manual continúan como condiciones pendientes. Véase [PHASE_5_4_REPORT.md](PHASE_5_4_REPORT.md).

Estado de cierre de Fase 4.7.1: **no preparado para publicación pública**. La V2 sigue en desarrollo, lleva `noindex, nofollow`, no dispone de dominio o alojamiento aprobado, y utiliza una entidad y proyectos ficticios.

## Condiciones pendientes

| Condición                 | Estado                                     | Acción previa a cualquier publicación                                                                                                          |
| ------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Dominio definitivo        | Pendiente                                  | Aprobar dominio y normalizar `PUBLIC_SITE_URL`; revisar redirecciones y URL canónica                                                           |
| Alojamiento               | Pendiente                                  | Elegir proveedor, revisar contrato, ubicación, logs, retención, cookies técnicas, seguridad y subprocesadores                                  |
| SEO público               | Bloqueado por decisiones anteriores        | Mantener `noindex`; cuando se apruebe, revisar canonical, hreflang, sitemap con URLs, robots, Open Graph e indexación por ruta                 |
| Contenido incompleto      | Parcial                                    | Aprobar los textos y decidir el estado de cada página antes de quitar `noindex`                                                                |
| Traducciones              | Pendiente                                  | Revisión humana de gallego e inglés; especial revisión legal e informativa                                                                     |
| Revisión legal            | Pendiente                                  | Revisar finalidad, responsable aplicable, información y normativa según el contexto real de publicación; el borrador no certifica cumplimiento |
| Responsable               | Pendiente                                  | Confirmar identidad/datos únicamente si procede legalmente; no inventarlos ni tomar datos de la autora sin autorización                        |
| Privacidad del hosting    | Pendiente                                  | Repetir auditoría en despliegue real y documentar tratamientos de infraestructura                                                              |
| Recursos e imágenes       | Autorizado por autora; revisión documental | Conservar procedencia, notices y licencias de dependencias/recursos de terceros; las imágenes propias tienen autorización de publicación       |
| Autoría académica         | Pendiente                                  | Preservar créditos; confirmar permisos/coautoría antes de reutilizar materiales V1                                                             |
| Evidencia de calificación | Autorizada para README; excluida de web    | `docs/academic-v1/evaluation/grade-10-feedback.png`; SHA-256 verificado. El build corporativo debe excluirla de `dist`                         |
| CI remota                 | Pendiente de verificación                  | Revisar ejecución real de GitHub Actions, protección de ramas y versiones de runtime                                                           |
| Accesibilidad             | Parcial                                    | Auditoría formal y manual, lector de pantalla, navegadores/motores adicionales y verificación WCAG por especialista                            |
| Rendimiento               | Pendiente                                  | Lighthouse reproducible sobre build final y entorno representativo, Core Web Vitals de laboratorio y optimización de imágenes                  |
| Seguridad                 | Pendiente                                  | Revisión previa a publicación de dependencias, headers de hosting, CSP, configuración y superficie de red                                      |
| Decisión de indexación    | Pendiente                                  | Autorizar rutas concretas y quitar noindex únicamente tras revisión de contenido y legal                                                       |
| Alojamiento Vercel        | Candidato, no desplegado                   | Aprobar proveedor y configuración; no asumir sus tratamientos ni activar despliegue automático ahora                                           |

### Actualización de imágenes — Fase 4.7.2

Los assets actuales son visualizaciones generadas mediante IA y siguen con derechos/condiciones de uso pendientes de revisión. Antes de publicación debe confirmarse su uso y crédito, completar o descartar formalmente el recurso 04 pendiente, revisar alternativas de texto y disclosure, y confirmar que las páginas mantienen la etiqueta conceptual. El build local excluye masters y conserva derivados locales. Ningún resultado de optimización equivale a aprobación de publicación.

## Configuración observada

- Astro genera 52 páginas estáticas, incluyendo 51 rutas HTML y una 404.
- Las páginas de producto usan `noindex, nofollow` por defecto. La 404 también lleva noindex.
- `public/robots.txt` permite rastreo (`Allow: /`); no sustituye la directiva noindex.
- El sitemap se genera, pero está vacío deliberadamente: no hay rutas aprobadas en `indexablePages` y no está configurado el dominio público.
- Canonical y metadatos de alternates dependen de `PUBLIC_SITE_URL`; sin esta variable no se deben asumir URLs públicas.
- No se hizo despliegue ni se enviaron datos a servicios externos.

## Gate sugerido

No solicitar autorización de publicación hasta resolver las condiciones críticas de dominio, alojamiento, contenido, idioma, derechos, privacidad y revisión legal. Las decisiones de merge final, publicación y tag `v2.0.0` siguen requiriendo aprobación expresa.

# Cierre de Fase 4.7.3

- Revisión funcional estática: Astro Check, lint, formato, unitarias, build y 44 E2E aprobados.
- Evidencia visual de siete páginas en escritorio y móvil con temas alternos: `screenshots/phase-4-7-3/`.
- El hero de Servicios utiliza una imagen optimizada local; no se añadió recurso externo.
- Aún no autoriza publicación: derechos de imágenes, traducción humana, revisión legal, responsable/dominio/alojamiento y auditorías formales siguen pendientes.
- La rama conserva cambios sin consolidar de Fase 4.7.2. No hubo commit, staging, push, merge ni despliegue durante Fase 4.7.3.

## Evidencia de rendimiento — Fase 5.1

- 8 rutas × 2 perfiles × 3 repeticiones, antes y después; GL/EN en Inicio y una ficha de servicio (móvil, 3 repeticiones).
- Performance 99–100, Best Practices 100, SEO 66 por noindex, Accessibility 96–100. LCP móvil máximo mediano 2,031 s; CLS final mediano 0; TBT 0.
- Inicio móvil: bytes transferidos localmente 659.220→462.142, −29,9 % en la muestra; no extrapolar a producción.
- Sin medición de campo, compresión/CDN/caché de alojamiento o INP. No se ha desplegado.
- Los gates de derechos, traducción humana, privacidad/legal, dominio y publicación permanecen pendientes.

## Accesibilidad - Fase 5.2

- Axe se ejecuto sobre las 52 salidas HTML en cuatro estados; 214 pruebas Playwright de accesibilidad aprobadas, incluidas rutas y estados interactivos.
- Lighthouse: rutas anteriores en 96/98 puntuaron 100 en tres repeticiones movil y escritorio.
- No se declara conformidad WCAG; lector de pantalla real y zoom nativo siguen pendientes.
- Evidencia seleccionada: 18 JSON Lighthouse en `reports/accessibility/lighthouse/after/`; los 255,5 MB anteriores no se movieron ni borraron. Ver `AUDIT_ARTIFACTS_STRATEGY.md`.

## Phase 5.3 review

Frontend security, dependencies and Playwright engines were evaluated locally. Forty-six functional cases pass per engine; 214 axe checks pass in the existing matrix; local `npm audit` reported zero vulnerabilities; the build excludes PNG masters, source maps and internal audit material. This is not a production audit. Hosting headers/TLS/CDN and remote CI execution were not verified. The product remains **not ready for public release** until the gates above and limitations in `PHASE_5_3_REPORT.md` are resolved.

## Revisión editorial — Fase 5.3.1

Copy review completed for Spanish, Galician and English. Contact page content and legal copy remain preserved; repeated demonstration language was reduced while contextual disclosure, simulated-only quote behavior, privacy notices and `noindex` remain. Validation: 40 unit tests, 47 functional cases in each of Chromium/Firefox/WebKit, 214 axe cases, Astro Check (114 files), lint, format and 52-page build passed. Automated axe is not WCAG conformance; professional human translation/legal reviews remain release gates. See `PHASE_5_3_1_REPORT.md`, `COPY_AUDIT.md` and `EDITORIAL_STYLE_GUIDE.md`.
