# Estrategia de conservación de artefactos de auditoría

## Inventario existente — Fase 5.1

La carpeta `reports/performance/` contiene 321 archivos y 255.506.749 bytes (255,51 MB): 144 informes HTML con datos, capturas y recursos embebidos (121.980.659 bytes) y 177 JSON (133.526.090 bytes; esta cuenta incluye informes Lighthouse y trazas con sufijo `.trace.json`).

| Ubicación                                     | Archivos |           Bytes |
| --------------------------------------------- | -------: | --------------: |
| `performance/before/`                         |       96 |      77.186.005 |
| `performance/after/final/`                    |       96 |      76.717.183 |
| `performance/after/locales/`                  |       12 |       9.237.821 |
| `performance/after/font-preload-diagnostic/`  |        9 |       6.206.227 |
| Archivos directamente en `performance/after/` |      108 |      86.159.513 |
| **Total**                                     |  **321** | **255.506.749** |

La carpeta raíz `after/` contiene ejecuciones exploratorias, informes y diagnósticos; `after/final/` contiene la matriz final comparable; `after/locales/` son comprobaciones parciales de GL/EN; `font-preload-diagnostic/` contiene diagnósticos de CLS. Los JSON incluyen tanto resultados Lighthouse como siete trazas JSON (8.360.248 bytes en total). Los HTML Lighthouse repiten información y embeben miniaturas, por lo que conservan valor para inspección, pero su coste agregado es alto.

El script reproducible `scripts/inventory-audit-evidence.mjs` calcula SHA-256 y bytes de cada informe de rendimiento y accesibilidad y verifica patrones comunes de rutas de perfil/secretos. Su salida registrada está en `reports/EVIDENCE_MANIFEST.sha256`. El inventario contabiliza 339 archivos y 260.692.890 bytes; no altera los originales.

## Evidencias de Fase 5.2

`reports/accessibility/lighthouse/after/` conserva 18 JSON (6 rutas × móvil/escritorio × 3 repeticiones), 5.186.141 bytes. Contienen la configuración de Lighthouse, usuario agente y puntuación por ejecución. Se evita generar HTML duplicado para esta categoría, porque el JSON original permite verificarla y el informe Markdown presenta la comparación.

## Política propuesta

### Versionar en el repositorio

- Informes Markdown con versiones, metodología, rutas, mediana, limitaciones y resultados.
- Matrices resumidas de resultados que permitan reproducir la lectura sin abrir cientos de informes.
- JSON representativos que respalden hallazgos importantes; los 18 JSON de accesibilidad se conservan en su ruta actual como evidencia de esta fase.
- Checksums e índice de cualquier archivo de auditoría que se conserve en un archivo externo.

### Conservar en archivo independiente

- La matriz completa de 321 archivos de Fase 5.1, incluyendo HTML, JSON exploratorios y trazas. Su tamaño no es apropiado para incorporarlo completo al historial Git de la aplicación.
- HTML duplicados respecto a JSON, capturas embebidas y trazas de depuración.
- Futuras matrices completas de laboratorio si crecen de forma similar.

El archivo de auditoría externo deberá ser de solo lectura y conservar la estructura `before/`, `after/final/`, `after/locales/` y diagnósticos, además de un manifiesto de ruta, bytes y SHA-256 por archivo. El manifiesto de checksums debe permitir comprobar integridad sin abrir los informes. Puede mantenerse en almacenamiento local o sistema institucional aprobado; no se ha creado ni subido ningún archivo externo en esta fase.

## Conservación actual

No se eliminó, movió, comprimió ni reescribió ningún informe de Fase 5.1. Los 255.506.749 bytes permanecen en la ruta original. Esta fase no prepara Git ni incluye automáticamente el directorio completo en staging. Antes de un futuro checkpoint, revisar rutas de informe y tamaño una a una; excluir `debug.log`, el archivo anómalo, builds, caches y dependencias.

Para el checkpoint de Fases 5.1 y 5.2, se versionan los 18 JSON pequeños de accesibilidad (5.186.141 bytes), los resúmenes y el manifiesto completo. Los 321 informes de rendimiento (255.506.749 bytes) permanecen fuera del historial ordinario de Git; conservarlos en almacenamiento local o institucional aprobado, de solo lectura, junto con su manifiesto de SHA-256. No se realizó una copia externa en esta fase.

## Checkpoint and Phase 5.3 status

Checkpoint `8c07e8b6696e42ecb1b61afa0dd7a7094a14227a` contains the authorized selection: 18 accessibility JSON files, summaries and checksum manifest. The 321 performance HTML/JSON/traces remain in their original location and outside that commit because they total 255,506,749 bytes. Phase 5.3 did not regenerate or overwrite historical reports. `debug.log`, ignored Playwright output and the anomalous root file were not part of the checkpoint. No external copy was made; select an approved institutional archive before doing so.
