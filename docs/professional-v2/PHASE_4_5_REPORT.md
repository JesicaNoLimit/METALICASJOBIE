# Informe de Fase 4.5 — Configurador interactivo de presupuestos

**Estado:** completada en local sobre `develop/v2-professional-edition`.

## Resumen

Se implementó un configurador demostrativo de cinco pasos como isla React sobre Astro estático. El asistente funciona en español, gallego e inglés, valida con Zod, permite volver y editar el resumen, preselecciona contexto validado desde servicios y proyectos y utiliza exclusivamente el adaptador simulado. No calcula precios, no realiza peticiones de red y no conserva datos personales fuera de la memoria de la página.

## Arquitectura y flujo

- `src/components/quote/QuoteWizard.tsx`: composición de los cinco pasos, navegación accesible, resumen editable y estados del transporte.
- `src/lib/quote/schema.ts`: catálogo de valores permitidos, normalización, esquemas Zod por paso y schema completo. Los campos vacíos no se convierten en cero; los números deben ser finitos y respetar los límites de entrada.
- `src/lib/quote/state.ts`: reducer para los pasos, errores, transiciones, cambios de servicio, reset, envío, éxito y error recuperable.
- `src/lib/quote/context.ts`: validación de `serviceId` y `projectId` contra catálogos publicados y relación entre ambos; entradas inválidas o inconsistentes caen al flujo normal.
- `src/i18n/quote-dictionaries.ts`: diccionarios ES/GL/EN, incluidas etiquetas, opciones, validaciones y mensajes accesibles.
- `src/lib/quote/demo-transport.ts`: contrato existente y adaptador simulado, sin `fetch`, almacenamiento, correo, logs de payload o llamada externa.
- `src/pages/presupuesto/index.astro`, `src/pages/gl/orzamento/index.astro` y `src/pages/en/quote/index.astro`: contenido explicativo estático, metadatos noindex y carga `client:load` limitada a estas rutas.

Transiciones: servicio → materiales → características → contacto → revisión → preparando → simulación completada o error recuperable. La validación bloquea el avance del paso inválido y vuelve a comprobar el payload completo al confirmar. Una guarda síncrona evita envíos duplicados. Cambiar servicio limpia campos condicionales no compatibles y la referencia de proyecto. El éxito y el reset limpian los datos; un error simulado permite corregir/reintentar con los valores aún en memoria.

### Campos

- Servicio: las cuatro opciones se derivan de servicios localizados publicados.
- Materiales y acabados: se limitan según el catálogo/servicio y permiten “por definir” o asesoramiento.
- Características: campos condicionales para puertas/ventanas, barandillas/escaleras, estructuras y reparaciones/fabricación; medidas orientativas en unidades claras, descripción limitada y valores todavía desconocidos.
- Contacto: nombre y correo; teléfono y preferencia de contacto opcionales; aceptación explícita del modo demostrativo. La interfaz recomienda datos ficticios.
- Revisión: muestra respuestas, servicio y referencia conceptual si se mantiene; cada bloque permite volver al paso correspondiente.

Los límites solo protegen entradas y no son restricciones ni recomendaciones de ingeniería. No hay subida de archivos ni asociación automática no validada.

## Privacidad y comportamiento demostrativo

El formulario no almacena datos en `localStorage`, `sessionStorage`, cookies, URL, API o servicio externo. El único estado persistente que puede existir es la preferencia visual del tema, gestionada por la infraestructura previa y separada del borrador.

El selector de idioma realiza navegación completa. Si el usuario inició un borrador, una confirmación localizada explica que cambiar de idioma lo descartará; cancelar mantiene la ruta y los valores, confirmar autoriza la pérdida. No se copia el borrador a almacenamiento para conservarlo.

La interfaz aclara que se trata de una demostración y solicita confirmar esa comprensión. El mensaje de éxito dice: “La simulación se ha completado. No se han enviado datos a ninguna empresa.” No se afirma recepción, fabricación ni prestación de servicio. `?demoOutcome=error` ofrece un resultado de error recuperable determinista para comprobación local; no es una llamada de red.

## Rutas y contexto

- `/presupuesto/`
- `/gl/orzamento/`
- `/en/quote/`

Las CTAs usan `serviceId` y, de forma opcional, `projectId`. Cada ID se contrasta con contenido publicado. Una asociación proyecto/servicio no coincidente se descarta; nunca se confía en la query como fuente de negocio. No se pasan datos personales por URL. Se conservan aliases de parámetros anteriores exclusivamente para compatibilidad de rutas existentes.

## Accesibilidad e internacionalización

