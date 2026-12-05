# Baseline académico — METÁLICAS JOBIE V1

Este directorio conserva la referencia histórica, funcional y visual de la versión académica original. Se creó en `feat/v2-professional-edition`; no contiene cambios en los archivos originales de la aplicación.

## Identidad de la versión

- Etiqueta: `v1.0.0-academic`
- Commit etiquetado: `86772b8954ce8c876c580d3f417e8837410b2aa9`
- Rama inspeccionada: `feat/v2-professional-edition`
- `main` inspeccionada: mismo commit original; sin modificaciones realizadas.
- Fecha de captura: 2026-12-05 (UTC del entorno: no se registró la hora exacta de cada captura).

## Documentos

- [Baseline técnico, funcional y visual](BASELINE.md)
- [Arquitectura e inventario de recursos](ARCHITECTURE.md)
- [Evidencias de evaluación académica](evaluation/README.md) (reservado; no se ha añadido ni simulado evidencia)

## Capturas completas

Cada archivo muestra la página completa a partir de un viewport emulado. Por tanto, la altura de cada PNG corresponde a la altura completa de la página y no a la altura del viewport.

| Página | Escritorio — viewport 1920 × 1080 | Tablet — viewport 768 × 1024 | Móvil — viewport 390 × 844 |
|---|---|---|---|
| Inicio | [PNG](screenshots/desktop/index.png) | [PNG](screenshots/tablet/index.png) | [PNG](screenshots/mobile/index.png) |
| Sobre nosotros | [PNG](screenshots/desktop/nosotros.png) | [PNG](screenshots/tablet/nosotros.png) | [PNG](screenshots/mobile/nosotros.png) |
| Servicios | [PNG](screenshots/desktop/servicios.png) | [PNG](screenshots/tablet/servicios.png) | [PNG](screenshots/mobile/servicios.png) |
| Contacto | [PNG](screenshots/desktop/contacto.png) | [PNG](screenshots/tablet/contacto.png) | [PNG](screenshots/mobile/contacto.png) |

En páginas largas, Chrome capturó un ancho de contenido 15 px menor que el viewport configurado debido a la barra de desplazamiento clásica: 1905 px en escritorio y 753 px en tablet. La portada no supera la altura del viewport en escritorio/tablet y conserva 1920 px y 768 px, respectivamente. Móvil conserva 390 px en las cuatro páginas.

## Informes adjuntos

- [Lighthouse — portada, perfil móvil (HTML)](reports/lighthouse-home-mobile.html) y [JSON](reports/lighthouse-home-mobile.json)
- [Lighthouse — portada, perfil escritorio (HTML)](reports/lighthouse-home-desktop.html) y [JSON](reports/lighthouse-home-desktop.json)
- [Traza de rendimiento — portada móvil (JSON comprimido)](reports/home-mobile-performance-trace.json.gz)

Lighthouse informó accesibilidad, buenas prácticas, SEO y exploración agentic. La herramienta disponible no incluye puntuación Lighthouse de rendimiento; la traza de rendimiento se adjunta como evidencia separada. Las mediciones son de laboratorio, de una sola ejecución y solo de la portada.

## Límites y reproducibilidad

Consulta [BASELINE.md](BASELINE.md) para condiciones, resultados, interacciones comprobadas, llamadas de recursos externos producidas por la carga normal de las páginas y limitaciones. No se envió el formulario ni se activaron los enlaces de WhatsApp o llamadas telefónicas.
