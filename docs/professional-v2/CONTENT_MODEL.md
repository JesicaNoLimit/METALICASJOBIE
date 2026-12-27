# Modelo de contenido

## Proyectos conceptuales y verificados — Fase 4.4

El esquema Zod de `src/schemas/content.ts` conserva tres casos explícitos:

- **Borrador:** `published: false`; no genera ruta, no puede ser `featured` y no se muestra en el catálogo.
- **Concepto publicado:** `published: true`, `classification: conceptual`, `status: demo`, `projectId` estable, `translationGroupId` coincidente, `serviceId`, una categoría primaria, objetivos, aplicaciones, materiales, imágenes locales y SEO `noindex`. Todas las imágenes llevan `demonstration: true`.
- **Proyecto verificado:** `published: true`, `classification: verified`, `status: verified`, `evidenceRef` y derechos de cada imagen aprobados con referencia a evidencia. El sitio permanece `noindex` hasta aprobación independiente de contenido/publicación.

Cada locale usa un Markdown independiente dentro de `src/content/projects/`. Los textos, slugs, SEO y alt se localizan; `projectId`, `translationGroupId`, `categoryIds`, `serviceId`, roles/dimensiones y clasificación son compartidos. `validateProjectRelations` valida cobertura única es/gl/en y relaciones publicadas con una categoría y servicio de igual locale/categoría. Los seis conceptos actuales no son fixtures de test ni evidencia de actividad empresarial.

Las galerías admiten imágenes locales con roles `hero`, `gallery` y `detail`, proporciones y derechos validados. Los SVG de la fase son originales del repositorio y están marcados como demostrativos. Los prompts y requisitos de futuros recursos están en [IMAGE_PRODUCTION_PLAN.md](IMAGE_PRODUCTION_PLAN.md).

## Actualización — servicios editoriales de Fase 4.3

Cada servicio localizado reside en `src/content/services/` como una entrada Markdown independiente. Para generar una ficha publicada se exigen `serviceId` estable, `categoryId`, `locale`, `slug`, título, resumen, descripción, aplicaciones, materiales posibles, opciones de personalización y metadatos SEO localizados. Las entradas públicas de demostración declaran `demonstration: true` y robots `noindex`; el schema rechaza fichas publicadas que omitan estos datos. El contenido describe posibilidades conceptuales y no equivale a catálogo, oferta, garantía ni capacidad empresarial confirmada.

Las cuatro entidades usan los IDs `doors-windows`, `railings-stairs`, `metal-structures` y `repair-fabrication`, compartidos por idioma. Los títulos, slugs, textos editoriales, listas y metadatos se traducen. `image` es opcional; mientras los derechos no estén confirmados, las páginas usan ilustraciones SVG originales generadas por código, no imágenes fotográficas.

La navegación al futuro presupuesto acepta solo esos `serviceId` publicados mediante `serviceQuotePath`; la función `resolveServiceQuoteContext` valida el query param antes de consumirlo. No almacena PII ni inicia transporte.

## 1. Principios

- Astro Content Collections validan datos al compilar y producen tipos de consulta.
- La fuente editorial es el repositorio; no se añade CMS ni base de datos.
- Identificadores de entidad (`serviceId`, `categoryId`, `projectId`) son estables, inmutables y neutrales a idioma.
- Cada contenido localizable tiene `locale`, `translationGroupId` y slug propio por locale.
- Campo obligatorio, opcional y traducible se refleja en schemas, no solo en esta tabla.
- `demo` por defecto. El estado `verified` exige fuente/evidencia y aprobación; nunca se infiere del aspecto de una foto.

## 2. Servicio

| Campo                    | Necesidad               | Traducible | Regla                                                 |
| ------------------------ | ----------------------- | ---------- | ----------------------------------------------------- |
| `serviceId`              | Obligatorio, compartido | No         | ID estable tipo `metal-doors`, no derivado del título |
| `locale`                 | Obligatorio             | No         | Uno de `es`, `gl`, `en`                               |
| `slug`                   | Obligatorio por locale  | Sí         | Único dentro del locale                               |
| `title`, `summary`       | Obligatorios            | Sí         | Texto breve, sin claims no probados                   |
| `description`            | Obligatorio             | Sí         | Markdown/structured content limitado                  |
| `categoryIds`            | Opcional                | No         | Referencias estables                                  |
| `heroImage`              | Opcional                | No         | Asset local aprobado más alt localizada               |
| `sortOrder`, `published` | Obligatorios            | No         | Publicación explícita                                 |

## 3. Categoría de proyecto

- `categoryId`: requerido, estable y compartido.
- `locale`, `label`, `slug`: requeridos; label y slug traducibles.
- `description`: opcional y traducible.
- No duplicar `categoryId` por idioma. La clave de filtros y relación permanece común.

## 4. Proyecto

### Campos compartidos/obligatorios

`projectId`, `locale`, `translationGroupId`, `slug`, `status: demo|verified`, `categoryIds`, `published`, `images[]`, `createdAt` editorial. `projectId` estable es la clave de equivalencia de traducciones; nunca se usa el slug como ID.

### Campos localizables/obligatorios

`title`, `summary`, `body`, `seo.title`, `seo.description`, `images[].alt`, `images[].caption` y etiquetas visibles. `slug` se localiza por contenido editorial cuando mejora claridad.

