# Sitemap y arquitectura de información

## Estado de rutas comprobado — Fase 4.7.1

El build actual generó 52 páginas: 51 páginas localizadas (Inicio, Nosotros, índice y cuatro fichas de Servicios, índice y seis fichas de Portfolio, Presupuesto, Contacto e Información Legal en cada idioma) más una 404 estática española. `/sitemap.xml` se genera como endpoint, pero su `urlset` está vacío deliberadamente mientras `indexablePages` siga vacío y no exista dominio aprobado. Canonical/hreflang de absoluto requieren `PUBLIC_SITE_URL`. Todas las rutas siguen noindex.

## Rutas de portfolio implementadas en Fase 4.4

El catálogo y las fichas se generan desde `src/content/projects/`; se publican solo entradas `published: true`. `projectId` y `translationGroupId` mantienen equivalencias, mientras cada locale tiene un slug único en la colección. Las 18 fichas son noindex y no se agregan al sitemap indexable.

| ID estable            | Español                          | Gallego                                      | Inglés                          |
| --------------------- | -------------------------------- | -------------------------------------------- | ------------------------------- |
| `suspended-staircase` | `/trabajos/escalera-suspendida/` | `/gl/traballos/escaleira-suspendida/`        | `/en/work/suspended-staircase/` |
| `industrial-loft`     | `/trabajos/loft-industrial/`     | `/gl/traballos/loft-metalico/`               | `/en/work/industrial-loft/`     |
| `modular-pergola`     | `/trabajos/pergola-modular/`     | `/gl/traballos/pergola-de-sombra/`           | `/en/work/modular-pergola/`     |
| `modular-structure`   | `/trabajos/estructura-modular/`  | `/gl/traballos/estrutura-modular/`           | `/en/work/modular-structure/`   |
| `horizon-railing`     | `/trabajos/horizonte/`           | `/gl/traballos/varanda-horizonte/`           | `/en/work/horizon-railing/`     |
| `precision-part`      | `/trabajos/precision/`           | `/gl/traballos/peza-metalica-personalizada/` | `/en/work/custom-metal-part/`   |

El catálogo admite `?category=<categoryId>` para los cuatro IDs estables; valores inválidos vuelven al catálogo completo. El selector de idioma conserva una categoría validada. Los CTA de ficha usan `?serviceId=<serviceId>&projectId=<projectId>` únicamente como contexto de navegación demostrativo; ambos valores se cotejan con un servicio/proyecto publicado y su relación, y no transportan información personal.

Cada ficha incluye Inicio → Portfolio → ficha, servicio relacionado, conceptos de la misma categoría y retorno al catálogo. La galería se amplía con un diálogo nativo y el control Escape del navegador.

## 1. Árbol funcional

```text
Inicio
├── Nosotros
├── Servicios
├── Portfolio
│   ├── filtro por categoría
│   └── Ficha de proyecto (projectId estable)
├── Solicitar presupuesto
│   └── pasos → resumen editable → confirmación demo
├── Contacto
└── Legal / privacidad de la demostración

404 (fuera de la navegación y del sitemap indexable)
```

Footer secundario: enlaces a Portfolio, Servicios, Presupuesto, Contacto, Legal y autoría/origen académico cuando sea pertinente. Enlace contextual entre Servicio y proyectos relacionados; proyecto enlaza a su categoría/servicio y al presupuesto con el servicio preseleccionado si la intención se conserva y no se afirma un precio.

## 2. Rutas propuestas por idioma

Los slugs son una propuesta editorial, no nombres aprobados. Se propone español predeterminado sin prefijo para URLs compatibles con una portada corporativa corta; gallego/inglés llevan prefijo. Astro ofrece `prefixDefaultLocale` para controlar este comportamiento. Alternativa explícita `/es/...` se anota pendiente en [DECISIONS.md](DECISIONS.md).

| Tipo         | Español `es`                        | Gallego `gl`               | Inglés `en`              |
| ------------ | ----------------------------------- | -------------------------- | ------------------------ |
| Inicio       | `/`                                 | `/gl/`                     | `/en/`                   |
| Nosotros     | `/nosotros/`                        | `/gl/sobre/`               | `/en/about/`             |
| Servicios    | `/servicios/`                       | `/gl/servizos/`            | `/en/services/`          |
| Portfolio    | `/trabajos/`                        | `/gl/traballos/`           | `/en/work/`              |
| Detalle      | `/trabajos/{slug-es}/`              | `/gl/traballos/{slug-gl}/` | `/en/work/{slug-en}/`    |
| Presupuesto  | `/presupuesto/`                     | `/gl/orzamento/`           | `/en/quote/`             |
| Contacto     | `/contacto/`                        | `/gl/contacto/`            | `/en/contact/`           |
| Legal / demo | `/legal/`                           | `/gl/legal/`               | `/en/legal/`             |
| Error        | plantilla 404 localizada por locale | plantilla 404 localizada   | plantilla 404 localizada |

El identificador del proyecto no forma parte necesariamente del slug visible y permanece estable aunque cambien título, idioma o ruta. Se construye un mapa de equivalencias desde contenido validado; no se deriva un slug de traducción por transliteración en runtime.

## 3. Navegación

