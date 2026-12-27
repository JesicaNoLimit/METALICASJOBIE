# Decisiones, alternativas y asuntos pendientes

## Decisiones añadidas — Fase 5.3 (2026-12-07)

- Mantener previews funcionales y axe en puerto unico `4397`; usar build estatico aislado en las suites. CI separa calidad/build, matriz funcional de tres motores y axe Chromium.
- Fijar `actions/checkout` y `actions/setup-node` por SHA completa, reducir permisos del workflow y desactivar persistencia de credenciales de checkout.
- Anadir `npm audit --audit-level=high` al job de calidad; no autoactualizar dependencias.
- La comprobacion E2E de imagenes fuerza `loading=eager` unicamente en el test para verificar carga de todas las imagenes sin confundir lazy diferido con fallo.
- El hero general de Servicios usa `service-repair-fabrication`; Nosotros conserva su imagen editorial. Son recursos semanticos distintos, ambos locales.
- No configurar CSP/HSTS hasta identificar scripts inline y dominio HTTPS; preparar CSP Report-Only con hashes calculados para el build como proximo control de publicacion.
- No hacer commit adicional en Fase 5.3 hasta autorizacion expresa.

## Fase 4.7.1 — integración

- **Continuar el `noindex` y no poblar el sitemap con URLs públicas** hasta que haya dominio, contenido, traducciones y revisión legal aprobados. Comprobado: robots permite el rastreo, pero las páginas llevan `noindex, nofollow`; sitemap genera un `urlset` vacío porque no hay rutas indexables habilitadas ni dominio.
- **Degradación móvil sin JavaScript:** exponer navegación principal y enlaces locales de idioma como HTML; mostrar que el tema sigue la preferencia del sistema; ocultar selectores que dependen de JavaScript. Portfolio permanece completo sin filtrar y el configurador explica su requisito de JavaScript.
- **Servidor E2E:** utilizar preview local con puerto estricto 4397 y `reuseExistingServer: false`; no reutilizar procesos anteriores cuya propiedad/commandline no pudo comprobarse.
- **Imágenes:** `IMAGE_PRODUCTION_MANIFEST.md` es el inventario consolidado y deduplicado para la Fase 4.7.2. Las solicitudes de imagen de servicio reutilizan conceptualmente portadas del portfolio; no se producen assets en 4.7.1.
- **Sin consolidar historia:** los cambios acumulados siguen sin commit. `GIT_CONSOLIDATION_PLAN.md` propone grupos y excluye `debug.log` y el archivo anómalo; no hubo staging ni cambio de historial.

## Decisiones añadidas — Fase 4.3

- Nosotros y Servicios son páginas editoriales de demostración. No afirman actividad, experiencia, instalaciones, certificaciones, garantías ni capacidad productiva reales.
- Las cuatro familias de servicios se gestionan como doce entradas traducidas en Astro Content Collections. Los IDs estables no dependen de idioma; una ficha solo se genera si `published: true` y supera el schema.
- Se utilizan las ilustraciones SVG de servicio existentes como placeholders originales; no se incorporan fotografías sin derechos aprobados.
- Los enlaces contextuales de presupuesto aceptan únicamente `serviceId` publicado. El asistente sigue pendiente y no se envía ni persiste información personal.
- Fichas y metadatos de demostración permanecen `noindex, nofollow`; no se asigna dominio público ni datos estructurados de empresa operativa.
- El selector de idioma en una ficha enlaza la entrada con el mismo `serviceId` en las otras dos lenguas.

Gallego e inglés requieren revisión humana. Derechos/origen de imágenes, dominio, legal y aprobación final del copy continúan pendientes.

## Decisiones añadidas — Fase 4.2

