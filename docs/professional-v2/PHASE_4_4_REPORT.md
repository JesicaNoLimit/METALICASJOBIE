# Informe de Fase 4.4 — Portfolio conceptual

## Alcance

El portfolio usa seis conceptos editoriales originales para demostrar contenido tipado, rutas estáticas localizadas, filtros progresivos, relaciones entre proyectos y servicios, galerías accesibles y CTA contextual. Cada ficha comunica que es un concepto no ejecutado. No se incluyen clientes, ubicaciones, fechas, métricas, precios, testimonios, certificaciones ni afirmaciones de ingeniería.

## Modelo y contenido

Se añadieron seis proyectos, cada uno con entradas es/gl/en: `suspended-staircase`, `industrial-loft`, `modular-pergola`, `modular-structure`, `horizon-railing` y `precision-part`. Son 18 entradas publicables conceptuales, todas `status: demo`, `classification: conceptual`, `noindex`, con una relación a servicio/categoría estable y tres ilustraciones SVG originales identificadas como demostrativas. El borrador `foundation-demo.md` continúa sin publicarse.

El esquema conserva la distinción draft/conceptual/verificado. Un concepto publicado requiere clasificación explícita, relación estable, objetivos, aplicaciones, materiales, imágenes locales y SEO noindex; todas sus imágenes deben marcarse demostrativas. Un proyecto verificado requiere `status: verified`, `evidenceRef` y derechos aprobados con referencia de evidencia por imagen. La verificación de relaciones comprueba categoría y servicio en cada idioma y cobertura equivalente de los tres locales.

## Rutas nuevas

El catálogo está disponible en `/trabajos/`, `/gl/traballos/` y `/en/work/`. Cada una de esas páginas genera seis fichas, para 18 rutas de detalle. Los slugs son localizados y únicos en la colección; `projectId` conserva la equivalencia entre idiomas. La tabla completa está en [SITEMAP.md](SITEMAP.md).

Las rutas permanecen `noindex, nofollow`; no se añaden al sitemap indexable. Los filtros aceptan IDs estables mediante `?category=...`, actualizan la URL con History API y descartan valores desconocidos. El selector de idioma conserva el filtro únicamente para una categoría disponible y válida.

Los CTA contextuales generan `?service=<serviceId>&project=<projectId>`. La utilidad de validación exige que ambos IDs coincidan con un proyecto publicado. No hay asistente completo, almacenamiento de datos personales ni transporte.

## Experiencia

- Catálogo editorial con filtros accesibles, estado activo, contador anunciado, estado sin resultados y fallback de colección vacía. Todo el catálogo se renderiza en HTML; JavaScript solo aplica el filtro.
- Las tarjetas presentan categoría, nombre, resumen, materiales considerados y marca conceptual, con dimensiones de imagen reservadas.
- Las fichas contienen breadcrumb, propuesta, objetivos, aplicaciones, materiales, galería ampliable con `<dialog>` nativo, servicio y conceptos relacionados, vuelta al catálogo y CTA.
- La homepage muestra los tres conceptos destacados desde Content Collections. Las fichas de servicio muestran los conceptos asociados a su `serviceId`.
- Las galerías usan ilustraciones SVG locales, textos alternativos localizados, Escape, cierre explícito y restauración del foco.

## Evidencias y validación

Registrar aquí únicamente resultados observados después de ejecutar esta fase:

- Typecheck (`astro check`): 0 errores, 0 avisos y 0 hints en 90 archivos.
- ESLint: correcto.
- Prettier `--check`: correcto; todos los archivos coinciden con el formato configurado.
- Vitest: 26/26 pruebas aprobadas en 9 archivos (22 anteriores + 4 para rutas, filtros y relaciones de proyectos).
- Build estático: correcto, 52 páginas generadas (34 baseline Fase 4.3 + 18 fichas de proyecto).
- Playwright sobre preview aislado local: 26/26 E2E aprobadas, incluidas rutas en tres idiomas, filtros, selector, contexto, diálogo galería, teclado, enlaces internos, tráfico externo, consola, responsive, reflow de texto al 200 % y capturas.
- Lighthouse: no ejecutado; no se atribuyen puntuaciones.
- Accesibilidad: teclado/Escape/foco restaurado, nombres y alt traducidos, estado de filtros, reflow a viewports; esto no acredita conformidad completa WCAG.

Se generaron 24 capturas en `screenshots/phase-4-4/`: portfolio completo, filtrado, ficha y galería ampliada; tres viewports y dos temas. La galería se captura a tamaño de viewport para mantener legible el diálogo. No se modifican las capturas académicas ni las evidencias de las fases anteriores.

## Recursos gráficos

Se añadieron 18 SVG vectoriales hechos en el repositorio (portada y dos vistas complementarias por concepto). Son ilustraciones geométricas de demostración, no fotografías ni evidencia de fabricación. El inventario suma 9.689 bytes. No se descargaron imágenes ni se hicieron solicitudes externas. IMAGE_PRODUCTION_PLAN.md propone prompts para sustituirlos en el futuro solo tras autorización y revisión.

## Estado de Git y preservación

El trabajo continúa en `develop/v2-professional-edition`; el árbol ya contenía cambios de fases anteriores antes de esta fase y se conservaron. No se crean commits, merges, push ni despliegues. Antes del cierre se volverán a registrar rama, HEAD, main, tag académico y cambios en `docs/academic-v1/`. El archivo anómalo de raíz se conserva intacto.

## Limitaciones pendientes

- Traducciones gallegas e inglesas requieren revisión humana.
- Las imágenes son placeholders SVG conceptuales; faltan recursos visuales finales autorizados.
- Los filtros y categorías son demostrativos y no un catálogo operativo.
- No hay integración de cotización ni recepción de solicitudes.
- Las páginas continúan no indexables y no se ha aprobado un dominio.
- No se declara cumplimiento WCAG ni resultados Lighthouse.

## Fase siguiente propuesta

Fase 4.5: experiencia de solicitud de presupuesto por pasos, validación Zod, estado editable y transporte simulado. Mantener sin envíos reales y sin persistencia de datos personales; revisar este informe y aprobar expresamente la siguiente fase antes de implementarla.