La interfaz usa labels explícitos, fieldsets/legends para opciones agrupadas, errores asociados a los controles, estados comunicados, pasos identificados, controles de teclado, foco visible y retorno/enfoque al cambiar de paso. El responsive se verificó a tamaños de referencia y con texto ampliado al 200 %. Se respeta movimiento reducido mediante estilos existentes. Los controles inactivos quedan ocultos con JavaScript deshabilitado y se muestra una alternativa explicativa estática.

Las claves existen en los tres diccionarios según prueba unitaria. Las traducciones de gallego e inglés todavía requieren revisión humana. Estas pruebas no demuestran conformidad WCAG completa; no se ejecutaron lector de pantalla ni Lighthouse.

## Validación real

Validación sobre preview estático local aislado en `127.0.0.1:4325`:

| Comprobación                                         | Resultado                                                                                                                                       |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Astro Check/typecheck                                | 99 archivos; 0 errores, avisos o pistas                                                                                                         |
| ESLint                                               | Correcto                                                                                                                                        |
| Prettier `--check`                                   | Correcto                                                                                                                                        |
| Vitest                                               | 37/37 pruebas aprobadas                                                                                                                         |
| Playwright Chromium específico del configurador      | 12/12 aprobadas                                                                                                                                 |
| Playwright regresión sin reescribir capturas previas | 34/34 aprobadas                                                                                                                                 |
| E2E distintas ejecutadas                             | 35 aprobadas: 34 sin capturas previas más una prueba de capturas del wizard; las 11 pruebas funcionales del wizard ya están incluidas en las 34 |
| Build Astro                                          | Correcto, 52 páginas estáticas                                                                                                                  |

Durante la primera regresión se encontraron dos expectativas antiguas: un test intentaba abrir un preview fijo en el puerto 4324 y otro esperaba `service=` en vez del contrato actual `serviceId=`. Se alinearon las pruebas al preview aislado y al parámetro estable, y ambas se volvieron a ejecutar satisfactoriamente. El test de portfolio sin JavaScript pasó en el puerto 4325.

## JavaScript y capturas

En `dist/_astro/` (bytes sin compresión, tras build):

- Chunk `QuoteWizard`: 121.997 bytes.
- Chunk compartido de React: 7.909 bytes.
- JavaScript total del directorio: 342.223 bytes.

El informe de Fase 4.4 no registró un baseline comparable del JavaScript; no se declara un delta. No se midió tamaño comprimido ni Lighthouse.

Se generaron 13 capturas bajo `screenshots/phase-4-5/`:

- Selección de servicio, claro/oscuro: escritorio, tablet y móvil (6).
- Materiales, escritorio oscuro.
- Características condicionales, escritorio claro.
- Contacto con datos ficticios, escritorio oscuro.
- Resumen, escritorio claro.
- Confirmación simulada, escritorio oscuro.
- Errores de validación, escritorio claro.
- Error recuperable, escritorio claro.

La revisión visual incluyó las capturas móvil oscuro y escritorio claro: estructura legible, campos con selección perceptible, CTA visible y pie de página sin overflow observado. Las capturas son de preview local, no producción.

## Git, procesos y límites

El HEAD inicial/final es `5dfa6fa57d2b64258a9e1301c309225d2db7c153`; no se crearon commits, merges ni push. La rama debe seguir siendo `develop/v2-professional-edition`; `main` (`3791d7539718d845e8b2e71bec478f4718352030`) y el tag académico (`86772b8954ce8c876c580d3f417e8837410b2aa9`) permanecen sin cambios. `docs/academic-v1/` no se modificó. El archivo anómalo de raíz se dejó intacto.

Se detectó un servidor previo en PID 28484/puerto 4321 y no se le envió ninguna señal. El servidor de preview de esta fase usó el puerto 4325 y se detuvo al cerrar; no se detuvieron procesos ajenos. El archivo temporal `playwright.phase-4-5.config.ts` fue usado para aislar E2E y se retiró al cierre.

Persisten como riesgos/límites: revisión lingüística humana, pruebas con lector de pantalla, auditoría manual completa de accesibilidad, contenido legal final, dominio, Lighthouse y ausencia de receptor real. Añadir un receptor real cambiaría privacidad, seguridad y arquitectura y requiere aprobación separada.

## Siguiente fase propuesta

Fase 4.6 puede abordar pulido, accesibilidad/SEO/performance y requisitos documentales que se aprueben. Una integración de envío, almacenamiento, despliegue o contacto real debe tratarse como alcance independiente y exigir autorización expresa. No se inició trabajo de Fase 4.6.
