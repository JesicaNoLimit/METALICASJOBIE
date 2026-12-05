# Modelo de contenido

## 1. Principios

- Astro Content Collections validan datos al compilar y producen tipos de consulta.
- La fuente editorial es el repositorio; no se añade CMS ni base de datos.
- Identificadores de entidad (`serviceId`, `categoryId`, `projectId`) son estables, inmutables y neutrales a idioma.
- Cada contenido localizable tiene `locale`, `translationGroupId` y slug propio por locale.
- Campo obligatorio, opcional y traducible se refleja en schemas, no solo en esta tabla.
- `demo` por defecto. El estado `verified` exige fuente/evidencia y aprobación; nunca se infiere del aspecto de una foto.

## 2. Servicio

| Campo | Necesidad | Traducible | Regla |
|---|---|---|---|
| `serviceId` | Obligatorio, compartido | No | ID estable tipo `metal-doors`, no derivado del título |
| `locale` | Obligatorio | No | Uno de `es`, `gl`, `en` |
| `slug` | Obligatorio por locale | Sí | Único dentro del locale |
| `title`, `summary` | Obligatorios | Sí | Texto breve, sin claims no probados |
| `description` | Obligatorio | Sí | Markdown/structured content limitado |
| `categoryIds` | Opcional | No | Referencias estables |
| `heroImage` | Opcional | No | Asset local aprobado más alt localizada |
| `sortOrder`, `published` | Obligatorios | No | Publicación explícita |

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

## 9. Estrategia inicial de contenido

Crear 3–5 fichas conceptuales mínimas solo después de autorización de copy/imagen. Deben decir “demostrativo”, no llevar cliente/fecha/localización inventados y no simular testimonios/certificaciones. Se puede usar una representación geométrica propia o imagen con derechos confirmados; si no hay imágenes aprobadas, reservar la galería vacía con placeholder claramente conceptual.
