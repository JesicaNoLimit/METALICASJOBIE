# Baseline V1 — comprobación de referencia

Fecha: 2026-12-05. Alcance: observación local de la versión académica, en solo lectura respecto de la aplicación. Los cambios de esta fase se limitan a documentación y capturas dentro de `docs/academic-v1/`.

## 1. Identidad y estado del repositorio

Verificaciones Git realizadas:

- `git show -s --format=%H v1.0.0-academic` devuelve `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- Rama activa: `feat/v2-professional-edition`.
- `main` y `feat/v2-professional-edition` apuntaban ambas a `86772b8954ce8c876c580d3f417e8837410b2aa9` al comenzar la fase.
- El árbol de trabajo estaba limpio al comenzar. No se cambió de rama ni se movieron referencias, etiquetas o commits.
- No se ejecutaron commits, merges, push ni despliegues.

Al cerrar la fase, el único cambio del árbol de trabajo previsto es la carpeta documental `docs/academic-v1/`.

## 2. Servidor y condiciones de captura

- Servidor: servidor estático de Python (`python -m http.server 8765 --directory .`), ejecutado desde la raíz del repositorio.
- URL local: `http://127.0.0.1:8765/`.
- Navegador controlado por Chrome DevTools MCP; agente de usuario Chrome 158.0.0.0 en Windows 10 64-bit, según el informe Lighthouse. El sistema es Windows.
- Screenshots: DPR 1; PNG de página completa, no recorte de viewport.
- Viewports emulados: escritorio 1920 × 1080; tablet 768 × 1024; móvil 390 × 844 (móvil y táctil habilitados solo en el preset móvil).
- Tras detectar que la primera captura de Inicio se tomó durante la animación del título, se repitió la captura de Inicio con una espera de 2,2 s. Para Contacto se esperaron 3 s por carga del mapa; el área del mapa permaneció visualmente vacía en las capturas.
- Se midió en Chrome local, no en un dispositivo físico. Las dimensiones finales de canvas de las páginas largas reflejan la barra de desplazamiento: escritorio 1905 px y tablet 753 px; las dimensiones completas se listan en el README del directorio.

La captura de página completa fija un estado visual y puede mostrar elementos `position: fixed` en una posición que se superpone con contenido al recorrer mentalmente la imagen. Se conserva como evidencia, no como una simulación exacta de una pantalla física completa.

## 3. Navegación, comportamiento y carga

| Comprobación | Resultado observado |
|---|---|
| Navegación principal entre Inicio, Sobre nosotros, Servicios y Contacto | Las cuatro rutas locales responden HTTP 200. Se comprobaron los destinos mediante solicitudes locales; no se abrieron enlaces externos de contacto. |
| Menú móvil | Al activar el elemento hamburguesa, el menú y el icono adquieren la clase `active`; al activarlo de nuevo, vuelven a cerrarse. El menú muestra ancho calculado de 160 px. |
| Galería | Fancybox 5.0 está disponible; al activar la primera imagen aparece el visor con el pie “Puertas y Ventanas”. Escape lo cierra. |
| Responsive móvil | En la medición del DOM para las cuatro páginas, el ancho de `body` fue 390 px, igual al viewport de 390 px; no se observó desbordamiento horizontal en esa comprobación. |
| Validación requerida del formulario | `form.checkValidity()` devuelve falso con los campos vacíos. |
| Validación personalizada | Se usaron datos sintéticos locales con nombre de un carácter, correo de dominio reservado `.invalid` y texto de prueba. Se mostró el error de nombre mínimo de 3 letras. Se interceptó `fetch` y el número de llamadas fue cero; no se transmitieron datos. |
| Envío real | No se realizó. |
| WhatsApp, teléfono o llamada externa | No se activaron. |
| Botón de subir | Está presente en HTML en tres páginas, pero no se midió su interacción durante esta fase. |

### Consola y recursos

