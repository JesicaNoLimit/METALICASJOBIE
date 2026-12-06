# Informe de Fase 4.6 — Contacto, transparencia e información legal

**Estado:** implementación local completada en `develop/v2-professional-edition`.

## 1. Resumen ejecutivo

Las rutas provisionales de Contacto y Legal se sustituyeron por páginas editoriales localizadas en español, gallego e inglés. Contacto presenta el configurador existente como único flujo de solicitud, sus cinco pasos, límites de la demostración, navegación contextual y seis preguntas frecuentes nativas. Legal ofrece información técnica provisional sobre la naturaleza del proyecto, el configurador, el almacenamiento, las solicitudes de red, los recursos, los límites del contenido y las revisiones previas a publicación.

No se añadieron datos de contacto, empresa receptora, segundo formulario, backend, cookies, analítica, mapas, WhatsApp, Formspree ni envíos reales. Las rutas siguen `noindex, nofollow`; no se añadió dominio ni datos estructurados de empresa operativa.

## 2. Páginas y rutas

| Página                         | Español      | Gallego         | Inglés         |
| ------------------------------ | ------------ | --------------- | -------------- |
| Contacto                       | `/contacto/` | `/gl/contacto/` | `/en/contact/` |
| Información legal y privacidad | `/legal/`    | `/gl/legal/`    | `/en/legal/`   |

Contacto ofrece enlaces locales a Servicios, Portfolio, Nosotros, Presupuesto y Legal. La CTA principal conduce a la ruta localizada de presupuesto. Las preguntas frecuentes usan `<details>/<summary>` nativos y pueden operarse con teclado. No existe formulario adicional.

Legal se organiza con un índice enlazado a siete secciones: naturaleza, datos del configurador, preferencias del navegador, red y hosting, autoría/recursos, límites y revisión pendiente. Explica que el texto es provisional y no certifica cumplimiento.

## 3. Componentes y archivos

- `src/components/ContactPage.astro`: hero editorial, flujo de cinco pasos, transparencia, navegación contextual y FAQ.
- `src/components/LegalPage.astro`: hero, nota de revisión, índice y secciones informativas.
- `src/i18n/contact-legal.ts`: contenido ES/GL/EN.
- `src/i18n/contact-legal.test.ts`: consistencia de claves y estructura.
- Rutas localizadas existentes de `src/pages/**/contacto`, `contact`, `legal` ahora renderizan las nuevas páginas.
- `src/styles/global.css`: diseño editorial, estados de FAQ, índice legal y reflow.
- `e2e/contact-legal.spec.ts`: rutas, teclado, enlaces, privacidad, capturas y reflow.
- Las pruebas E2E existentes `portfolio.spec.ts` y `quote.spec.ts` se ajustaron para usar el `baseURL` del proyecto Playwright, sin depender de puertos fijados en la prueba. `playwright.config.ts` declara el mismo origen en el proyecto Chromium.

La ampliación de texto al 200 % descubrió desbordamiento de palabras en la lista de pasos de Contacto. Se añadió ajuste de texto seguro y se volvió a probar a 390, 768 y 1920 px.

## 4. Auditoría técnica de privacidad

Resultado detallado: [PRIVACY_TECHNICAL_AUDIT.md](PRIVACY_TECHNICAL_AUDIT.md).

- `localStorage`: exclusivamente `jobie-theme-preference` para sistema/claro/oscuro. Al completar el flujo con valores ficticios y elegir oscuro, E2E confirmó esa única clave y valor.
- `sessionStorage`: vacío; sin uso en código.
- Cookies: sin creación ni lectura en la aplicación; `document.cookie` vacío en el browser context probado.
- IndexedDB: sin uso en código; sin bases en el contexto Chromium consultado.
- Datos del wizard: estado de la isla en memoria; no se escriben los campos del formulario en URL ni almacenamiento persistente. El reset y éxito limpian el borrador. No se afirma que un navegador no pueda restaurar temporalmente una página desde su caché de navegación.
- Transporte: `DemoQuoteTransport` no hace HTTP, no guarda el payload ni registra datos personales en consola.
- Recursos: fuentes tipográficas y gráficos se sirven desde archivos locales del proyecto.
- Analítica/telemetría: no se encontraron SDKs o integraciones en la aplicación inspeccionada.
- Requests del browser: durante los recorridos E2E en preview local, se observaron recursos al mismo origen y **cero peticiones a orígenes externos**.

