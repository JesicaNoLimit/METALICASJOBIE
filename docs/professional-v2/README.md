# METÁLICAS JOBIE 2.0 — Diseño y arquitectura

Estado: **Fase 2 documental completada; implementación no iniciada.**

Esta carpeta define la propuesta de producto, arquitectura, contenido, identidad, internacionalización, calidad y migración de la V2. La aplicación académica y `docs/academic-v1/` quedan preservados.

## Documentación

| Documento | Propósito |
|---|---|
| [PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md) | Alcance funcional, requisitos no funcionales y reglas de producto |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Arquitectura, versiones recomendadas, organización del repositorio y alternativas |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Dirección artística, temas, tokens, tipografía, componentes y movimiento |
| [SITEMAP.md](SITEMAP.md) | Rutas, jerarquía, navegación y recorridos |
| [WIREFRAMES.md](WIREFRAMES.md) | Wireframes textuales de escritorio y móvil |
| [CONTENT_MODEL.md](CONTENT_MODEL.md) | Colecciones, campos, contratos y tratamiento de imágenes |
| [I18N.md](I18N.md) | Locales, rutas equivalentes, traducciones y SEO internacional |
| [QUOTE_FLOW.md](QUOTE_FLOW.md) | Modelo de estados, validación y transporte simulado del presupuesto |
| [QUALITY_STRATEGY.md](QUALITY_STRATEGY.md) | Pruebas, accesibilidad, rendimiento y medición comparativa |
| [MIGRATION_PLAN.md](MIGRATION_PLAN.md) | Preservación académica, migración gradual y reglas Git |
| [ROADMAP.md](ROADMAP.md) | Fases de V2 y criterios de aceptación |
| [DECISIONS.md](DECISIONS.md) | Decisiones recomendadas, alternativas y aprobaciones pendientes |

## Resumen de propuesta

- Sitio de contenido estático con Astro; TypeScript en modo estricto.
- Tailwind CSS para composición y utilidades, con tokens semánticos propios.
- Astro Content Collections para contenido de servicios y portfolio localizado.
- Una isla React limitada al asistente de presupuestos; Zod comparte contratos tipados.
- Español, gallego e inglés; español predeterminado y slugs traducibles asociados a identificadores estables.
- Tema inicial del sistema, con elección manual persistente y soporte de movimiento reducido.
- Adaptador simulado para el presupuesto. No se envían solicitudes reales ni se guardan datos personales en almacenamiento del navegador.
- Sin CMS, base de datos, autenticación, panel ni proveedor de formularios hasta aprobar una necesidad concreta.

## Decisiones que bloquean la implementación

Consultar [DECISIONS.md](DECISIONS.md). Las principales son: carácter ficticio/demo o empresarial real del contenido; derechos de uso de imágenes; envío o solo simulación del presupuesto; rutas con o sin prefijo `/es/`; aprobación humana de traducciones; datos legales y de contacto; alojamiento/dominio; y adopción definitiva de diseño, tipografías y versiones recomendadas.

## Estado Git al completar Fase 2

Verificado al inicio y al cierre: rama `develop/v2-professional-edition`, `main` y `develop` en `3791d7539718d845e8b2e71bec478f4718352030`; árbol limpio al inicio. Tag `v1.0.0-academic` apunta a `86772b8954ce8c876c580d3f417e8837410b2aa9`. No se hicieron instalaciones, commits, merges, push, cambios en `main`/tag ni despliegues. Los nuevos archivos se limitan a esta carpeta documental.

## Próximo paso

La Fase 3 propuesta en [ROADMAP.md](ROADMAP.md) puede comenzar solo tras aprobación expresa de su alcance y de los criterios de entrada. Esta fase no inicializa Astro ni crea componentes.
