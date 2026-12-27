# Plan de producción de recursos visuales

## Consolidación Fase 4.7.1

El inventario deduplicado de producción, con 20 masters propuestos, reutilización de assets por categoría, prompts, alts ES/GL/EN, dimensiones, recortes, cuotas de peso y procedencia está en [IMAGE_PRODUCTION_MANIFEST.md](IMAGE_PRODUCTION_MANIFEST.md). Ese manifiesto es la referencia operativa para la Fase 4.7.2. No se generaron ni descargaron imágenes durante la revisión integrada.

## Extensión Fase 4.4 — seis proyectos conceptuales

Los SVG actuales son recursos originales en `public/images/projects/<projectId>/`. Cada concepto tiene `hero.svg`, `gallery-01.svg` y `detail-01.svg`, todos con lienzo 1200×900 (4:3), alt traducido, dimensiones reservadas y etiqueta `demonstration: true`. Son ilustraciones vectoriales, no fotografías ni evidencia de obra ejecutada. Los prompts siguientes se refieren a futuras ilustraciones generadas, nunca a documentación de trabajos reales.

| ID / archivos sugeridos                                                  | Uso y composición                                                                                                                     | Dirección / prompt de generación                                                                                                                                                                                                                                                                                     | Alt candidato (es)                                                                          | Optimización                                                                                         |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `suspended-staircase` — `hero.avif`, `gallery-01.avif`, `detail-01.avif` | Ficha Escalera suspendida: portada diagonal; vista secundaria de peldaños; detalle gráfico de unión abstracta. 4:3, master 1800×1350. | Ilustración arquitectónica conceptual de una escalera metálica interior, perspectiva ascendente, peldaños oscuros y perfiles geométricos legibles, carbón y acero con pequeño reflejo cobre; sin personas, contexto identificable, texto ni pretensión de cálculo estructural; no presentar como fotografía de obra. | Ilustración conceptual de una escalera metálica contemporánea en diagonal.                  | AVIF/WebP local responsive, `width`/`height`, `srcset` a 1200/800/480; carga diferida bajo el hero.  |
| `industrial-loft` — `hero.avif`, `gallery-01.avif`, `detail-01.avif`     | Loft industrial: composición de división interior; vista de cuadrícula de perfiles y vidrio; detalle de encuentro. 4:3, 1800×1350.    | Render editorial conceptual de una división interior abstracta con perfilería metálica negra y paños de vidrio, arquitectura sin dirección ni edificio reconocible, luz lateral, paleta grafito/acero; sin logotipos, personas ni referencias a cliente; claramente una visualización.                               | Ilustración conceptual de divisiones interiores con perfiles metálicos y vidrio.            | Igual: derivados locales AVIF/WebP y dimensiones; no cargar versiones grandes en miniaturas.         |
| `modular-pergola` — `hero.avif`, `gallery-01.avif`, `detail-01.avif`     | Pérgola modular: vista exterior conceptual sin ubicación; retícula modular; detalle de ritmo de perfiles. 4:3, 1800×1350.             | Ilustración de diseño de una pérgola modular abstracta en un patio neutro no reconocible, perfiles metálicos oscuros, sombras geométricas y acento cálido cobre; no insinuar obra instalada o resistencia climática, sin marcas ni personas.                                                                         | Ilustración conceptual de una pérgola metálica modular sobre un espacio exterior abstracto. | Variantes responsive locales; `loading=lazy` para galería; compresión visual revisada a tamaño real. |
| `modular-structure` — `hero.avif`, `gallery-01.avif`, `detail-01.avif`   | Estructura modular: portada de perfiles geométricos; esquema de módulos; detalle de cruce. 4:3, 1800×1350.                            | Visualización tridimensional editorial de un sistema modular de perfiles de acero como ejercicio geométrico, fondo carbón sin emplazamiento, conexiones representadas de forma esquemática y no calculada; no afirmar capacidad estructural ni uso certificado.                                                      | Ilustración conceptual de una composición modular de perfiles metálicos.                    | Versiones AVIF/WebP locales con ratio 4:3 y carga diferida; conservar SVG fuente editable.           |
| `horizon-railing` — `hero.avif`, `gallery-01.avif`, `detail-01.avif`     | Horizonte: barandilla abstracta en línea horizontal; estudio de montantes; detalle visual de pasamanos. 4:3, 1800×1350.               | Ilustración arquitectónica conceptual de una barandilla metálica contemporánea vista en perspectiva con horizonte abstracto, líneas limpias y contraste acero/carbón; no mostrar instalación real ni sugerir cumplimiento de normativa o seguridad.                                                                  | Ilustración conceptual de una barandilla metálica de líneas horizontales.                   | Master y derivados responsive locales, crop sin ocultar el concepto, dimensiones explícitas.         |
| `precision-part` — `hero.avif`, `gallery-01.avif`, `detail-01.avif`      | Precisión: pieza personalizada abstracta; vista complementaria rotada; detalle de borde/acabado no técnico. 4:3, 1800×1350.           | Naturaleza muerta de render conceptual de una pieza metálica personalizada no funcional, forma abstracta de precisión, acero cepillado y acento cobrizo, fondo neutro editorial; sin marcas, mediciones, tolerancias, taller identificable o afirmación de fabricación real.                                         | Ilustración conceptual de una pieza metálica personalizada sobre fondo neutro.              | AVIF/WebP generados localmente; no rasterizar el SVG vectorial original si no mejora calidad/peso.   |

