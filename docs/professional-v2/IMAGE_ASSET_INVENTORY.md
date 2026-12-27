# Inventario de recursos visuales — Fase 4.7.2

## Alcance e inspección

Se localizaron 20 de las 21 imágenes anunciadas. Todas las disponibles son PNG RGB de 1536 × 1024 px (3:2). El archivo `04.png` no estaba presente ni en `public/images/` ni en `image-sources/originals/` durante el inventario; queda pendiente de recepción e inspección y no se ha suplido. Los originales disponibles se conservan sin cambios en `image-sources/originals/`; las variantes públicas están en `public/images/optimized/`.

La descripción visual se basa en inspección de contacto y páginas renderizadas. Las dimensiones, bytes y SHA-256 se obtienen mediante `scripts/image-inventory.mjs`. La revisión visual no atribuye realidad comercial a ninguna escena.

## Correspondencias según contenido observado

| Original | Contenido observado                                                     | ID / destino optimizado                 | Uso integrado                                                      | Estado                                                                                      |
| -------- | ----------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 01.png   | Encuentro de perfiles angulares con placas cobrizas                     | `home-hero`; `project-structure-detail` | Hero de Inicio; detalle del concepto Estructura modular            | Aceptada; reutilizada en dos recortes                                                       |
| 02.png   | Muestras de placas y acabados metálicos                                 | `about-material-study`                  | Imagen editorial de Nosotros                                       | Aceptada                                                                                    |
| 03.png   | Escalera interior moderna de peldaños abiertos                          | `project-suspended-staircase`           | Portada y tarjeta del concepto Escalera suspendida                 | Aceptada                                                                                    |
| 04.png   | No disponible                                                           | —                                       | —                                                                  | Pendiente; no inventar                                                                      |
| 05.png   | Pérgola modular con comedor y luz cálida de atardecer                   | `project-modular-pergola`               | Portada del concepto Pérgola modular y servicio de estructuras     | Aceptada con uso limitado por su dominante cálida                                           |
| 06.png   | Entramado exterior amplio de perfiles metálicos                         | `project-modular-structure`             | Portada del concepto Estructura modular y servicio de estructuras  | Aceptada                                                                                    |
| 07.png   | Barandilla horizontal exterior ante un horizonte al atardecer           | `service-railings-stairs`               | Imagen de categoría del servicio Barandillas y escaleras           | Aceptada; no usada como prueba de instalación                                               |
| 08.png   | Primer plano de pasamanos y montantes                                   | `project-horizon-detail`                | Galería de Horizonte                                               | Aceptada                                                                                    |
| 09.png   | Soldadura con careta y equipo de protección; persona no identificable   | `service-repair-fabrication`            | Servicio de reparaciones/fabricación; galería de Precisión         | Aceptada como visualización conceptual, no evidencia de taller                              |
| 10.png   | Escalera metálica interior iluminada                                    | `project-staircase-detail`              | Galería de Escalera suspendida                                     | Aceptada                                                                                    |
| 11.png   | Interior tipo loft con escalera, similar en tema a 12 y 16              | —                                       | Ninguno                                                            | No usada: redundante y menor necesidad de otro recurso de loft                              |
| 12.png   | Escalera en interior industrial                                         | `project-loft-detail`                   | Galería de Loft industrial                                         | Aceptada como vista complementaria                                                          |
| 13.png   | Interior amplio tipo loft con ventanas enmarcadas y estructura metálica | `project-industrial-loft`               | Portada de Loft industrial                                         | Aceptada                                                                                    |
| 14.png   | Pérgola con lamas y paneles laterales                                   | `project-pergola-detail`                | Galería de Pérgola modular                                         | Aceptada; complementa a 05 sin duplicar archivo                                             |
| 15.png   | Composición de pérgola/patio muy similar a 14                           | —                                       | Ninguno                                                            | No usada: redundante con 05 y 14                                                            |
| 16.png   | Interior tipo loft con estructura de mezzanine y ventanales             | `project-loft-secondary`                | Galería de Loft industrial                                         | Aceptada                                                                                    |
| 17.png   | Barandilla ante horizonte costero al atardecer                          | `project-horizon-railing`               | Portada de Horizonte                                               | Aceptada; uso acotado para contener repeticiones de atardeceres                             |
| 18.png   | Portón ornamental exterior de metal recortado                           | `service-doors-windows`                 | Categoría conceptual Puertas y ventanas, como cerramiento metálico | Aceptada; la imagen representa un portón, no una ventana                                    |
| 19.png   | Escalera exterior ornamental de estilo distinto al sistema editorial    | —                                       | Ninguno                                                            | No usada: diferencia estilística y redundancia temática                                     |
| 20.png   | Pérgola/comedor en escena residencial cálida                            | —                                       | Ninguno                                                            | No usada: redundante y con excesivo peso de ambiente residencial                            |
| 21.png   | Brasero decorativo de metal calado con siluetas                         | `project-precision-part`                | Portada del concepto Precisión                                     | Aceptada como uso adicional solicitado; el copy aclara que no implica uso/seguridad térmica |

