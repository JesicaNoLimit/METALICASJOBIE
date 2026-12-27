# Procedencia de imágenes — Fase 4.7.2

## Declaración

Los masters numerados disponibles (`01.png`–`21.png`, con la excepción de `04.png`, no recibido) se identifican como imágenes originales generadas por la desarrolladora mediante ChatGPT Image Generation para este proyecto demostrativo. Fecha de producción indicada: **6 de diciembre de 2026**. Las escenas son visualizaciones conceptuales; no documentan encargos, instalaciones, clientes, obras ni actividad de una empresa operativa.

La herramienta se registra con el nombre proporcionado. No se dispone de prompts exactos, identificadores individuales de generación ni comprobantes de las condiciones/licencias aplicables a cada salida; no se atribuyen ni inventan. La comprobación de derechos y condiciones de uso continúa pendiente antes de publicar.

## Identificación y transformación

Los SHA-256, bytes, dimensiones, asignación visual y estado de uso de cada master se mantienen en [IMAGE_ASSET_INVENTORY.md](IMAGE_ASSET_INVENTORY.md). Cada imagen integrada conserva `credit: ChatGPT Image Generation`, `demonstration: true`, `rightsStatus: pending` y una referencia interna de procedencia con fecha y número. Los SVG de marca anteriores conservan su propio origen y no se reclasifican como salidas raster.

La generación de variantes se reproduce con Sharp local, usando recorte centrado a proporciones 3:2 o 4:3 según el destino, orientación automática, conversión sRGB y codificación AVIF (quality 64, effort 6) y WebP (quality 83, effort 5). Se mantienen los PNG maestros sin modificación en `image-sources/originals/`; la salida optimizada se encuentra bajo `public/images/optimized/`. Las variantes no contienen chunks privados ni metadatos de origen que no sean necesarios. Los hashes verifican los originales; no se afirma que cada derivado tenga checksum documentado individualmente.

## Uso y límites

La imagen 21 se incorporó al concepto existente «Precisión» porque representa un objeto decorativo calado. El contenido localizado se ajustó para identificarlo como brasero conceptual y no afirmar fabricación, uso seguro ni resistencia térmica. La imagen 18 representa un portón ornamental y se utiliza como visual conceptual de cerramientos; su alt lo describe como portón, no como ventana.

Las imágenes 11, 15, 19 y 20 no se incorporan a la interfaz actual. Se conservan como masters, sin borrar ni sobrescribir. La imagen 04 no está disponible en el repositorio a la fecha de esta fase y no se ha clasificado.

Antes de publicación: confirmar condiciones de uso de las imágenes generadas, procedencia completa si se conserva, revisar atribución requerida, inspeccionar los resultados, confirmar el tratamiento transparente de imágenes de IA y someter todo ello a revisión legal. La aceptación visual en esta fase no equivale a aprobación de derechos.

## Preservación de masters en Git

Los veinte masters disponibles se preservan sin transformación en `image-sources/originals/`, fuera de la ruta pública. Sus SHA-256 fueron recalculados para el checkpoint de Fase 5.1 y coinciden con el inventario documentado. Se conservarán separados de `public/images/optimized/`, que contiene 136 derivados AVIF/WebP. `04.png` continúa ausente. Aunque esta separación permite reconstruir derivados, la presencia en Git no certifica derechos exclusivos, ausencia de similitud con salidas de terceros ni aprobación para publicación. La revisión de condiciones de uso y derechos queda pendiente.
