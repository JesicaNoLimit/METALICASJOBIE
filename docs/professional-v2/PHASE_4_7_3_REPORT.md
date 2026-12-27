# Fase 4.7.3 — Pulido visual y cierre funcional

## Alcance y estado

Revisión visual y funcional de la edición profesional previa a la Fase 5. Se preservaron los cambios legítimos aún no consolidados de la Fase 4.7.2. No se hicieron commits, push, merge ni despliegue. La aplicación académica, su documentación y sus evidencias no se modificaron.

## Evaluación y correcciones

- Se revisaron Inicio, Nosotros, Servicios, las cuatro fichas de servicio, Proyectos, seis fichas de proyecto, Presupuesto, Contacto, Legal y 404 mediante recorridos Playwright, capturas y comprobaciones responsive.
- En Servicios, el hero superior ahora utiliza el recurso local optimizado `about-material-study` (original 02), cuya composición de muestras metálicas y acabados corresponde al contenido de la página. Se conservó su proporción, texto alternativo localizado, dimensiones y carga prioritaria. No se descargó ni añadió una imagen.
- En las fichas de proyecto se separó el eyebrow «Más ideas» del título «Otros conceptos» (equivalentes GL/EN incluidos), evitando duplicar el mismo texto.
- En el primer paso del configurador se separó la pregunta editorial del legend del grupo de opciones («Selecciona un área de servicio», localizado en GL/EN).
- Se agregaron aserciones E2E para que esas repeticiones no regresen y para validar la imagen superior de Servicios.
- Las capturas muestran además una zona vacía amplia entre el hero y el comienzo del catálogo de Servicios. Se conserva en esta fase: no rompe navegación ni responsive y su ajuste requiere una decisión de composición frente a la estructura ya aprobada. No se declara resuelto.

## Revisión visual, responsive y accesibilidad preliminar

Las capturas de escritorio (1920 px) y móvil (390 px) se inspeccionaron para siete páginas en temas alternos. Los recorridos automatizados comprobaron anchos 320, 390, 768, 1024, 1440 y 1920 px, zoom de texto al 200 %, menú/teclado, foco, movimiento reducido, recursos cargados, peticiones externas y errores de consola según las suites existentes. No se declara conformidad WCAG; lector de pantalla y auditoría formal quedan para Fase 5.

## Pruebas y diagnóstico de Playwright

- Astro Check: 110 archivos, 0 errores, 0 advertencias, 0 hints.
- ESLint: correcto.
- Prettier `--check`: correcto.
- Vitest: 13 archivos, 40 pruebas aprobadas.
- Build estático: 52 páginas generadas.
- Playwright funcional en preview estático aislado: 44/44 aprobadas, cuatro workers, 19,3 s.
- Captura visual: una prueba aprobada; 14 capturas generadas.

Una primera ejecución concurrente con la prueba de capturas compartió `test-results` y causó errores ENOENT de artefactos, además de hacer fallar una aserción demasiado amplia del selector de párrafo. No fue un fallo de aplicación. Se hizo la aserción específica y se repitió Playwright por separado: las 44 pruebas funcionales pasaron. Las ejecuciones de cuatro workers contra el servidor de desarrollo habían mostrado timeouts en la fase previa; el preview estático aislado reproducible no repitió esos timeouts. En CI, el workflow administra el proceso exacto del preview iniciado en el mismo paso y lo finaliza mediante su PID; localmente el preview utilizado fue el proceso de esta fase.

No se ejecutó Lighthouse. No se midió una métrica de usuario real.

## Capturas

Ubicación: `screenshots/phase-4-7-3/`. Nombres: `home-desktop-es-light.png`, `home-mobile-es-dark.png`, `about-desktop-es-dark.png`, `about-mobile-es-light.png`, `services-desktop-es-light.png`, `services-mobile-es-dark.png`, `portfolio-desktop-es-dark.png`, `portfolio-mobile-es-light.png`, `project-desktop-es-light.png`, `project-mobile-es-dark.png`, `quote-desktop-es-dark.png`, `quote-mobile-es-light.png`, `contact-desktop-es-light.png` y `contact-mobile-es-dark.png`.

Se inspeccionaron visualmente, incluyendo el hero de Servicios y las dos correcciones de contenido. Son capturas de evidencia de esta fase, no métricas de rendimiento.

## Estado de Git y preservación

La fase continúa en `develop/v2-professional-edition`; se parte del checkpoint `a7da0072b580c89f1740fedd2a22dd9a721a85a7`. Las modificaciones de Fase 4.7.2 siguen sin commit y no se descartaron. `debug.log` y el archivo anómalo de raíz se dejaron intactos y fuera del alcance. No se preparó staging. `main` y `v1.0.0-academic` se verifican al cierre.

## Riesgos y pendientes

- El recurso 04 continúa ausente; no se inventó ni reemplazó.
- Derechos/condiciones de uso de imágenes generadas requieren confirmación antes de publicar.
- Traducciones GL/EN requieren revisión humana; textos legales también requieren revisión profesional.
- Persisten condiciones de publicación recogidas en `RELEASE_READINESS.md`.
- No se ha realizado una auditoría formal WCAG, lector de pantalla, navegador adicional ni Lighthouse.
- La zona de espacio vertical en Servicios puede ser objeto de decisión visual en Fase 5.

## Entrada propuesta a Fase 5

Autorizar auditoría formal de accesibilidad y rendimiento, mediciones Lighthouse reproducibles en preview, verificación cross-browser, revisión de dependencias y seguridad, medición de recursos por ruta y plan de corrección priorizado. Mantener sin publicación hasta cerrar los gates de `RELEASE_READINESS.md`.
