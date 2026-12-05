# Sitemap y arquitectura de información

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

| Tipo | Español `es` | Gallego `gl` | Inglés `en` |
|---|---|---|---|
| Inicio | `/` | `/gl/` | `/en/` |
| Nosotros | `/nosotros/` | `/gl/sobre/` | `/en/about/` |
| Servicios | `/servicios/` | `/gl/servizos/` | `/en/services/` |
| Portfolio | `/trabajos/` | `/gl/traballos/` | `/en/work/` |
| Detalle | `/trabajos/{slug-es}/` | `/gl/traballos/{slug-gl}/` | `/en/work/{slug-en}/` |
| Presupuesto | `/presupuesto/` | `/gl/orzamento/` | `/en/quote/` |
| Contacto | `/contacto/` | `/gl/contacto/` | `/en/contact/` |
| Legal / demo | `/legal/` | `/gl/legal/` | `/en/legal/` |
| Error | plantilla 404 localizada por locale | plantilla 404 localizada | plantilla 404 localizada |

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
