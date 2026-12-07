# Protocolo manual de tecnologías de asistencia

## Estado de disponibilidad

- Sistema: Windows 11.
- Narrador de Windows: el ejecutable del sistema está presente; no se inició porque el canal actual no permite verificar de forma fiable la salida hablada ni los anuncios.
- NVDA: no se encontró instalado. No se instaló software de sistema.
- Chromium: disponible para pruebas Playwright y para inspección del árbol de accesibilidad. Esta inspección no equivale a usar un lector de pantalla.

## Configuración sugerida para la desarrolladora

Usar Windows Narrator con Microsoft Edge o NVDA con Firefox/Chrome en una sesión local interactiva. Registrar lector y versión, navegador y versión, sistema, idioma y tema. Usar exclusivamente los datos ficticios incluidos en la guía; no enviar datos fuera del entorno local. Mantener el sitio servido desde build/preview estático.

## Recorridos a verificar

1. **Navegación global**: desde `/`, recorrer salto, marca, menú, navegación, idioma, tema y CTA solo con teclado y lector. Confirmar landmarks y estado `aria-current`. Cambiar a GL y EN; confirmar idioma anunciado y ruta equivalente.
2. **Menú móvil**: reducir viewport, abrir con Enter/Espacio, recorrer enlaces, cerrar con Escape, verificar retorno de foco y que el nombre del botón cambia entre abrir/cerrar. Repetir con JavaScript desactivado para escuchar la navegación alternativa.
3. **Portfolio**: usar los botones de categoría, escuchar el estado pulsado y el contador; activar estado vacío si se dispone de filtros extendidos; recorrer enlaces de proyecto y confirmar que su nombre corresponde al ordinal/título.
4. **Galería**: abrir un botón con Enter, comprobar que el diálogo se anuncia con nombre, recorrer controles, confirmar imagen actual/total y texto alternativo, cerrar con Escape y comprobar restauración de foco.
5. **Configurador**: en cada paso comprobar encabezado enfocado, progreso, grupo/leyenda, nombres/estados, instrucciones y campos condicionales. Avanzar con datos ficticios; provocar errores y escuchar cada asociación, corregirlos, editar desde el resumen y verificar el mensaje de simulación. Reiniciar y comprobar que el contenido introducido desaparece.
6. **FAQ y legales**: abrir/cerrar `details` con teclado; navegar índice/encabezados; confirmar lenguaje comprensible y que títulos/landmarks permiten orientación.
7. **Temas y movimiento**: cambiar entre sistema/claro/oscuro; comprobar estados anunciados y persistencia de preferencia. Con movimiento reducido verificar que no hay animación necesaria para encontrar información.

## Datos y reporte

Usar solo `Persona Ficticia`, `demo@example.invalid` y descripciones de prueba. No rellenar datos reales ni ejecutar un envío real. Registrar por paso: acción, anuncio oído, expectativa, resultado, lector/navegador y defectos. No marcar el recorrido como aprobado si solo se inspeccionó el DOM. Adjuntar notas o captura redactada de la configuración, sin información personal.

## Criterios de salida

- No se pierde el foco ni se crean trampas.
- Los estados y errores se anuncian una vez y tienen contexto.
- El nombre accesible conserva el texto visible.
- El usuario puede completar y revisar todos los recorridos sin ratón.
- La confirmación indica claramente que la simulación no transmite datos.
- Registrar defectos y repetir el recorrido tras corregirlos.