La navegación al sitio requiere requests HTTP al host que lo sirva. El proveedor de producción no está elegido ni desplegado; sus logs, tratamientos técnicos, cookies de hosting, subprocesadores y retención no se han verificado y no se atribuyen aquí como comportamiento confirmado.

## 5. Resultados de validación

| Comprobación                                                       | Resultado                                |
| ------------------------------------------------------------------ | ---------------------------------------- |
| Astro Check/typecheck                                              | 104 archivos; 0 errores, avisos o pistas |
| ESLint                                                             | Correcto                                 |
| Prettier `--check`                                                 | Correcto                                 |
| Vitest                                                             | 39/39 aprobadas                          |
| Playwright funcional/regresión, sin reemplazar capturas históricas | 38/38 aprobadas                          |
| E2E de capturas de Fase 4.6                                        | 1/1 aprobada                             |
| E2E distintas ejecutadas en esta fase                              | 39 aprobadas                             |
| Build Astro                                                        | Correcto; 52 páginas estáticas           |

Se verificaron los tres idiomas, rutas equivalentes, H1/meta/robots, CTA, siete apartados legales, seis FAQs, interacción FAQ por teclado, enlaces internos, ausencia de `tel:`/`mailto:`/Maps/WhatsApp/Formspree, peticiones externas, almacenamiento en el flujo, temas y reflow con texto al 200 %. Lighthouse no se ejecutó. No se declara conformidad WCAG completa.

## 6. Evidencias visuales

Cuatro capturas full-page bajo `screenshots/phase-4-6/`:

- `contact-desktop-light.png` — contacto, escritorio 1920 px, tema claro, FAQ abierta.
- `contact-mobile-dark.png` — contacto en gallego, móvil 390 px, tema oscuro.
- `privacy-tablet-light.png` — legal/privacidad, tablet 768 px, tema claro.
- `legal-desktop-dark.png` — legal en inglés, escritorio 1920 px, tema oscuro.

Se inspeccionaron visualmente las capturas desktop de Contacto y tablet de privacidad/legal. El contenido tiene jerarquía clara, índice útil y contraste consistente con los temas existentes.

## 7. Revisión profesional y lingüística pendiente

El texto legal es un borrador informativo ajustado a comportamiento local; no es una opinión legal ni prueba de cumplimiento. Antes de publicar se deben confirmar, según corresponda, responsable, dominio, proveedor y registros de hosting, tratamientos adicionales, derechos y créditos, y revisión legal aplicable. No se inventaron datos personales o de empresa para cubrir campos pendientes. Las traducciones gallegas e inglesas requieren revisión humana, también en las secciones informativas.

## 8. Git y procesos

- Rama: `develop/v2-professional-edition`.
- HEAD inicial/final: `5dfa6fa57d2b64258a9e1301c309225d2db7c153`.
- `main`: `3791d7539718d845e8b2e71bec478f4718352030`.
- `v1.0.0-academic`: `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- `docs/academic-v1/`: sin cambios.
- Se preservaron todos los cambios heredados; no se crearon commits, merges ni push. El archivo anómalo de raíz no se modificó.
- Se usó un preview local propio en `127.0.0.1:4326`, sesión de comando 25463. Se detuvo exclusivamente esa sesión al cerrar la validación. El servidor previo de 4321 no se detuvo ni recibió señales.
- La configuración temporal `playwright.phase-4-6.config.ts` se retiró al cierre.

## 9. Próxima fase propuesta

Fase 4.7 puede abordar los pendientes de acabado y revisión que se autoricen. Antes de cualquier publicación deben resolverse las condiciones de la sección 7. No se inició trabajo de Fase 4.7.