Los candidatos de alt describen la representación como conceptual. Cada traducción de alt debe revisarse junto con la imagen final. Antes de generar o integrar bitmaps: confirmar autorización, procedencia/licencia, etiquetado de imagen generada, ausencia de elementos que parezcan clientes/obras reales y revisión de derechos. No reutilizar imágenes académicas con permisos inciertos.

## Extensión Fase 4.3: Nosotros y detalle de servicios

No se han creado bitmaps ni descargado imágenes. Las páginas usan `AboutIllustration.astro` y `ServiceArtwork.astro`, SVG originales generados localmente. Las proporciones se reservan en CSS y el SVG no añade solicitudes de red ni necesita optimización raster.

### `about-material-study` (opcional, condicionado a derechos/aprobación)

- **Archivo sugerido:** `public/images/about/material-study.avif`.
- **Página/sección:** Nosotros, hero editorial de identidad material.
- **Finalidad:** aportar una imagen atmosférica que complemente la ilustración abstracta, sin sugerir instalación o empresa real.
- **Composición/estilo:** primer plano abstracto de perfiles metálicos sin contexto de cliente, obra, maquinaria identificable o ubicación; luz lateral, paleta carbón/acero/cobre.
- **Relación/resolución:** 4:3, máster 1600×1200; derivados 960, 640 y 400 px.
- **Prompt:** «Ilustración editorial conceptual, no fotografía documental, de perfiles geométricos de acero y aluminio formando una composición arquitectónica abstracta; sin edificio reconocible, personas, herramientas, marcas, texto ni contexto de trabajo real; iluminación lateral controlada, carbón y grafito con reflejos acero y un acento cobre, estética industrial editorial premium.»
- **Alt candidato:** «Composición conceptual de perfiles metálicos en tonos oscuros.»
- **Optimización:** AVIF con WebP de fallback solo si se genera y aprueba; dimensiones intrínsecas, `srcset` con Astro Image, crop responsive; prioridad solo si la imagen pasa a ocupar LCP. No cargar hasta aprobar generación y presentación como conceptual.

### Recursos reutilizados como placeholders de fichas de servicio

Las cuatro fichas referencian las ilustraciones existentes `ServiceArtwork` por categoría; son SVG procedurales compartidos con Inicio/Servicios. No se generan archivos duplicados por idioma. Si se reemplazan por bitmaps aprobados, usar los prompts y metadatos de `service-doors-windows`, `service-railing-stairs`, `service-metal-structure` y `service-repair-fabrication` más abajo en este plan. Cada recurso debe llevar alt traducido, etiqueta de imagen conceptual, ratio reservado 4:3 y derivados responsivos con carga diferida bajo el hero. En la ficha hero se priorizará el recurso solo cuando Lighthouse confirme que contribuye al LCP; de lo contrario, carga diferida.

No se han descargado ni generado fotografías en esta fase. Los SVG de la marca, el hero, las categorías y el estado vacío son dibujos vectoriales originales y conceptuales; no representan obras verificadas. No se reutiliza material académico mientras sus derechos continúen sin confirmar.

## Recursos pendientes

### `hero-metal-architecture`

