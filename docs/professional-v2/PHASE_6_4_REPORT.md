# Fase 6.4 — Auditoría final de publicación

**Fecha:** 27 de diciembre de 2026<br>
**Rama:** `develop/v2-professional-edition`<br>
**HEAD:** `75b1e5e52af71b53da65a3b8dff82d0270fd963b`

## Validaciones cerradas

- Formateé únicamente `docs/professional-v2/DEVELOPMENT_SETUP.md`, que era el único archivo que fallaba en la comprobación global anterior.
- El override temporal de Fase 6.3.3 permanece igual. Firefox queda pendiente para CI y no se marca como aprobado.
- Eliminé del README la explicación sobre el GIF que no se pudo generar y el bloque repetido de tres capturas de escritorio. Las comparativas V1/V2, el dashboard, la cabecera y una selección de capturas de V2 se conservan. Actualicé la tabla de calidad con los resultados de Chromium/WebKit y la limitación actual de Firefox.
- La candidata visual redactada está en una carpeta temporal privada fuera del checkout. Conserva “Jesica”, los comentarios y la nota 10; cubre el nombre del tercero con un bloque opaco. La inspección del PNG encontró solo chunks `IHDR`, `gAMA`, `pHYs`, `IDAT` e `IEND`, sin chunks de texto, EXIF o perfil ICC. SHA-256 de la candidata: `1E017D5629078D293A71BD9B40A75A816462B6CCCF041042E0C310C20A5A5AF3`. Se presentó visualmente en esta conversación; falta aprobación explícita para publicar y confirmar permisos sobre los comentarios.
- Los dos originales del checkout coinciden entre sí y con las copias privadas temporales verificadas: SHA-256 `36C51DF059E0415838329FB66CC3667E9A92F332EB130A36481F3FB5B5286AFF`. Sin embargo, la única ubicación privada encontrada está bajo una carpeta de Temp; **no es una copia permanente**. Los originales siguen en `public/images/image.png` y `docs/academic-v1/evaluation/grade-10-feedback-original.png`. No se movieron ni eliminaron.
- El build actual revisado contiene 229 archivos (13.358.003 bytes), incluidos 52 HTML. No se encontraron PNG, source maps, originales de evaluación, informes ni `.env` en `dist`. El script de build excluye la ruta exacta de la evaluación. Aun así, el original bajo `public/` se sirve desde Astro dev y una copia local de `public/` podría exponerlo; no se debe compartir ese servidor ni desplegar `public/` directamente.
- Después de corregir solo `DEVELOPMENT_SETUP.md`, `npm run format:check` global pasó. También pasaron `git diff --check` y una comprobación de 60 enlaces y referencias de imagen del README (0 rotos).

## Repositorio y contenido que se publicaría

El checkout tiene **635 rutas versionadas**, con un tamaño agregado de archivos de **218.791.018 bytes** (≈218,8 MB). El directorio `.git` ocupa **201.607.462 bytes** en este entorno. La rama está cinco commits por delante de `origin/develop/v2-professional-edition`; el historial pendiente suma **761 blobs / 162.210.401 bytes sin comprimir**. El tamaño exacto del pack que transmitiría Git depende de compresión y objetos ya presentes en el remoto.

Los cinco commits pendientes incluyen código y documentación de las fases previas, capturas, **20 PNG originales en `image-sources/originals/` (52.415.468 bytes)** y recursos de `imagenes/` (13 archivos, 27.202.286 bytes). Los masters de `image-sources` incluyen archivos individuales de varios MB. Esos blobs ya están en commits locales: `.gitignore` no los excluye del push y retirarlos requeriría una decisión separada; no se reescribió el historial. No encontré las dos rutas de evaluación privada en esos cinco commits.

Las capturas de `docs/professional-v2/screenshots/` suman **138 archivos / 85.464.695 bytes**. `docs/professional-v2/reports/` suma 352 archivos / 268.794.023 bytes en el checkout, pero de esos solo 31 archivos / 13.287.274 bytes están versionados. En particular, los 321 informes Lighthouse brutos de `reports/performance/` (255.506.749 bytes) están ignorados y no se incluirían con un staging normal. No se eliminaron.

La copia de trabajo tiene modificaciones legítimas pendientes de Fases 6.2, 6.2.1, 6.3.3 y esta fase. El listado de archivos propuesto está en [PUBLICATION_MANIFEST.md](PUBLICATION_MANIFEST.md). No preparé staging.

## Higiene y privacidad

`.gitignore` excluye `node_modules/`, `dist/`, `.astro/`, `.vite/`, cobertura, artefactos Playwright, `.env` reales, `debug.log`, las dos rutas de evaluación, los informes Lighthouse brutos y el archivo accidental de raíz. `public/images/image.png` y la copia en `docs/academic-v1/evaluation/` no están versionadas; ambas están ignoradas. `.env.example` sí se conserva como plantilla. Estas reglas no eliminan ningún archivo que ya aparezca en el historial.

La búsqueda dirigida del README y Markdown no encontró rutas `C:\Users\...`, tokens con patrones habituales, claves privadas, enlaces de sesión de IA ni frases de transcripción de prompt. Se corrigió una ruta local presente en el informe histórico de remediación. Esta revisión no equivale a certificación de ausencia de todo secreto; conserva el alcance textual y los informes citados.

## Publicación y decisiones todavía necesarias

| Área                   | Estado                                                                                                                                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub                 | El push de los cinco commits expondría su historial, incluyendo masters PNG, imágenes académicas, capturas y documentación técnica. Requiere aprobación de derechos de las imágenes y del material compartido. |
| Web                    | El `dist` inspeccionado no contiene la evaluación. Debe desplegarse exclusivamente el output de `npm run build`; no servir `public/` ni Astro dev.                                                             |
| Evidencia académica    | Candidata redactada visible para revisión, aún no publicada. Falta aprobación visual y confirmar permisos sobre comentarios.                                                                                   |
| Copia privada duradera | No verificada; solo se encontraron copias en Temp. No retirar los originales hasta crear y verificar una copia permanente fuera del checkout y de cualquier ruta desplegable.                                  |
| CI                     | Pendiente ejecutar remotamente. Firefox sigue sin aprobación local; reservar su validación para CI.                                                                                                            |
| Release                | Sin push, merge, despliegue ni release. Dominio, alojamiento, derechos, revisiones legales y traducciones mantienen sus condiciones documentadas.                                                              |

## Estado de Git

No se hizo staging, commit, push ni merge. No se modificaron `main` ni el tag académico. Se preservaron las modificaciones previas. Ningún archivo fue eliminado ni movido.

## Resolución posterior — Fase 6.5

Las decisiones posteriores de la autora autorizaron publicación de los recursos propios y de la captura académica íntegra. En Fase 6.5 se verificó un respaldo privado permanente, se añadió la copia auténtica al README y se retiraron los duplicados privados del checkout. El manifiesto vigente es `PUBLICATION_MANIFEST.md`; esta sección de Fase 6.4 conserva el estado exacto que tenía al cerrarse esa auditoría.
