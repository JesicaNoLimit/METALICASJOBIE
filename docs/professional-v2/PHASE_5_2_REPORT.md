# Fase 5.2 — Auditoría formal de accesibilidad

## Resultado

Se revisó la accesibilidad de la edición profesional con WCAG 2.2 AA como referencia. El barrido axe evaluó las 52 páginas estáticas en cuatro estados de tema (208 análisis). Las seis ejecuciones Lighthouse posteriores —tres repeticiones en móvil y escritorio para cada una de las tres rutas inicialmente deficientes— obtuvieron 100 en Accessibility.

Esto no constituye una certificación WCAG ni sustituye revisión manual completa o pruebas con tecnologías de asistencia.

## Hallazgos y cambios

- CTA de Nosotros y ficha de servicio: el texto de aviso tenía contraste 1,43:1. El token semántico ahora da 5,93:1 para el par medido.
- Catálogo de Portfolio: los encabezados de tarjetas empezaban en `h3` tras el `h1`; se corrigió el nivel contextual.
- Marca, tarjetas y galerías: se retiraron nombres ARIA que reemplazaban texto visible, o se completaron para conservarlo en el nombre accesible.
- Contacto del configurador: nombre, correo y teléfono incluyen tokens `autocomplete` semánticos.

El detalle, causa y evidencia por hallazgo está en [ACCESSIBILITY_FINDINGS.md](ACCESSIBILITY_FINDINGS.md). La cobertura criterio a criterio se encuentra en [WCAG_TRACEABILITY_MATRIX.md](WCAG_TRACEABILITY_MATRIX.md).

## Validación automatizada

- Axe: 52 rutas × 4 preferencias de tema = 208 análisis, sin violaciones en los tags WCAG 2.0/2.1 A/AA y WCAG 2.2 AA seleccionados.
- Pruebas interactivas axe/teclado: 5 aprobadas.
- Lighthouse Accessibility: puntuaciones anteriores 96 en Nosotros y ficha de servicio, y 98 en Portfolio; después 100 en las 18 ejecuciones posteriores.
- Astro Check: 113 archivos, cero errores, warnings o hints.
- Build estático: 52 páginas.
- Vitest: 40 pruebas aprobadas.
- Playwright sobre preview de producción: 258 pruebas aprobadas, incluidas las 44 funcionales existentes y las 214 de accesibilidad.
- ESLint y comprobación Prettier: aprobados.

Los informes JSON originales posteriores se guardan bajo `reports/accessibility/lighthouse/after/`. Su exclusión de Prettier conserva los archivos de evidencia byte por byte.

## Cobertura manual y límites

Playwright comprobó teclado del menú móvil, activación con teclado de la galería y restauración del foco, filtro y estado vacío, pasos del configurador y confirmación, espaciado de texto, modo forced-colors y reflow representativo. Las suites existentes aportan rutas a 320, 390, 768, 1024, 1440 y 1920 píxeles CSS, enlace de salto, movimiento reducido, teclado y validación de formularios.

El árbol de accesibilidad de Chromium se inspeccionó en la página de presupuesto. Windows Narrator está disponible, pero no se pudo observar su salida; NVDA no está instalado. No se realizó prueba real con lector de pantalla. Zoom nativo real a 200/400 %, revisión exhaustiva de estados de contraste y combinaciones físicas siguen pendientes. Consultar [ASSISTIVE_TECHNOLOGY_TEST_PLAN.md](ASSISTIVE_TECHNOLOGY_TEST_PLAN.md).

La automatización detecta solo parte de los problemas; la documentación de [Playwright sobre pruebas de accesibilidad](https://playwright.dev/docs/accessibility-testing) indica que axe no puede identificar todos los defectos. Se siguieron como referencia los [criterios WCAG 2.2](https://www.w3.org/TR/WCAG22/), incluidos [contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) y [contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).

## Evidencias y conservación

Se inventariaron 321 artefactos de Fase 5.1 (255.506.749 bytes). Ninguno se movió, comprimió ni eliminó. La política de selección para Git y archivo independiente está en [AUDIT_ARTIFACTS_STRATEGY.md](AUDIT_ARTIFACTS_STRATEGY.md). Las nuevas auditorías automatizadas están bajo `reports/accessibility/`.

## Estado del repositorio

Trabajo realizado en `develop/v2-professional-edition`, sobre HEAD `f86de5b49210f3cdc0483c5586b17e30df50dbb1`. No se hizo staging, commit, push ni despliegue. La rama `main` y el tag académico permanecieron protegidos. Los cambios pendientes de Fase 5.1 se conservaron.

## Próximos pasos

Antes de declarar una evaluación de accesibilidad completa, ejecutar el protocolo manual de lector de pantalla, zoom nativo y revisión de estados indicado en los documentos de auditoría. La Fase 5.3 permanece pendiente de autorización.
