# Preparación para publicación

Estado de cierre de Fase 4.7.1: **no preparado para publicación pública**. La V2 sigue en desarrollo, lleva `noindex, nofollow`, no dispone de dominio o alojamiento aprobado, y utiliza una entidad y proyectos ficticios.

## Condiciones pendientes

| Condición                 | Estado                              | Acción previa a cualquier publicación                                                                                                          |
| ------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Dominio definitivo        | Pendiente                           | Aprobar dominio y normalizar `PUBLIC_SITE_URL`; revisar redirecciones y URL canónica                                                           |
| Alojamiento               | Pendiente                           | Elegir proveedor, revisar contrato, ubicación, logs, retención, cookies técnicas, seguridad y subprocesadores                                  |
| SEO público               | Bloqueado por decisiones anteriores | Mantener `noindex`; cuando se apruebe, revisar canonical, hreflang, sitemap con URLs, robots, Open Graph e indexación por ruta                 |
| Contenido incompleto      | Parcial                             | Aprobar los textos y decidir el estado de cada página antes de quitar `noindex`                                                                |
| Traducciones              | Pendiente                           | Revisión humana de gallego e inglés; especial revisión legal e informativa                                                                     |
| Revisión legal            | Pendiente                           | Revisar finalidad, responsable aplicable, información y normativa según el contexto real de publicación; el borrador no certifica cumplimiento |
| Responsable               | Pendiente                           | Confirmar identidad/datos únicamente si procede legalmente; no inventarlos ni tomar datos de la autora sin autorización                        |
| Privacidad del hosting    | Pendiente                           | Repetir auditoría en despliegue real y documentar tratamientos de infraestructura                                                              |
| Recursos e imágenes       | Pendiente                           | Confirmar derechos de recursos originales compartidos; producir recursos nuevos con procedencia/licencia registradas y aprobar su uso          |
| Autoría académica         | Pendiente                           | Preservar créditos; confirmar permisos/coautoría antes de reutilizar materiales V1                                                             |
| Evidencia de calificación | Pendiente                           | Incorporar manualmente solo evidencia académica auténtica autorizada; no generarla ni simularla                                                |
| CI remota                 | Pendiente de verificación           | Revisar ejecución real de GitHub Actions, protección de ramas y versiones de runtime                                                           |
| Accesibilidad             | Parcial                             | Auditoría formal y manual, lector de pantalla, navegadores/motores adicionales y verificación WCAG por especialista                            |
| Rendimiento               | Pendiente                           | Lighthouse reproducible sobre build final y entorno representativo, Core Web Vitals de laboratorio y optimización de imágenes                  |
| Seguridad                 | Pendiente                           | Revisión previa a publicación de dependencias, headers de hosting, CSP, configuración y superficie de red                                      |
| Decisión de indexación    | Pendiente                           | Autorizar rutas concretas y quitar noindex únicamente tras revisión de contenido y legal                                                       |
| Alojamiento Vercel        | Candidato, no desplegado            | Aprobar proveedor y configuración; no asumir sus tratamientos ni activar despliegue automático ahora                                           |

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
