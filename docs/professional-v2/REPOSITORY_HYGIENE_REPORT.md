# Higiene del repositorio — Fase 6.1

## Reevaluación de Fase 6.2

- `docs/academic-v1/BASELINE.md` ya no contiene la ruta absoluta de la máquina: ahora documenta el comando con `--directory .`. La modificación corrige el árbol actual, pero **no elimina el dato de los commits históricos**. No se reescribió el historial.
- El README raíz actual reemplaza las referencias personales de contacto del README previo por un resumen del proyecto. Las versiones anteriores del archivo permanecen en Git y `main` no se modificó; no se afirma que esos datos hayan desaparecido de la historia pública.
- `.gitignore` ahora excluye específicamente `/debug.log`, `/public/images/image.png`, `/docs/academic-v1/evaluation/grade-10-feedback-original.png`, `/docs/professional-v2/reports/performance/` y el archivo accidental raíz cuyo nombre empieza por `tablish v2 architecture and technical foundations`. Las reglas no afectan a los masters de imágenes que ya están versionados y no los borran de Git.
- El patrón genérico de identificador AWS dio tres coincidencias en los JSON Lighthouse desktop V2 de la comparación, dentro del campo de datos serializados. No se encontró una asignación de credencial ni otro contexto de autenticación; se clasifican como falsos positivos probables, no como secretos confirmados. La búsqueda de claves privadas y formatos habituales de token no encontró coincidencias en código/configuración versionados.
- Los dos originales de evaluación siguen sin seguimiento, intactos y byte a byte idénticos: 116.354 bytes, SHA-256 `36c51df059e0415838329fb66cc3667e9a92f332eb130a36481f3fb5b5286aff`. Se recomienda guardar el original en un volumen cifrado con acceso restringido fuera del checkout y del directorio desplegable. No se movió ni eliminó ninguna copia.
- La copia candidata para el README no se incorporó al repositorio ni al build. La decisión sobre qué nombre ocultar y la aprobación de permisos siguen pendientes.
- El árbol rastreado suma 635 archivos y 218.757.674 bytes. Los 321 informes Lighthouse brutos locales (255.506.749 bytes) siguen intactos y quedan cubiertos por la regla de ignore.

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