- **Archivo sugerido:** `public/images/home/hero-metal-architecture.avif` (fallback WebP).
- **Página/sección:** Inicio, hero.
- **Finalidad:** recurso principal de impacto; sustituir o complementar la ilustración vectorial conceptual solo tras su aprobación.
- **Composición:** detalle arquitectónico abstracto de una estructura de acero negro, ángulo oblicuo, perfiles en primer plano y espacio negativo a la izquierda para composición editorial; sin personas reconocibles, marcas ni contexto que sugiera encargo real.
- **Estilo:** imagen generada para negocio ficticio, fotografía industrial cinematográfica, carbón/acero con acento cobre, luz lateral controlada, textura realista, sin texto.
- **Relación/resolución:** 3:2, máster 2400×1600; derivadas 1600, 1200, 800 y 480 px de ancho.
- **Prompt:** “Imagen editorial para una empresa ficticia de diseño metálico: composición arquitectónica abstracta de perfiles de acero negro formando un marco estructural contemporáneo, vista oblicua desde el interior, líneas geométricas limpias, textura de acero cepillado, luz lateral cinematográfica tenue con reflejos cálidos cobrizos, paleta carbón, grafito y acero, fondo de taller arquitectónico sobrio, fotografía de alta calidad, sin personas, sin logotipos, sin texto, sin marcas, sin elementos que identifiquen una obra o cliente real. Debe leerse como visualización conceptual, no como evidencia de un trabajo realizado.”
- **Alt candidato:** “Visualización conceptual de una estructura arquitectónica formada por perfiles metálicos.” Si es decorativa junto al titular, usar `alt=""`.
- **Optimización:** Astro Image local, AVIF y WebP responsive, tamaños explícitos, aspect ratio 3:2, `fetchpriority="high"` solo si queda como LCP; conservar SVG actual como fallback conceptual hasta autorizar el recurso.

### `service-door-window`

- **Archivo sugerido:** `public/images/services/door-window-detail.avif`.
- **Página/sección:** Inicio, categoría puertas y ventanas; futura página Servicios.
- **Finalidad:** apoyo visual conceptual para una categoría.
- **Composición/estilo:** encuentro de perfiles de ventana negra, detalle de esquina y reflejo neutro, sin edificio identificable ni personas; estética editorial industrial carbón/acero.
- **Relación/resolución:** 4:3, máster 1600×1200; anchos 960, 640 y 400 px.
- **Prompt:** “Visualización conceptual, detalle cercano de un marco de ventana contemporáneo construido con perfilería metálica negra, unión angular precisa, cristal con reflejo abstracto de luz, fondo neutro sin localización reconocible, fotografía editorial industrial, carbón y acero, iluminación suave con un pequeño reflejo cobre, sin personas, logotipos, texto ni marcas, no sugerir instalación real.”
- **Alt candidato:** “Detalle conceptual de una unión angular de perfilería metálica negra.”
- **Optimización:** AVIF/WebP con fallback, proporción fija 4:3, carga diferida bajo el primer viewport.

### `service-railing-stairs`

- **Archivo sugerido:** `public/images/services/railing-stairs.avif`.
- **Página/sección:** Inicio, categoría barandillas y escaleras; futura página Servicios.
- **Finalidad:** ilustrar recorrido, protección y geometría.
- **Composición/estilo:** escalera metálica abstracta en diagonal, barandilla lineal, arquitectura sin emplazamiento concreto, luz natural dura controlada.
- **Relación/resolución:** 4:3, máster 1600×1200; anchos 960, 640 y 400 px.
- **Prompt:** “Escalera arquitectónica conceptual de acero oscuro con barandilla de líneas finas, vista desde abajo hacia arriba, geometría rigurosa, muros neutros sin señales de ubicación, luz lateral y sombra definida, fotografía editorial contemporánea, carbón, acero y pequeños reflejos cobrizos; sin personas, texto, marcas ni afirmaciones de instalación real.”
- **Alt candidato:** “Visualización conceptual de una escalera metálica con barandilla lineal.”
- **Optimización:** AVIF/WebP, `width`/`height`, `loading="lazy"`, crop responsive centrado en la diagonal.

### `service-metal-structure`

