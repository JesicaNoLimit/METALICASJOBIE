# Sistema de diseño — Industrial Editorial Premium

## Identidad de marca (Fase 4.2)

El isotipo SVG original combina una M estructural con el remate de una J. Usa trazos angulares inspirados en perfiles metálicos, es reproducible en monocromo y se acompaña con nombre HTML para mantener accesibilidad y resolución. Archivos y reglas de uso: [BRAND_IDENTITY.md](BRAND_IDENTITY.md). No usarlo para sugerir certificación o empresa real.

La portada usa ilustraciones vectoriales originales y rotuladas como conceptuales. Las fotografías quedan pendientes de derechos y aprobación; consultar [IMAGE_PRODUCTION_PLAN.md](IMAGE_PRODUCTION_PLAN.md).

## Aplicación visual de portada

La portada se compone sobre una anchura máxima de `88rem` y márgenes fluidos. Hero y presentación usan columnas editoriales asimétricas; categorías y proceso pasan a una columna en móvil. Controles de geometría casi cuadrada, divisores lineales y cobre como acento. El selector de tema presenta preferencias Sistema/Claro/Oscuro como botones con nombre accesible y `aria-pressed`. Los estilos móviles permiten reflujo incluso con texto ampliado y respetan movimiento reducido.

## 1. Dirección artística

Combinar geometría y materialidad industrial con un tratamiento editorial de arquitectura: composiciones amplias, fotografía con espacio negativo, tipografía nítida y jerarquía clara. Evitar el look de plantilla metálica con gradientes brillantes, biseles, iconos genéricos, overlays oscuros y animación constante.

El sistema describe un concepto para aprobación; no reemplaza una validación con fotografías reales autorizadas ni implica una identidad corporativa existente.

## 2. Color y semántica

La paleta candidata se conserva, con dos variantes del cobre porque el naranja medio no contrasta suficiente contra marfil como texto normal.

| Token                            | Claro                        | Oscuro                       | Uso                                   |
| -------------------------------- | ---------------------------- | ---------------------------- | ------------------------------------- |
| `canvas`                         | `#F5F4F0` marfil             | `#101214` carbón             | Fondo principal                       |
| `surface`                        | `#FFFFFF`                    | `#24282D` grafito            | Tarjetas, paneles, menús              |
| `surface-raised`                 | `#ECEBE6`                    | `#30353B`                    | Paneles secundarios                   |
| `text-primary`                   | `#101214`                    | `#F5F4F0`                    | Texto principal                       |
| `text-muted`                     | `#4F555C`                    | `#A1A7AE` acero              | Texto secundario                      |
| `border`                         | `#C9C9C3`                    | `#50565D`                    | Bordes y separadores                  |
| `accent`                         | `#8C4018`                    | `#F09A60`                    | Enlace, foco, icono/texto acento      |
| `accent-fill`                    | `#D97732`                    | `#D97732`                    | CTA sólido con texto carbón `#101214` |
| `success` / `warning` / `danger` | Paletas semánticas separadas | Paletas semánticas separadas | Estado; nunca solo color              |

Contraste calculado con luminancia WCAG para pares representativos: carbón–marfil **17,06:1**; grafito–acero **6,11:1**; acento oscuro `#8C4018`–marfil **6,67:1**; acento claro `#F09A60`–carbón **8,49:1**; relleno cobre `#D97732`–carbón **5,93:1**. La pareja original `#D97732`–marfil solo da **2,88:1**, por lo que no se usa como texto pequeño sobre marfil.

Los pares representativos superan contraste de texto normal WCAG AA. Componentes completos, estados hover/focus/disabled, controles de error y contenido sobre fotografía deben evaluarse de nuevo con herramientas y revisión visual.

## 3. Tipografía