Los cuatro recursos de servicio se reutilizan desde imágenes clasificadas para cada categoría; no se generan masters adicionales. La portada industrial de Inicio (#01) y el detalle de estructura (#01, recorte 4:3) reutilizan el mismo original sin duplicarlo. No se añadió ningún proyecto.

## Datos técnicos y checksums de originales

El inventario se calculó después de la conversión y coincide con los archivos originales preservados. Hashes SHA-256:

| Archivo | Dimensiones / formato |     Bytes | SHA-256                                                            |
| ------- | --------------------: | --------: | ------------------------------------------------------------------ |
| 01.png  |       1536 × 1024 PNG | 2,205,712 | `decb1ba6a0ac906a25fba31951cc3e9f701b84b2ccd8806b7b0825f0686e1621` |
| 02.png  |       1536 × 1024 PNG | 2,303,614 | `f934eed281e8db4d766f0b41ca81ca41f71c76890b33b4f29e43ed4bc1699fb0` |
| 03.png  |       1536 × 1024 PNG | 2,404,297 | `cd82c37e4cbd94230e69b9c4bfdb882b6c96d63104f86a62418c3cbeeb275a65` |
| 05.png  |       1536 × 1024 PNG | 2,568,743 | `da09adf3f99fab20319ea39e616dba125a81a38c26b54d5df75d4980bc7890b5` |
| 06.png  |       1536 × 1024 PNG | 2,362,329 | `d14801f46281a34419fd4b7f10ba1702b7b18b4e2b0d38e2900fb714fd04573e` |
| 07.png  |       1536 × 1024 PNG | 2,404,069 | `270c196b862c682e29b1f68cbfc435e3fe120bfe066e0e9b0a1dbc58c80efd5b` |
| 08.png  |       1536 × 1024 PNG | 2,217,484 | `355b609469aaa1b936fad6bcaf0a24310b2500a0c0d13a1256a4ba238099c7b4` |
| 09.png  |       1536 × 1024 PNG | 2,524,835 | `02ac48857030051c0e922d5da9ebf891afd3b7ca1eb94d329a062e557b4b3371` |
| 10.png  |       1536 × 1024 PNG | 2,684,148 | `6cbdd9d6f6c3f95f59002abbe53d264c8795fc48543b13190e7647885025a13e` |
| 11.png  |       1536 × 1024 PNG | 2,573,455 | `5b590197b3f8546922516c35413a0e17854651f64d6aba3c824e841b465790eb` |
| 12.png  |       1536 × 1024 PNG | 2,844,319 | `e6555cf02c2990121a51b30306af7d523adaa89ec855e8d518f9f39a9909746c` |
| 13.png  |       1536 × 1024 PNG | 2,967,827 | `b53e212448f7b2fe1e03e194af1a6190320fd1ba0add16001b2424359d69aedb` |
| 14.png  |       1536 × 1024 PNG | 2,959,477 | `674d6b2223641101c87d3735d64eb0bf4bf645be94804aab7c1ce567a5407f8a` |
| 15.png  |       1536 × 1024 PNG | 2,803,759 | `38ba04d9556e6795fb4c417a233a3f0885eef77f43523af3192adb2c10ee3c31` |
| 16.png  |       1536 × 1024 PNG | 2,908,309 | `796121e69dd4dd603625c0199ef3f6f08cc48a5172ea3fc00e7a818fa5b2c05e` |
| 17.png  |       1536 × 1024 PNG | 2,395,867 | `f552e99bdbb2e66661e0bda5dcb30c6e9f86db240025c556ed231e7cb8b96aae` |
| 18.png  |       1536 × 1024 PNG | 2,872,747 | `3f796e417d557646fa03d87152b695518d9d82a5ac3774bbc1361fb7dc957a61` |
| 19.png  |       1536 × 1024 PNG | 3,104,091 | `87dc0996ae4dace127f1edb65c67d54fa01db6709f2ad89da9d8a292b5b42e79` |
| 20.png  |       1536 × 1024 PNG | 2,710,365 | `6e23da33162dee8ab725dee41c82c576e2a0d6fac0aa332fb0d6cd9e24623be1` |
| 21.png  |       1536 × 1024 PNG | 2,600,021 | `3c3a5361299288b0d50de3cf71c7099befd189043a4731abc7c47b0fb359038e` |

**Total disponible:** 20 archivos, 52,415,468 bytes. Todos los masters mostraron artefactos menores propios de imágenes generadas (detalles finos, reflejos y elementos ambientales); no se detectaron archivos ilegibles. La adecuación visual se aceptó caso por caso para los destinos indicados. Los cuatro no usados permanecen intactos.

## Variantes

Hay 17 grupos estables de derivados, 136 archivos en total (cada grupo genera cuatro anchos, en AVIF y WebP). Los grupos cubren 16 originales únicos; #01 tiene dos encuadres/destinos. Dimensiones de salida: hero 480, 768, 1200 y 1536 px de ancho a 3:2; contenido 400, 640, 960 y 1200 px a 4:3. No se amplía por encima del original. Se eliminan chunks/metadatos no necesarios al recodificar y se convierte a sRGB.

Los originales usados suman 41,223,798 bytes; las 136 variantes suman 11,629,900 bytes, una reducción de almacenamiento agregado de **71.79 %** frente a esos masters únicos. Es una comparación de conjunto de variantes (ambos formatos y tamaños), no bytes transferidos por visita: el navegador selecciona un formato y un ancho adecuado. Inventario reproducible: `node scripts/image-inventory.mjs`; generación: `npm run images:optimize`.