### Principal desktop

Logo → Inicio. Enlaces: Servicios, Trabajos, Nosotros, Contacto; CTA con énfasis moderado “Solicitar presupuesto”. Selector `ES` y control de tema como controles independientes.

### Principal móvil

Marca y botón menú; al abrir, panel de enlaces en orden desktop, idioma y tema accesibles sin ocultar el contenido ni atrapar foco si no se presenta como diálogo modal. Botón de presupuesto permanece fácil de encontrar, pero no fijo si cubre el contenido.

### Secundaria

- Breadcrumb: Inicio → sección → proyecto.
- Portfolio: filtros en la página, chips claros con “Todos” y resultados.
- Detalle de proyecto: volver al portfolio, proyecto relacionado y acción para iniciar presupuesto.
- Wizard: navegación interna Anterior / Continuar / Revisar; pasos se anuncian y el foco llega al nuevo encabezado.
- Footer: legal, idiomas, atribución/autora y contacto solo cuando estén aprobados.

## 4. Recorridos de usuario

1. **Explorar servicios:** Inicio → Servicios → categoría/portfolio relacionado → solicitar presupuesto con contexto del servicio seleccionado.
2. **Explorar un proyecto:** Inicio → Trabajos → filtrar → detalle → volver al listado preservando filtros/posición cuando sea posible → wizard.
3. **Pedir presupuesto:** CTA → servicio → características → dimensiones/ubicación/descripcion → contacto → resumen editable → confirmación demo explícita.
4. **Cambiar idioma:** selector conserva la página equivalente por clave estable; si no existe traducción aprobada, explica que no está disponible y enlaza a selector/idioma elegido, sin mostrar contenido parcial como si estuviese traducido.
5. **Tema:** control claro/oscuro/sistema sin abandonar página y con persistencia solo de preferencia visual.

## 5. Reglas de enlaces

- Todos los enlaces internos se generan desde mapa central de rutas/locales; no concatenar prefijos a mano.
- El selector de idioma usa el mismo `projectId`, `serviceId` o `pageKey` para elegir equivalente.
- Los filtros no crean páginas indexables por cada combinación salvo decisión SEO posterior; query params no cambian canonical.
- URLs de detail y categorías existen solo si el contenido cumple schema y traducción revisada.
- Enlaces externos y datos de contacto reales requieren aprobación; no reutilizar links de WhatsApp o Formspree de la V1.

## Implementación de Fase 4.1

El mapa ejecutable de rutas equivalentes está centralizado en `src/i18n/routes.ts` y cubre Inicio, Nosotros, Servicios, Portfolio, Presupuesto, Contacto y Legal en es/gl/en. Las rutas dinámicas de proyectos se reservan sin generar páginas mientras no haya contenido autorizado. Todas las rutas actuales llevan `noindex, nofollow`; canonical y hreflang absolutos esperan un dominio aprobado. Véase [PHASE_4_1_REPORT.md](PHASE_4_1_REPORT.md) para el inventario exacto.

## Rutas implementadas en Fase 4.3

Las páginas de servicio se generan desde entradas publicadas de Content Collections; el ID `serviceId` es compartido y el slug se traduce. Las doce fichas permanecen `noindex, nofollow` y no se incluyen como contenido indexable mientras falten revisión lingüística, aprobación del contenido y dominio.

| Servicio (`serviceId`) | Español                              | Gallego                                 | Inglés                             |
| ---------------------- | ------------------------------------ | --------------------------------------- | ---------------------------------- |
| `doors-windows`        | `/servicios/puertas-ventanas/`       | `/gl/servizos/portas-fiestras/`         | `/en/services/doors-windows/`      |
| `railings-stairs`      | `/servicios/barandillas-escaleras/`  | `/gl/servizos/varandas-escaleiras/`     | `/en/services/railings-stairs/`    |
| `metal-structures`     | `/servicios/estructuras-metalicas/`  | `/gl/servizos/estruturas-metalicas/`    | `/en/services/metal-structures/`   |
| `repair-fabrication`   | `/servicios/reparacion-fabricacion/` | `/gl/servizos/reparacions-fabricacion/` | `/en/services/repair-fabrication/` |

## Implementación de Contacto y Legal — Fase 4.6

Se mantienen las equivalencias existentes: `/contacto/`, `/gl/contacto/`, `/en/contact/` y `/legal/`, `/gl/legal/`, `/en/legal/`. Contacto enlaza a las secciones locales, al configurador y a la información legal; no tiene formulario secundario ni enlaces `tel:`, `mailto:`, Maps, WhatsApp o Formspree. Legal ofrece índice accesible hacia naturaleza, privacidad, preferencias del navegador, red/alojamiento, autoría/recursos, límites y revisión pendiente. Todas las rutas siguen `noindex, nofollow`; no se asignó dominio ni se agregaron entradas indexables al sitemap.

Los CTA contextuales enlazan a la ruta de presupuesto localizada con `?serviceId=<serviceId>` y, desde proyecto, `&projectId=<projectId>`. Ambos valores se contrastan con IDs publicados y se valida su relación; un parámetro desconocido o inconsistente se descarta. Esto solo prepara contexto de navegación: no implementa ni envía una solicitud.