- Titulares: Space Grotesk, peso 500–700, números/versales con carácter técnico sin efecto stencil.
- Texto, UI y formularios: Inter, peso 400–650.
- Ambas familias se publican con SIL Open Font License 1.1 en sus repositorios fuente consultados: [Space Grotesk OFL](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/OFL.txt), [Inter OFL](https://github.com/rsms/inter/blob/master/LICENSE.txt). Conservar los avisos/licencia en el repo.
- Alojar localmente WOFF2 con solo los pesos/alfabetos usados; incorporar Latin Extended para gallego y español, verificar acentos y Ñ. No depender de una llamada a Google Fonts en runtime.
- `font-display: swap`, fallback del sistema, `unicode-range` solo si reduce bytes sin fragmentar excesivamente; precargar únicamente la fuente/peso que aparezca en el primer viewport después de confirmar métricas de bytes.

## 4. Escala y layout

- Espaciado base de 4 px: `4, 8, 12, 16, 24, 32, 48, 64, 80, 112`.
- Radios: 4 px para campos; 8 px tarjetas/CTA; 999 px solo para chip/ícono circular deliberado.
- Contenedor general máx. 1200 px, lectura máx. 68–72ch, gutters fluidos `clamp(16px, 4vw, 64px)`.
- Grid desktop de 12 columnas, separación 24–32 px; tablet 8 columnas; móvil 4 columnas con al menos 16 px de gutter.
- Ritmo vertical por secciones y alineación de bordes; evitar centrar párrafos extensos de lectura.

## 5. Jerarquía tipográfica

Escala orientativa con tamaños fluidos y line-height expresado como proporción:

| Nivel   |                           Tamaño | Line-height | Uso                                           |
| ------- | -------------------------------: | ----------: | --------------------------------------------- |
| Display |      `clamp(2.75rem, 6vw, 5rem)` |    1.0–1.08 | Hero, una idea principal                      |
| H1      | `clamp(2.25rem, 4.5vw, 3.75rem)` |   1.05–1.12 | Título de página                              |
| H2      |    `clamp(1.75rem, 3vw, 2.5rem)` |        1.15 | Bloque/sección                                |
| H3      |                    `1.25–1.5rem` |        1.25 | Tarjeta o grupo                               |
| Lead    |                  `1.125–1.25rem` |         1.5 | Introducción                                  |
| Body    |             `1rem` (mínimo 16px) |    1.55–1.7 | Lectura/UI                                    |
| Small   |                       `0.875rem` |        1.45 | Metadata no esencial, nunca texto legal clave |

Un solo H1 visible por documento; tamaños se verifican con texto real traducido, porque el gallego/inglés pueden cambiar el ajuste de línea.

## 6. Componentes y estados

- Header con logo aprobado, navegación principal, selector de locale y control de tema; menú móvil en `<button>` con `aria-expanded`, foco atrapado solo si abre un diálogo real y cierre Escape.
- Enlace/botón primario con contraste y área táctil ≥44×44 CSS px; foco visible independiente de hover.
- Card de servicio/proyecto con categoría, título, extracto corto, etiqueta demo y acción semántica.
- Breadcrumb de detalle y ficha técnica con labels.
- Filtros de portfolio como chips `<button>` con `aria-pressed`, opción “Todos” y recuento anunciable.
- Gallery con thumbnails, textos alternativos y diálogo accesible con cerrar, Escape, anterior/siguiente y foco administrado; sin zoom obligatorio.
- Form fields con `<label>`, hint, error enlazado, `aria-invalid`, mensaje en región anunciable y foco al primer error tras submit.
- Quote wizard con stepper que comunica paso actual y progreso sin depender de color.
- Alertas de éxito/error con icono/texto y `role=status`/`role=alert` según urgencia.
- Estados de foco, hover, active, disabled, busy, error, success y empty especificados para tema claro y oscuro.

## 7. Fotografía y activos

Usar encuadres documentales de fabricación, detalle de uniones/materiales e instalación, con iluminación neutral y texturas reales. Evitar renders que se puedan confundir con portfolio de obras reales: etiquetarlos “visualización conceptual”. No atribuir imagen a persona, cliente o proyecto sin derechos y permiso acreditados.

Para cada imagen aprobada: validar derechos y crédito, escoger focal point/crop, añadir texto alternativo según función, generar tamaños responsive AVIF/WebP y fallback adecuado, reservar aspect ratio para evitar CLS, `loading="lazy"` fuera del hero y `fetchpriority="high"` solo en LCP. No guardar un único JPG/PNG grande para todas las pantallas.

## 8. Movimiento

- `prefers-reduced-motion: reduce`: apagar desplazamientos, transiciones decorativas y animación no esencial; mantener cambios de estado instantáneos y comprensibles.
- Transiciones de estado 120–200 ms, entrada de overlay ≤220 ms; sin parallax, autoplay, loops, zoom hover brusco ni animación palabra por palabra.
- No retrasar la interacción por una animación; respetar teclado/touch igual que puntero.
- Si un movimiento comunica progreso (wizard), acompañarlo con texto/estado accesible.

## 9. Tema claro/oscuro

CSS define variables semánticas, no colores de componente por literal. Tema inicial: sistema; preferencia manual: `localStorage` con valor limitado `light|dark|system` (no contiene PII). Un script temprano lee esa preferencia y aplica `data-theme` antes del contenido visible; `<meta name="color-scheme">` anuncia superficies compatibles. El control expone nombre, estado actual y valor accesible; se prueba persistencia, primera carga y cambio de preferencia del sistema.

## 10. Responsive

- Mobile-first. Navegación colapsa con teclado y touch; no depende de hover.
- Hero en móvil: título, descripción y acción antes de fotografía de apoyo; alturas no forzadas a viewport.
- Portfolio: 1 columna estrecha, 2 tablet, 3 desktop según ancho de tarjeta legible; filtros envuelven o desplazan con control, nunca cortan el contenido.
- Formulario: una columna móvil, etiquetas arriba, inputs a ancho disponible; botón visible y no tapado por controles flotantes.
- Evitar controles flotantes persistentes que tapen mensajes, foco, teclado virtual o resumen del wizard.
- Pruebas objetivo: 360×800, 390×844, 768×1024, 1280×800 y 1920×1080; zoom 200% y viewport reducido para reflow.

## Revisión visual Fase 4.7.3

El hero superior de Servicios reutiliza el recurso local `about-material-study` por su correspondencia con muestras y acabados metálicos. Se mantienen `aspect-ratio`, `srcset`, `sizes`, texto alternativo traducido y prioridad del recurso principal. Las fichas de proyecto y el configurador distinguen sus eyebrows de los títulos/leyendas para evitar duplicaciones visuales y semánticas. La evidencia está en `screenshots/phase-4-7-3/`; esto no representa una auditoría formal de accesibilidad.

## Accesibilidad de tokens y componentes - Fase 5.2

- El eyebrow de `.about-cta` usa `--color-on-accent` sobre `--color-accent-fill`; #101214/#D97732 alcanza 5,93:1. El ajuste es local a la superficie CTA.
- Se evitan `aria-label` redundantes cuando el texto visible ya nombra el control.
- `ProjectCard` permite nivel de titulo contextual: catalogo usa H2; tarjetas subordinadas mantienen H3.
- Nombre, email y telefono declaran `autocomplete` semantico.
- Las pruebas de teclado y movimiento reducido se registran en `ACCESSIBILITY_AUDIT.md`; no constituyen certificacion WCAG.
