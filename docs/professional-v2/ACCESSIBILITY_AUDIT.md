# Auditoría de accesibilidad — Fase 5.2

## Alcance y metodología

Referencia: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), nivel AA. Esta revisión combina Lighthouse 13.7.0, axe-core 4.14.1 con `@axe-core/playwright` 4.14.1, pruebas de teclado y formularios con Playwright, inspección del árbol de accesibilidad de Chromium, comprobación de contraste y reflow en build estático. La integración axe sigue el patrón documentado por [Playwright](https://playwright.dev/docs/accessibility-testing). Los analizadores automáticos cubren solo parte de los requisitos y no sustituyen una auditoría humana.

Entorno del barrido: Windows 11 (build de host consignado en el benchmark 5.1), Node 24.12.0, `@playwright/test` 1.65.2, axe-core 4.14.1, Chromium descargado por Playwright. Preview estático propio en `127.0.0.1:4401`, tras build de producción; cuatro workers, cero reintentos. El barrido no accedió a dominios externos.

La prueba automatizada enumera 52 salidas HTML del build: las 51 rutas localizadas (17 por idioma) y el documento estático `404.html`. Para cada ruta se ejecutaron cuatro estados: preferencia fija clara, fija oscura y preferencia del sistema con `prefers-color-scheme` claro y oscuro. Son 208 análisis axe, más una aserción de cobertura de rutas. La ruta desconocida servida por hosting se verificó aparte en la suite funcional existente; el análisis axe usa el archivo estático 404 directamente.

Los tags axe seleccionados fueron `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa`. Se corrigieron los hallazgos sin excluir reglas. Además, cinco pruebas cubren estados interactivos: menú móvil con teclado, filtro aplicado, diálogo de galería abierto, los cinco pasos y resultado del configurador, espaciado de texto, y modo de colores forzados. Las pruebas existentes también comprueban `prefers-reduced-motion`, 404 real, idioma, tema, rutas sin JavaScript y reflow.

## Hallazgos y resolución

Los informes de Fase 5.1 contenían 48 JSON de matriz (8 rutas × 2 perfiles × 3 repeticiones). Las puntuaciones inferiores a 100 correspondían a:

| Ruta                           | Puntuación anterior | Auditoría fallida | Selector / evidencia                                                                                  |
| ------------------------------ | ------------------: | ----------------- | ----------------------------------------------------------------------------------------------------- |
| `/nosotros/`                   |                  96 | `color-contrast`  | `.about-cta .eyebrow`, texto de aviso del carácter ficticio; ratio 1,43:1 (`#f09a60` sobre `#d97732`) |
| `/servicios/puertas-ventanas/` |                  96 | `color-contrast`  | Mismo componente CTA compartido                                                                       |
| `/trabajos/`                   |                  98 | `heading-order`   | `article.project-card h3` inmediatamente después del H1                                               |

La condición se repitió en móvil y escritorio en las tres repeticiones de cada ruta. Las otras rutas de la matriz Lighthouse anterior puntuaron 100 en accesibilidad.

La inspección de los nodos de los mismos JSON reveló además `label-content-name-mismatch` en la marca y enlaces de Portfolio; el barrido ampliado con axe encontró el mismo patrón en las tarjetas de Inicio/Servicios y botones de galería. El inventario y los cambios específicos están en [ACCESSIBILITY_FINDINGS.md](ACCESSIBILITY_FINDINGS.md).

Correcciones: color semántico de eyebrow CTA usa `--color-on-accent` (ratio calculado 5,93:1 para `#101214` sobre `#d97732`); tarjetas de Portfolio usan `h2` contextual; marca obtiene su nombre del texto visible; se retiraron o completaron los `aria-label` redundantes y se conservó el texto alternativo de las imágenes.

## Lighthouse posterior

Tres ejecuciones Lighthouse por ruta y dispositivo; mismas rutas, versión 13.7.0, Chrome 158, build estático local y perfil predeterminado móvil/desktop utilizado en 5.1. Solo se solicitó la categoría de accesibilidad; se conservaron los 18 JSON originales bajo `reports/accessibility/lighthouse/after/`. Cada una de las tres ejecuciones dio 100:

| Ruta                                 | Dispositivo | Antes (mediana) | Después (r1/r2/r3; mediana) |
| ------------------------------------ | ----------- | --------------: | --------------------------- |
| Nosotros                             | Móvil       |              96 | 100 / 100 / 100; **100**    |
| Nosotros                             | Escritorio  |              96 | 100 / 100 / 100; **100**    |
| Ficha de servicio Puertas y ventanas | Móvil       |              96 | 100 / 100 / 100; **100**    |
| Ficha de servicio Puertas y ventanas | Escritorio  |              96 | 100 / 100 / 100; **100**    |
| Portfolio                            | Móvil       |              98 | 100 / 100 / 100; **100**    |
| Portfolio                            | Escritorio  |              98 | 100 / 100 / 100; **100**    |

Los valores de rendimiento de las mismas mediciones no se usan aquí para comparar performance: `--only-categories=accessibility` fue la finalidad de esta corrida. Las páginas no se desplegaron y mantienen `noindex, nofollow`.

## Contraste

Lighthouse/axe comprobó combinaciones renderizadas en ambos temas en las 52 páginas, cuatro estados por página. La corrección del CTA se contrastó también de forma explícita. Los ratios se calcularon con luminancia relativa sRGB: el par anterior fallaba ampliamente el mínimo de 4,5:1 para texto normal; el nuevo par da 5,93:1. Referencias: [contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) y [contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).

La inspección automática no garantiza que cada borde, estado, imagen con texto o componente visible en un entorno físico tenga contraste suficiente. La revisión manual de estados de hover/active y varios monitores queda como seguimiento.

## Teclado, formularios y árbol de accesibilidad

- Tab inicial revela el enlace de salto; Enter enfoca `main`.
- En viewport móvil, Space abre el menú, Tab entra en la navegación y Escape cierra y devuelve el foco al botón.
- La galería abre con Enter, Escape cierra el `dialog` nativo y restaura foco al activador.
- El configurador se analizó mediante axe en los pasos 1–5, confirmación y contenido de éxito; se mantienen pruebas existentes de errores, foco, edición y reinicio.
- La barra de herramientas del portfolio conserva `aria-pressed` y su contador en estado `status`.
- Se comprobó un estado de `prefers-reduced-motion`, 320 px CSS con espaciado de texto personalizado y modo `forced-colors` representativo.
- El árbol de accesibilidad Chromium mostró `banner`, navegación nombrada, `main`, `contentinfo`, `h1`, progreso de pasos, lista, `fieldset`/`legend`, radios con etiqueta y los tres botones de tema con `pressed`.

La comprobación de árbol se realizó con Chromium DevTools y es evidencia complementaria, no una prueba con lector de pantalla.

## Responsive y ampliación

Las pruebas existentes recorren ocho rutas representativas en anchuras de 320, 390, 768, 1024, 1440 y 1920 píxeles CSS, sin desbordamiento horizontal en la ejecución registrada. El configurador y el portfolio ya tenían verificaciones de reflow y contenido con tamaño CSS de texto al 200 %; la auditoría agregó espaciado de texto a 320 px.

La modificación de `font-size` en Playwright es una simulación de ampliación de texto. No equivale al zoom real de navegador a 200 % o 400 %; esos niveles deben verificarse manualmente desde la interfaz del navegador. La condición WCAG de reflow se evaluó con anchura de viewport de 320 píxeles CSS y comprobación de overflow para la selección de rutas, no con todos los componentes a zoom físico.

## Lector de pantalla y limitaciones

Windows Narrator está presente en el sistema, pero no se pudo observar ni verificar la locución desde este entorno de automatización. NVDA no está instalado. No se inició ni instaló software de asistencia. Por tanto, **no se declara una prueba real de lector de pantalla**. El protocolo para que la desarrolladora realice la prueba manual está en [ASSISTIVE_TECHNOLOGY_TEST_PLAN.md](ASSISTIVE_TECHNOLOGY_TEST_PLAN.md).

Esta auditoría no es una certificación ni una declaración de conformidad WCAG 2.2 AA. Quedan pendientes lectores de pantalla reales, revisión humana completa, pruebas de zoom del navegador y auditorías manuales por estados/páginas.