- **Archivo sugerido:** `public/images/services/metal-structure.avif`.
- **Página/sección:** Inicio, estructuras metálicas; futuras páginas de Servicios y Portfolio conceptual.
- **Finalidad:** explicar visualmente soporte y triangulación.
- **Composición/estilo:** cercha/estructura abstracta observada en perspectiva, interior controlado sin paisaje industrial identificable.
- **Relación/resolución:** 4:3, máster 1600×1200; anchos 960, 640 y 400 px.
- **Prompt:** “Visualización conceptual de una cercha metálica geométrica en perspectiva, uniones y diagonales visibles, escala arquitectónica sugerida sin edificio reconocible, iluminación dramática pero legible, acero cepillado en tonos carbón y grafito con reflejo cobre discreto, sin operarios, logotipos, texto o contexto de obra real.”
- **Alt candidato:** “Esquema visual conceptual de una estructura metálica triangulada.”
- **Optimización:** AVIF/WebP, proporción reservada 4:3, lazy loading.

### `service-repair-fabrication`

- **Archivo sugerido:** `public/images/services/repair-fabrication.avif`.
- **Página/sección:** Inicio, reparación y fabricación; futura página Servicios.
- **Finalidad:** mostrar detalle de material y proceso sin implicar actividad real.
- **Composición/estilo:** banco de trabajo limpio y fragmento de metal trabajado; no mostrar rostros, marcas o taller identificable.
- **Relación/resolución:** 4:3, máster 1600×1200; anchos 960, 640 y 400 px.
- **Prompt:** “Imagen conceptual de fabricación metálica en un banco de trabajo ordenado, detalle de perfiles y piezas de acero con herramientas genéricas desenfocadas, luz cinematográfica controlada, chispa mínima opcional y segura, paleta carbón/grafito/acero con acento cobre, sin personas identificables, sin logotipos o texto, sin fingir evidencia de un encargo real.”
- **Alt candidato:** “Detalle conceptual de piezas metálicas sobre una mesa de trabajo.”
- **Optimización:** AVIF/WebP responsive, `loading="lazy"`, dimensiones intrínsecas.

### `portfolio-editorial-placeholders` (opcional)

- **Archivo sugerido:** `public/images/portfolio/concept-grid-01.avif`.
- **Página/sección:** Portfolio, estado vacío o cubierta introductoria; solo si aporta valor frente al SVG existente.
- **Finalidad:** textura editorial abstracta sin crear una obra o cliente ficticios.
- **Composición/estilo:** líneas y planos arquitectónicos sin objeto atribuible, variaciones carbón/acero/cobre.
- **Relación/resolución:** 16:9, máster 1920×1080; anchos 1200, 800 y 480 px.
- **Prompt:** “Composición gráfica abstracta inspirada en planos técnicos y perfiles metálicos, líneas estructurales y planos de acero sobre carbón, acento cobre mínimo, estética editorial industrial, sin edificios reconocibles, objetos atribuibles, texto, logotipos ni apariencia de fotografía de un proyecto construido.”
- **Alt candidato:** “Composición gráfica abstracta inspirada en planos técnicos.”
- **Optimización:** considerar conservar el SVG actual; si se genera raster, AVIF/WebP responsive y lazy.

## Flujo de aprobación

Antes de incorporar cualquier recurso, registrar proveedor/origen, licencia o autorización, crédito exigido, carácter generado/conceptual y decisión de uso. Revisar visualmente sesgos y artefactos, aprobar alt según contexto, generar derivados con Astro Image y comparar inventario equivalente con V1. Los objetivos de reducción de peso son objetivos, no resultados. No añadir metadatos de autoría empresarial no verificables.

## Resultado de producción — Fase 4.7.2

La producción se realizó desde los masters generados entregados localmente, no desde fotografías descargadas. El inventario original contenía 20 archivos numerados (faltaba `04.png`); las correspondencias reales y las imágenes que no se utilizaron se detallan en [IMAGE_ASSET_INVENTORY.md](IMAGE_ASSET_INVENTORY.md). La colección inicial de 20 masters propuestos queda reemplazada por las asignaciones según el contenido observado. No solicitar los cuatro masters adicionales previstos para categorías: las imágenes de categorías reutilizan coherentemente recursos ya asignados a proyectos/servicios.

Las asignaciones efectivas, resoluciones, formatos, reducción y procedencia se documentan en [IMAGE_OPTIMIZATION_REPORT.md](IMAGE_OPTIMIZATION_REPORT.md) y [IMAGE_PROVENANCE.md](IMAGE_PROVENANCE.md). La fecha registrada por la desarrolladora es 2026-12-06. Los derechos y términos de uso continúan pendientes, aunque los recursos se marquen como demostrativos.
