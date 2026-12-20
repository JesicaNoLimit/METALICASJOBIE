# Higiene del repositorio — Fase 6.1

## Elementos conservados y excluidos

- Conservados: código, lockfile, workflow, pruebas y documentación seleccionada de las fases autorizadas; capturas comparativas y legales tras inspección.
- Fuera del commit: `debug.log`, nombre anómalo de raíz, `node_modules`, `dist`, cachés, evidencia original `public/images/image.png` y su copia documental PNG, datos secretos y artefactos brutos no seleccionados.
- Los 321 informes completos de rendimiento se preservan íntegros, 255.506.749 bytes, en su ubicación y con el manifiesto SHA-256 existente. No se trasladan ni comprimen.
- Los 12 JSON de comparación Lighthouse suman 8.048.201 bytes. Se revisan para rutas locales y metadatos antes de decidir si son evidencias seleccionadas. No se incluirán automáticamente por pertenecer a una carpeta documental.

## Evidencia académica

Original y copia tienen 116.354 bytes y checksum idéntico `36c51df059e0415838329fb66cc3667e9a92f332eb130a36481f3fb5b5286aff`. La captura contiene nombres de pila y comentarios, por tanto ninguna copia raster se añade al checkpoint. El README documental solo describe la presencia de datos personales en términos generales, sin repetir nombres.

Una instancia local de Astro dev sirvió el original con HTTP 200 en `/images/image.png` (116.354 bytes). `npm run build` elimina su copia exacta de `dist`, pero ejecutar `astro build` directamente o desplegar `public/` sin el script no proporciona esa protección. El build revisado no contiene el archivo. No se elimina ni modifica el original.

La ubicación recomendada para preservar el master es un archivo fuera del árbol desplegable y con acceso restringido, cifrado y copia de respaldo controlada por la autora o la institución. No se creó ese archivo ni se movió el original en esta fase. La copia documental no se versiona mientras incluya información de terceros.

## Contenido versionado y peso

El staging se preparó con rutas explícitas: 51 archivos y 20.477.707 bytes en el árbol de trabajo. Incluye un conjunto seleccionado de 12 JSON de comparación (8.048.201 bytes) y 18 capturas legales/comparativas (12.180.617 bytes). Se excluyeron los más de 255 MB de HTML/JSON/trazas de Fase 5.1. La evidencia PNG de evaluación no se versiona. El historial Git no se reescribió.

## Reproducibilidad

La compilación y pruebas dependen del lockfile, scripts npm, workflow y recursos optimizados versionados. Los PNG fuente no son necesarios para el build ordinario y no se incorporan indiscriminadamente. `npm ci` debe ser el método de instalación verificado en el cierre. Los masters se preservan por separado y las instrucciones de optimización describen sus dependencias.

## Archivo de auditoría

El archivo de informes pesados debe mantenerse en almacenamiento institucional/local aprobado, de solo lectura y con `reports/EVIDENCE_MANIFEST.sha256`. Esta sesión no crea una copia externa, no borra el conjunto y no afirma que exista backup independiente.