- No se observaron errores de consola en la navegación ordinaria de las cuatro páginas, excepto el 404 de `favicon.ico` registrado por Lighthouse.
- `favicon.ico` no está en el inventario del repositorio y las páginas no declaran un icono alternativo; Lighthouse lo solicitó y recibió HTTP 404.
- Los archivos locales cargados durante la observación respondieron HTTP 200 y no se detectaron imágenes rotas en la consulta de `HTMLImageElement`.
- Fancybox CSS/JS de jsDelivr devolvieron HTTP 200.
- El `iframe` de Google Maps y varios recursos de Maps/Google devolvieron HTTP 200. Sin embargo, el área del mapa aparece vacía en las capturas de Contacto. El estado visual no se pudo explicar con certeza.
- La carga de las páginas de Servicios y Contacto sí produjo solicitudes automáticas a jsDelivr y Google Maps. No se enviaron datos del formulario ni se abrió WhatsApp. Estas solicitudes de subrecursos son parte de la carga normal del sitio y se registran aquí para transparencia.

## 4. Lighthouse y rendimiento

Lighthouse 13.6.0, modo `navigation`, portada local `index.html`. Los JSON/HTML originales están en `reports/`.

| Perfil solicitado | Accesibilidad | Buenas prácticas | SEO | Agentic browsing | Fallos de auditoría |
|---|---:|---:|---:|---:|---|
| Móvil | 100 | 96 | 91 | 100 | `errors-in-console`; `meta-description` |
| Escritorio | 100 | 96 | 91 | 100 | `errors-in-console`; `meta-description` |

Detalles de entorno de Lighthouse extraídos de los informes: escritorio usa screen emulation 1350 × 940, DPR 1; móvil usa 412 × 823, DPR 1,75. Chrome informa el mismo 404 de `http://127.0.0.1:8765/favicon.ico`. La auditoría SEO marca ausencia de meta descripción.

La herramienta Lighthouse disponible no informa categoría de rendimiento. Se registró una traza separada, no una puntuación Lighthouse: perfil móvil 390 × 844, DPR 1, CPU ralentizada 4×, red Fast 3G y caché desactivada para la recarga. Resultado observado en esa ejecución: LCP 14.294 ms, CLS 0,00; sin datos de campo/CrUX. Insights estiman 1,9 MB de ahorro potencial de transferencia de imágenes y 2,2 MB de bytes asociados a caché, además de bloqueo de renderizado con ahorro estimado de 1.148 ms de FCP. Son estimaciones de una traza de laboratorio y no garantías de mejora.

No se obtuvieron puntuaciones por página para las otras tres rutas. Contacto y Servicios contienen recursos de terceros, por lo que no se repitió Lighthouse en esas rutas para evitar nuevas recargas de dichos recursos. No se dispone de INP de campo ni de datos de usuarios reales.

## 5. Limitaciones visuales y funcionales observadas

- En escritorio, el CTA de Inicio ocupa un bloque muy grande por su tipografía de 55 px y padding de 60/90 px.
- En móvil, el control flotante de WhatsApp se superpone al contenido de Servicios y al formulario de Contacto en las capturas completas.
- Las imágenes de galería aparecen oscurecidas por `brightness(0.6)` hasta hover; en dispositivos táctiles no existe hover persistente, aunque el visor abre al tocar la imagen.
- El mapa queda como un bloque vacío en la captura aunque las solicitudes de Maps observadas devuelven 200; no se diagnostica la causa.
- La portada tiene una animación de título. La captura final de Inicio se tomó después de esperar 2,2 s para permitir que aparezcan las cuatro palabras.
- No se realizó evaluación con lector de pantalla, teclado de extremo a extremo, axe u otro validador de accesibilidad; las puntuaciones Lighthouse no sustituyen esa evaluación.
- No se comprobó la recepción final del formulario, los datos reales del número/mapa, ni el comportamiento de servicios externos bajo fallos de red.