- La portada ya no expone el muestrario de tokens: `FoundationPage.astro` se conserva como componente de referencia interno sin ruta ni enlace de navegación.
- El lockup es un isotipo SVG MJ original y nombre en HTML. La identidad puede usar monocromo; no se usan marcas de terceros.
- Las cuatro categorías se leen de Content Collections traducidas por locale e identificadas con IDs estables. Su texto es conceptual, heredado como categorías y no equivale a actividad real.
- El portfolio mantiene un estado vacío de primera clase; no se crean proyectos de muestra ni fichas dinámicas no autorizadas.
- El portfolio y demás contenido incompleto continúan no indexables. Sin dominio aprobado no se emiten canonical ni hreflang absolutos.
- Se conserva la ilustración conceptual SVG mientras derechos de fotografía/recursos académicos no estén confirmados. No se conectan fuentes remotas ni se añaden librerías de imagen/animación.
- La escala tipográfica en móviles permite quiebres de palabras extensas y el bloque de valores refluye para evitar desbordamiento al ampliar texto.
- Las traducciones gallegas e inglesas y el contenido legal requieren revisión humana antes de considerar publicación.

## Pendientes tras Fase 4.2

Derechos y origen de futuras imágenes, revisión humana GL/EN, contenido final del negocio ficticio y revisión legal siguen sin aprobación. Lighthouse no se midió en esta fase. La ruta de Servicios continúa como placeholder; los enlaces de categoría llevan allí hasta que una fase posterior defina destinos por servicio. Fase 4.3 no iniciada.

## 1. Decisiones técnicas recomendadas

| ID   | Recomendación                                           | Alternativa                    | Motivo / estado                                                                                                                                    |
| ---- | ------------------------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-01 | Astro 7 prerenderizado                                  | HTML plano; Next.js SSR        | Aprobado e implementado en salida estática; V2 sigue sin runtime servidor.                                                                         |
| D-02 | Node 24.12.0 local/CI en Fase 3                         | Node 26.13.1 LTS               | Versión local comprobada; cumple Node ≥22.23.4 de Astro 7. Node 26 queda pospuesto hasta verificarlo en entorno local y CI.                        |
| D-03 | TypeScript 6.0.3 mientras toolchain dependa API clásica | TypeScript 7.0.2 estable       | TypeScript 7.0 está publicado pero la API de herramientas embebidas y typescript-eslint hacen recomendable 6.0 por ahora. Revaluar TS 7.1 estable. |
| D-04 | Tailwind CSS 4.3.5 mediante `@tailwindcss/vite`         | CSS Modules/nativo; Tailwind 3 | Integrado con tokens; target propuesto son navegadores modernos.                                                                                   |
| D-05 | Zod 4.6.7 para payload/contenido                        | Validaciones artesanales       | Instalado; content schema usa `astro/zod` y payload de presupuesto usa Zod directamente.                                                           |
| D-06 | React 19.3 / integración Astro disponible               | Wizard JavaScript nativo       | Integración instalada para una futura isla; no se ha construido el wizard en Fase 3.                                                               |
| D-07 | Content Collections desde Git                           | CMS/DB                         | Colecciones locales tipadas para servicio, categoría y proyecto; sin CMS/DB.                                                                       |
| D-08 | Demo transport sin red                                  | API/proveedor real             | Contrato y adaptador simulados instalados; no existe envío real.                                                                                   |
| D-09 | Vercel candidato con salida estática                    | GitHub Pages/Cloudflare Pages  | Alojamiento previsto; cuenta, dominio, configuración y deploy siguen pendientes y fuera de esta fase.                                              |
| D-10 | Inter + Space Grotesk local                             | Google Fonts remoto/sistema    | Paquetes locales con licencia SIL OFL 1.1 comprobada; derechos de imágenes siguen pendientes.                                                      |

## 2. Decisiones de producto pendientes

### Aprobadas para la Fase 3 (2026-12-05)

