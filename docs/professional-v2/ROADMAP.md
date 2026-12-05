# Hoja de ruta V2

Todas las etapas posteriores requieren la autorización indicada. No implica calendario, instalación o implementación en esta Fase 2.

## Fase 3 — Base técnica y contratos de diseño

**Propuesta:** en `develop/v2-professional-edition`, revisar paquetes/peer dependencies vigentes; aprobar Node y package manager; inicializar Astro con TypeScript estricto, colección vacía, Tailwind, CI base, tokens de los dos temas y estructura de contenido/rutas. Preservar todos los archivos de V1. Sin CMS/backend ni envío real.

**Aceptación:** build estático reproducible; check/lint/format cierran; rutas locales iniciales por locale; tokens claro/oscuro pasan comprobación de contraste; `docs/academic-v1` y V1 intactos; CI no realiza despliegues; lockfile revisado. Capturas del shell en 390/768/1440 y teclado básico.

## Fase 4 — Shell, navegación e internacionalización

- Layout, header/footer, skip link, navegación responsive, selector idioma equivalentes y tema.
- Diccionarios completos de UI; selector conserva la página; canonical/hreflang/sitemap/404.
- **Aceptación:** checker impide traducciones incompletas; `lang` correcto; tema no parpadea, persiste preferencia solamente; teclado/lector y reduced motion revisados.

## Fase 5 — Contenido editorial y servicios

- Schemas/collections de servicios, categorías, páginas SEO y aviso demo; traducciones revisadas.
- Decidir derechos de activos y seleccionar fotografías.
- **Aceptación:** schema rechaza contenido inválido/claims sin estado; no se publican PII ni claims no verificados; tres locales listos o el scope final de idiomas se aprueba de nuevo.

## Fase 6 — Portfolio

- Listado, filtros, fichas, galerías accesibles, relaciones por ID estable, optimización de imágenes.
- **Aceptación:** IDs compartidos; slugs localizados; sin filtros que ocultan resultado a teclado/lector; rights check y generación responsive; peso ≤15% de baseline equivalente en inventario aceptado, sin calidad degradada.

## Fase 7 — Asistente de presupuesto demo

- Cinco pasos, schemas Zod, navegación/edición, resumen, estados y transporte simulado.
- **Aceptación:** todos los casos del documento QUOTE_FLOW; no hay network call ni persistencia PII; prueba de doble submit y error; mensaje deja claro que no se envió nada; no hay precios.

## Fase 8 — Páginas de soporte y acabado

- Nosotros, Contacto, Legal demo, 404, CTA y copy final; fotografía/autoría; responsive y microinteracciones.
- **Aceptación:** sin datos de negocio inventados; todos enlaces se resuelven; teclado/foco/contraste/reduced motion revisados manualmente; legales revisados antes de publicar.

## Fase 9 — Hardening, auditoría y entrega

- Pruebas unitarias/E2E/accessibility, SEO, builds y benchmark reproducible; dependencias/supply-chain review; README.
- **Aceptación:** objetivos técnicos medidos y archivados; issues críticas 0; findings restantes aceptados; smoke test de artifact; comparación V1/V2 produce mismos perfiles declarados; preview de deploy solo si se autoriza.

## Fase 10 — Revisión final, merge y release

Fuera de autorización actual. Requiere revisión de Pull Request, aprobación explícita para merge a `main`, autorización explícita para tag `v2.0.0` y una autorización independiente para publicación si se desea. No crear tag o deploy como automatismo.