### Campos técnicos opcionales

`materials[]`, `dimensions`, `locationLabel`, `processSteps[]`, `completionDate`, `credits[]`, `evidenceRef`. Solo se publica cuando hay fuente/permiso; un campo opcional vacío no produce UI vacía. La etiqueta de lugar se generaliza hasta confirmar dirección.

`status=verified` requiere evidencia revisada, permiso para publicar, exactitud de datos y autoría/créditos. En ausencia de cualquiera, mantener `demo`.

## 5. Imagen y galería

Cada item debe tener:

- `src`: archivo local importable o path de asset validado.
- `alt`: obligatorio por locale, frase funcional; `alt: ""` solo si la imagen es puramente decorativa y no enlazable.
- `caption`: opcional/localizable.
- `width`, `height`, `focalPoint`, `role: hero|gallery|detail`, `sortOrder`.
- `rightsStatus: pending|approved`, `credit`, `licenseEvidenceRef` opcionales/obligatorios según procedencia.
- `demonstration: true` si es un render, imagen sintética o foto que no documenta una obra real.

Si `rightsStatus !== approved`, el build debe fallar para contenido publicado. No editar originales ni publicar imágenes del baseline hasta confirmar derechos. Generar formatos y tamaños de salida desde los archivos fuente, manteniendo el original intacto.

## 6. Traducciones y páginas de marketing

`pageKey` estable para páginas institucionales; cada locale tiene `path`, `title`, `description`, `contentBlocks[]`, `status: draft|reviewed|published`, `reviewedBy`/`reviewDate` editoriales. UI string IDs viven en diccionario TypeScript/JSON con test de claves comunes; contenido largo vive en collections.

No usar strings de una traducción faltante como fallback silencioso, salvo botones técnicos compartidos que hayan aprobado la equivalencia. Páginas no revisadas no se publican en sitemap/hreflang.

## 7. SEO metadata

Contrato reutilizable: `title`, `description`, `canonicalPath`, `locale`, `alternates[]` con `locale` y URL absoluta, `ogImage?`, `robots: index|noindex`, `type`. `site`/dominio es configuración pendiente, no valor inventado. Canonical debe ser absoluta y estable en build de producción; preview no se canonicaliza a dominio preview.

## 8. Solicitud de presupuesto

La solicitud no es Content Collection; es payload transitorio validado en runtime.

- `schemaVersion` obligatorio.
- `serviceId`, `materialId?`, `features[]`, `dimensions` con unidades explícitas, `location` nivel necesario, `description` con límite, `contact` mínimo acordado, `locale`, `consentVersion?` si un futuro envío real lo requiere.
- Campos de contacto nunca entran en estáticos, logs, URLs, analytics, local/session storage o reportes.
- Schema cliente y futuro servidor deben compartir reglas; servidor revalida aunque el cliente ya valide.
- Sin monto, estimate, moneda ni cálculo automático.

El detalle de estados/contrato se define en [QUOTE_FLOW.md](QUOTE_FLOW.md).

### Payload de presupuesto implementado (runtime, transitorio)

`QuoteRequest` se deriva del schema Zod del wizard; no es una colección ni se incluye en el build. Usa IDs estables para servicio/material/acabado y valores normalizados para dimensiones orientativas. Los campos específicos dependen de `serviceId`; el parser rechaza combinaciones incompatibles, valores numéricos no finitos o inválidos, límites excedidos, correo mal formado y ausencia de aceptación del modo demostrativo. Los campos vacíos se mantienen vacíos y nunca se convierten implícitamente en cero. El schema completo vuelve a validarse al confirmar.

El contacto recoge nombre y correo, con teléfono y preferencia de contacto opcionales; no se solicita ubicación exacta. Estos datos solo viven en memoria y se eliminan al reiniciar o completar el simulador. Los parámetros URL admitidos son `serviceId` y `projectId`; ambos se contrastan con colecciones publicadas y se descarta una pareja cuya relación no coincida. No se persisten datos personales.

El transporte demo recibe el payload tipado, pero no lo serializa, conserva, imprime ni envía fuera del proceso. No hay carga de archivos ni cálculo de precio. Ver `QUOTE_FLOW.md` y `PHASE_4_5_REPORT.md`.

### Procedencia de imágenes — Fase 4.7.2

Los masters generados se almacenan en `image-sources/originals/`, fuera de los assets publicados. Las imágenes de `GalleryImage` usadas en contenido conservan `demonstration`, `credit`, `provenanceRef` y `rightsStatus`. En esta colección los derechos permanecen `pending`; la referencia de procedencia es trazabilidad interna, no una licencia. Un concepto puede publicarse solo con identificación demostrativa y no puede representar una obra verificada. Las variantes web están en `public/images/optimized/` y se sirven mediante el componente `ResponsivePicture.astro`. Véanse `IMAGE_ASSET_INVENTORY.md` e `IMAGE_PROVENANCE.md`.

## 9. Estrategia inicial de contenido

Crear 3–5 fichas conceptuales mínimas solo después de autorización de copy/imagen. Deben decir “demostrativo”, no llevar cliente/fecha/localización inventados y no simular testimonios/certificaciones. Se puede usar una representación geométrica propia o imagen con derechos confirmados; si no hay imágenes aprobadas, reservar la galería vacía con placeholder claramente conceptual.