- METÁLICAS JOBIE es una empresa ficticia de demostración; se conserva el nombre sin atribuirle actividad real.
- Locales `es`, `gl`, `en`; español sin prefijo y gallego/inglés con `/gl/` y `/en/`.
- Sitio estático por defecto, sin backend, base de datos, CMS ni autenticación inicial.
- Presupuestos con adaptador simulado, sin tráfico externo, envíos reales ni endpoint académico de Formspree.
- No publicar teléfonos, direcciones ni datos empresariales sin verificar.
- No reutilizar imágenes originales hasta confirmar derechos de uso; los activos de V1 permanecen fuera del nuevo sitio.
- Vercel es alojamiento previsto, no autorizado para despliegue en esta fase.
- Dirección Industrial Editorial Premium, con modo claro, oscuro y preferencia del sistema.
- Node local/CI se fija en `24.12.0` durante esta fase porque es la versión disponible en el entorno y satisface el mínimo de Astro 7. La recomendación anterior de Node `26.13.1` queda pospuesta hasta disponer de esa versión en local y volver a verificar la cadena de herramientas; no se cambia el runtime global del equipo.

### Continúan pendientes

- Evidencia/licencia y autorización específica para cualquier fotografía, render o imagen que se pretenda publicar. No se incluyen imágenes empresariales de V1 por defecto.
- Revisión lingüística humana de los textos gallegos e ingleses antes de presentarlos como traducciones finales.
- Dominio público y URL oficial para canonical, hreflang absoluto y sitemap de producción.
- Cualquier dato de contacto, teléfono, dirección, correo u otra afirmación empresarial verificable.
- Cualquier permiso para presentar trabajos como proyectos reales, junto con créditos y pruebas de autoría.
- Cualquier conexión futura para recepción real de solicitudes y sus condiciones de privacidad, seguridad y retención.
- Revisión final de compatibilidad de las dependencias y políticas de actualización en cada fase; las versiones no deben actualizarse automáticamente sin validar peer dependencies y build.

- Confirmar derechos/licencia/autoría de cada imagen que se desee incorporar; ninguna imagen académica se carga en la V2.
- Designar revisores humanos competentes para gallego e inglés, y revisión del contenido legal demostrativo.
- Facilitar dominio/origen público aprobado para canonical, hreflang, sitemap y configuración de Vercel.
- Confirmar si el logo/activo de marca original puede evolucionar y qué créditos colaborativos deben acompañarlo; el nombre METÁLICAS JOBIE sí se conserva.
- Aprobar texto legal y cualquier dato de contacto antes de publicarlos. No usar teléfono/dirección/datos no verificados.
- Cualquier transporte real de solicitudes exige una decisión futura explícita sobre proveedor, destinatario, consentimiento, privacidad, retención, anti-spam y responsable.
- Confirmar cuenta/plan de Vercel y autorizar despliegue en una fase separada; el plan de alojamiento no implica autorización para publicar.
- Aprobar un proyecto conceptual gráfico propio o adquirir/autorizar activos visuales para los primeros casos demo.

## 3. Riesgos y dependencias

- **Derechos de imágenes:** no reutilizar hasta confirmación; es el principal bloqueo visual.
- **Veracidad:** sin respuestas, portfolio/empresa deben seguir marcados demo y evitar claims que puedan confundir.
- **Traducciones:** tres idiomas multiplican la carga de revisión y pueden bloquear hreflang/sitemap.
- **Versiones recientes:** Astro 7.4, Tailwind 4 y TypeScript 6 están fijados exactos y build/check han pasado; actualizar únicamente con nueva validación de peer dependencies.
- **TypeScript 7:** latest stable no equivale a mejor integración; mantener 6 hasta soporte confirmado de Astro y lint.
- **Accesibilidad de wizard/gallery:** necesita E2E y prueba manual, especialmente foco, regiones live y móvil.
- **Presupuesto/PII:** cualquier conexión futura cambia superficie técnica, privacidad y seguridad; queda bloqueada sin autorización independiente.
- **Vercel/CI:** dependencias de plataforma, cuenta, dominio y builds externos se revisan; Fase 3 no los conecta ni despliega automáticamente.
- **Objetivos de Lighthouse:** objetivos exigentes y no garantizables por stack; el contenido, fuentes e imágenes pueden alterar scores.

## 4. Decisiones que no se toman en esta fase

