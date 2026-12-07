# Fase 5.3.1 — Copywriting corporativo y revisión editorial

## Resumen

Se revisó el contenido editorial de METÁLICAS JOBIE 2.0 en español, gallego e inglés para reducir el lenguaje técnico de demostración y dar prioridad a las necesidades de diseño metálico, los materiales, los acabados y la integración en el espacio. No se modificó la arquitectura ni la lógica de negocio. La fase no inventa una empresa operativa ni presenta los conceptos del portfolio como obras ejecutadas.

## Estado inicial

El lenguaje de demo, simulación y carácter conceptual aparecía repetido en titulares, llamadas, pies de imagen y varias secciones de la misma página. Esto interrumpía la lectura y hacía que la web describiese su implementación en vez de presentar el contenido al visitante. La transparencia seguía siendo necesaria en portfolio, configurador y contexto general.

## Cambios por página

- **Inicio:** se mantiene «Damos forma al metal» y la propuesta editorial; se retiró la nota redundante del hero. Una única aclaración permanece al final, en el pie.
- **Nosotros:** textos orientados a filosofía, precisión, diseño, materiales y funcionalidad, sin atribuir historia ni capacidades empresariales.
- **Servicios y fichas:** las cuatro categorías explican soluciones, aplicaciones y decisiones de diseño con formulaciones prudentes. Se conserva la imagen de soldadura del hero.
- **Portfolio y proyectos:** se reescribieron introducciones, descripciones, objetivos, aplicaciones y metadatos. Las visualizaciones siguen identificadas como propuestas y no como trabajos ejecutados, con menos etiquetas repetidas.
- **Configurador:** títulos, pasos, instrucciones, opciones, errores y estados ahora suenan como una solicitud de presupuesto. Se conserva la advertencia previa a los datos de contacto y el resultado veraz de que nada fue enviado o recibido.
- **Contacto y Legal:** no se modificaron sus cuerpos, textos propios, datos ni comportamiento. `ContactPage.astro` y `contact-legal.ts` siguen sin cambios; el pie compartido fue ajustado para quitar una advertencia duplicada común.
- **Navegación y metadatos:** se pulieron etiquetas y descripciones editoriales, sin cambiar canonical, robots, sitemap ni `noindex`.

## Ejemplos antes y después

- Inicio, descripción SEO: «una identidad industrial contemporánea para un proyecto demostrativo» → «Diseño y soluciones en metal para espacios contemporáneos. Puertas, ventanas, estructuras, escaleras y fabricación a medida».
- Nosotros, introducción: «es un proyecto ficticio que explora una manera contemporánea de contar…» → «reúne una mirada contemporánea sobre el diseño metálico, donde la forma y la función se piensan como parte de un mismo conjunto».
- Portfolio, aviso: «Proyectos conceptuales · Ilustraciones demostrativas» → «Propuestas de diseño ilustradas con imágenes generadas mediante IA; no representan obras ejecutadas».
- Configurador: «Completar simulación» → «Revisar solicitud»; «La simulación se ha completado…» → «La revisión ha terminado. No se ha enviado ni recibido ninguna solicitud».

Ver `COPY_AUDIT.md` para los cambios por idioma y los criterios usados; `EDITORIAL_STYLE_GUIDE.md` recoge la voz y las reglas para contenido futuro.

## Transparencia y límites

Se conserva una identificación general académica/de portfolio, la distinción de propuestas visuales frente a obras ejecutadas, la procedencia conceptual de las imágenes y la explicación de privacidad del configurador. No se afirman servicios comerciales activos, precios, futuras comunicaciones, clientes ni experiencia. El sitio mantiene la política `noindex`.

La página de Contacto se mantiene sin cambios en su contenido y comportamiento. La información legal no se reescribió. Los textos legales siguen siendo informativos y no constituyen revisión jurídica profesional.

## Internacionalización

Se revisó ES, GL y EN con equivalencia semántica y tono natural, no mediante sustitución literal palabra por palabra. La revisión técnica no reemplaza la revisión lingüística humana, que sigue pendiente antes de publicar.

## Validaciones

| Comprobación         | Resultado                                                                     |
| -------------------- | ----------------------------------------------------------------------------- |
| Astro Check          | 114 archivos; 0 errores, avisos o indicaciones                                |
| ESLint               | Aprobado                                                                      |
| Prettier             | Aprobado                                                                      |
| Vitest               | 40/40                                                                         |
| Build Astro          | 52 páginas estáticas                                                          |
| Playwright funcional | Chromium 47/47; Firefox 47/47; WebKit 47/47                                   |
| Axe                  | 214/214 casos aprobados en la matriz configurada                              |
| `git diff --check`   | Aprobado; avisos de conversión de LF/CRLF de Git no son errores de whitespace |

Lighthouse representativo sobre Inicio, preview local de producción, escritorio, una ejecución: Accessibility 100, Best Practices 100, SEO 66 por el `noindex` deliberado. La herramienta conectada no ofrece categoría Lighthouse Performance. Un trace local de una carga registró LCP de laboratorio 116 ms y CLS 0 con CPU 1× y sin throttling de red; CrUX no dispone de datos para esta ruta. El trace estimó 150,7 kB potencialmente ahorrables en entrega de imágenes, sin ahorro estimado de LCP; no se cambió la entrega de imágenes en una fase editorial ni se presenta esta lectura única como medición representativa de producción.

La revisión visual utiliza una selección de capturas a escritorio y móvil en ambos temas, no todas las rutas/temas/resoluciones posibles. No equivale a certificación WCAG ni a revisión lingüística o legal profesional.

## Evidencias visuales

`docs/professional-v2/screenshots/phase-5-3-1/`:

- `home-desktop-light.png`
- `home-mobile-dark.png`
- `about-desktop-dark.png`
- `services-desktop-light.png`
- `services-mobile-dark.png`
- `service-detail-mobile-light.png`
- `portfolio-desktop-dark.png`
- `project-desktop-light.png`
- `quote-desktop-dark.png`
- `quote-mobile-light.png`
- `contact-desktop-light-unchanged.png`

Capturas de página completa, con viewport de 1440 × 1000 para escritorio y 390 × 844 para móvil, DPR 1. Se cargaron imágenes diferidas antes de capturar. La captura de Contacto sirve para documentar que su cuerpo se preservó; el pie compartido presenta la deduplicación descrita arriba.

## Git y cambios preservados

Rama `develop/v2-professional-edition`; HEAD de partida y final esperado `8c07e8b6696e42ecb1b61afa0dd7a7094a14227a`. Sin staging ni commit. Los cambios pendientes de Fase 5.3, `debug.log`, informes brutos y el archivo anómalo de raíz se preservan. `main` y el tag académico se verificaron durante la fase y permanecen intactos.

## Preparación para Fase 5.4

El contenido editorial puede servir de baseline para la comparación, una vez se autorice Fase 5.4. Antes de publicación aún hacen falta revisión humana de traducciones, revisión legal, confirmación de derechos y las condiciones de lanzamiento que figuran en `RELEASE_READINESS.md`. Esta fase no inició la comparativa ni modificó la versión académica.