No se declara empresa real, se elige dominio, se aprueba imagen concreta, se contrata proveedor, se crea cuenta, se publica contenido externo, se envía presupuesto, se elige base de datos/CMS, ni se autorizan merge/tag/deploy.

## 5. Fuentes técnicas consultadas (2026-12-05)

- [Astro 7.4 release notes](https://astro.build/blog/astro-740/), [Astro install requirements](https://docs.astro.build/en/install-and-setup/).
- [Node release status](https://nodejs.org/en/about/previous-releases), [Node 26 support in Vercel](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel).
- [TypeScript 7 announcement/API transition](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/), [typescript-eslint supported versions](https://typescript-eslint.io/users/dependency-versions/).
- [Astro i18n routing](https://docs.astro.build/en/guides/internationalization/), [Content Collections](https://docs.astro.build/en/guides/content-collections/).
- [Tailwind Astro integration](https://tailwindcss.com/docs/installation/framework-guides/astro), [Tailwind browser compatibility](https://tailwindcss.com/docs/compatibility).
- [React versions](https://react.dev/versions), [Zod npm package](https://www.npmjs.com/package/zod), [Vitest npm package](https://www.npmjs.com/package/vitest), [Playwright Test npm package](https://www.npmjs.com/package/@playwright/test).
- [ESLint npm package](https://www.npmjs.com/package/eslint), [typescript-eslint npm package](https://www.npmjs.com/package/typescript-eslint), [Prettier install docs](https://prettier.io/docs/install/).
- [Space Grotesk OFL](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/OFL.txt), [Inter license](https://github.com/rsms/inter/blob/master/LICENSE.txt).

## Decisiones añadidas — Fase 4.1 (2026-12-05)

- El mapa de rutas por `PageId` y locale vive en `src/i18n/routes.ts`. La navegación de idioma usa equivalencias explícitas; una ruta no reconocida conduce a la home del idioma elegido con aviso.
- Toda página nueva mantiene `noindex, nofollow` hasta aprobar el contenido y traducciones. Solo páginas explícitamente aprobadas se podrán incluir en el sitemap; ahora la lista es vacía.
- Canonical, hreflang, x-default y `og:url` solo se producen con `PUBLIC_SITE_URL` aprobada y válida. No se asigna un dominio predeterminado.
- 404 es un único archivo estático en español. En un 404 desconocido, el selector informa que el cambio conduce a la home del idioma. La respuesta/localización de cada hosting queda pendiente de verificación.
- El menú móvil se implementa como disclosure no modal, sin focus trap, con cierre por Escape, retorno del foco al botón y cierre al activar enlaces.
- Se desactiva la barra de desarrollo de Astro en la configuración compartida para no superponer herramientas sobre vistas locales ni evidencias visuales.
- Las traducciones añadidas de gallego e inglés son provisionales. La revisión humana continúa pendiente; el texto legal no es asesoramiento ni aviso legal final.

### Pendientes de producto y publicación

Siguen sin aprobarse dominio, textos empresariales definitivos, datos de contacto, derechos de imágenes, presentación de proyectos como trabajos reales, revisión legal y revisión lingüística humana. No se ha habilitado recepción real de solicitudes ni despliegue.

## Decisiones de Fase 4.4 — Portfolio conceptual

- Se autoriza una colección de seis conceptos de diseño, con texto visible en cada ficha que aclara que no representa una obra realizada. No se admiten clientes, localizaciones, fechas, resultados, certificaciones, garantías ni claims de ingeniería no verificados.
- Las entradas se definen en Astro Content Collections, con ID estable compartido, slugs traducidos únicos y relación validada con categoría/servicio en ES/GL/EN. No se publican borradores.
- classification conceptual exige status demo, ilustraciones locales marcadas como demostrativas y SEO noindex. classification verificado exige estado, evidencia y derechos aprobados; no se usa en la colección inicial.
- Los filtros se implementan con HTML estático y mejora progresiva, IDs estables y URL compartible; no se añade React. La ampliación de imagen usa dialog nativo, sin dependencia nueva.
- Los CTA de concepto pasan solo IDs de servicio/proyecto validados en query string; no se incluyen datos personales ni se inicia envío.
- Los 18 gráficos son SVG originales del repositorio. Prompts de generación futuros están documentados; no se descargan imágenes ni se reutiliza V1.
- Se conservan noindex, nofollow, sitemap indexable vacío y ausencia de dominio público hasta aprobación.

Continúan pendientes la revisión humana de traducciones gallega e inglesa, la aprobación de cualquier imagen de sustitución, el dominio y cualquier decisión de publicar proyectos como trabajos verificados. La fase no autoriza el asistente de presupuestos completo.

## Decisiones añadidas — Fase 4.5

- El configurador es una isla React limitada a las páginas estáticas de presupuesto; no se introduce una biblioteca de formularios o estado.
- Zod es la fuente de verdad para normalización y validación por paso y del payload completo. El estado se centraliza con reducer y no se persiste.
- Los identificadores de entrada admitidos son `serviceId` y `projectId`, verificados contra colecciones publicadas y relaciones de contenido. Los parámetros inválidos se ignoran con fallback seguro.
- Cambiar idioma con respuestas en curso muestra confirmación; aceptar descarta el borrador por navegación, cancelar lo conserva. No se usa almacenamiento del navegador para evitar pérdida silenciosa o persistencia de datos personales.
- Solo existe transporte simulado local, incluyendo salida de error determinista para validación. Ningún endpoint, proveedor de correo o Formspree se utiliza; no se calculan precios.
- Se autoriza solicitar datos ficticios únicamente para demostrar el flujo. La UI aclara repetidamente el carácter simulado y requiere aceptar que la solicitud no será enviada.

Pendiente: revisión humana de traducciones GL/EN, accesibilidad con tecnologías de asistencia y cualquier futuro cambio que conecte un proveedor real, almacene solicitudes o recoja datos reales exige aprobación independiente.

## Decisiones añadidas — Fase 4.7.2

- La fuente original se mantiene en `image-sources/originals/`, excluida del árbol público. Solo AVIF/WebP derivados se publican desde `public/images/optimized/`.
- Las imágenes se asignan por contenido visual inspeccionado, no por el número previsto en un manifiesto de generación. La ausencia de `04.png` queda explícita; no se crea reemplazo ni se inventa una clasificación.
- Se utiliza Sharp ya presente en el árbol instalado, sin añadir dependencia directa. El proceso de reescritura es reproducible mediante un script local y un script de inventario.
- Los derechos de salida generada por IA siguen pendientes de comprobación. `provenanceRef` identifica el archivo/fecha, pero no representa concesión de derechos.
- Se aceptan como conceptos las imágenes etiquetadas; las imágenes 11, 15, 19 y 20 se conservan sin uso para evitar redundancia o ruptura de coherencia.
- El detalle de arquitectura responsive, outputs y pesos se fija en `IMAGE_OPTIMIZATION_REPORT.md`; los resultados no se expresan como transferencia Lighthouse.

## Decisiones añadidas — Fase 4.6

- Contacto es una página informativa que dirige al configurador como única interacción; no se crea formulario/contacto separado ni canales ficticios.
- FAQ se implementan con `<details>/<summary>` nativos y teclado del navegador.
- Las páginas Legal son un borrador técnico, no certificación normativa. Explican solo el comportamiento confirmado del build local y distinguen datos en memoria, preferencia de tema en `localStorage`, actividad del navegador y posibles registros del hosting futuro.
- No se afirma que la aplicación esté exenta de obligaciones; la publicación queda condicionada a revisar responsable, hosting, dominio, tratamientos, propiedad intelectual, legalidad y traducciones humanas.
- No se añaden consentimiento decorativo, cookies, rastreadores, analítica, mapas, WhatsApp ni proveedor de formularios.

# Decisiones de Fase 4.7.3

- Reutilizar `about-material-study` (original 02) en el hero de la página general de Servicios: los perfiles, placas y acabados visibles guardan relación directa con el contenido. No duplicar el archivo ni añadir una fotografía.
- Separar el eyebrow de recomendaciones de proyectos del H2, y separar la pregunta de primer paso del legend del conjunto de opciones. Los tres idiomas mantienen la distinción.
- Validar E2E contra preview estático aislado. No correr la suite y la generación de capturas simultáneamente porque comparten directorios temporales de Playwright.
- La zona vertical generosa entre el hero y el listado de Servicios queda observada, no modificada, pendiente de evaluación en QA visual.

## Decisiones añadidas — Fase 5.1 (2026-12-07)

- Lighthouse se ejecuta localmente contra el build estático; no usar el servidor de desarrollo para afirmar métricas de producción.
- Se reporta Lighthouse 13.7.0/Chrome 158 con mediana de tres ejecuciones, guardando HTML/JSON crudo. La comparación con la V1 aún no se considera equivalente.
- Se precargan solo los dos WOFF2 latinos locales ya usados por la app para evitar el layout shift de texto confirmado por traza; no hay proveedor tipográfico externo.
- El hero de ficha de servicio usa eager + `fetchpriority=high`; tarjetas secundarias lazy y solo la primera tarjeta del catálogo eager.
- Se acepta SEO Lighthouse 66 durante prepublicación porque todas las rutas conservan `noindex, nofollow`; no se alteró indexación para elevar la métrica.
- TBT es laboratorio, no INP. Sin datos reales representativos no se declaran Core Web Vitals de campo.
- El preview local informa `Cache-Control: no-cache` y no comprime. Caché immutable/Brotli/Gzip quedan para el alojamiento, sin atribuirlos a Vercel.

## Decisiones anadidas - Fase 5.2 (2026-12-07)

- Anadir `@axe-core/playwright` 4.14.1 como dependencia de desarrollo exacta; no se incluye en el bundle publico.
- Ejecutar axe en las 52 paginas del build y cuatro estados de tema, manteniendo `noindex`.
- Mantener Lighthouse 5.1 intacto; guardar 18 ejecuciones de accesibilidad como JSON y documentar por separado los 255,5 MB existentes.
- Corregir nombres y contraste en su origen sin suprimir reglas axe ni cambiar estrategia de negocio.
- No instalar ni lanzar lector de pantalla a nivel de sistema; dejar protocolo manual para Narrator o NVDA.
- No declarar conformidad WCAG ni readiness legal a partir de Lighthouse/axe.

## Decisiones editoriales — Fase 5.3.1

- Presentar el contenido como una web corporativa editorial sin atribuir actividad a una empresa operativa.
- Consolidar la advertencia general de Inicio en una nota discreta al pie; mantener avisos contextuales en Portfolio/fichas y antes/después del flujo del configurador.
- Mantener Contacto y los textos legales propios sin cambios; el pie global solo reduce una advertencia repetida.
- Describir materiales y servicios como posibilidades a definir, no como capacidades o garantías confirmadas.
- No tocar canonical, sitemap, robots ni la política `noindex` durante la revisión editorial.
- Ajustar ES/GL/EN para equivalencia semántica y tono natural; revisión humana profesional de traducciones permanece pendiente.

## Remediación acotada de dependencias — Fase 6.3.3 (2026-12-27)

- Mantener Astro `7.4.14`, `@astrojs/react` `7.1.9` y SVGO `4.1.0`; no degradar Astro.
- Aplicar temporalmente overrides únicamente bajo `astro > svgo`: `css-select@7.0.0` y `css-what@8.1.0`. `domutils@4.1.2` se obtiene transitivamente, sin override independiente.
- Aceptar que los paquetes forzados quedan fuera de los rangos declarados por SVGO. La validación del build/tests no convierte esto en soporte oficial.
- Revisar advisories y compatibilidad cada 30 días. Retirar los overrides cuando upstream ofrezca rangos compatibles y repetir instalación limpia, audit, árbol, build y suites.
- No reportar el resultado actual de 0 avisos como garantía de seguridad. Firefox y Prettier mantienen incidencias de validación documentadas; no se ocultan ni se debilitan los gates.
