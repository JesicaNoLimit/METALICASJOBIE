# Plan de consolidación de Git

## Estado al cierre de Fase 4.7.1

- Rama: `develop/v2-professional-edition`.
- HEAD de partida y cierre previsto: `5dfa6fa57d2b64258a9e1301c309225d2db7c153` (sin commits en esta fase).
- `main`: `3791d7539718d845e8b2e71bec478f4718352030`.
- `v1.0.0-academic^{commit}`: `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- El conjunto V2 no está consolidado en commits; docs y código de fases anteriores se mantienen como cambios acumulados en el árbol.
- Estado final de trabajo: 302 entradas (`git status --short --untracked-files=all`): 11 modificadas y 291 sin seguimiento. Incluye trabajo legítimo acumulado, nueve nuevas capturas y entregables de esta fase; no equivale al número de archivos nuevos de 4.7.1.
- `docs/academic-v1/` no presenta cambios.

## Inventario y tratamiento

| Grupo                               | Ejemplos                                                                                                                        | Tratamiento recomendado                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Aplicación V2                       | `src/**`, `public/brand/**`, `public/images/**`                                                                                 | Versionar por feature coherente tras revisión de derechos; conservar ilustraciones marcadas como concepto                     |
| Scaffold/configuración              | `package.json`, `package-lock.json`, `.nvmrc`, `.npmrc`, `tsconfig.json`, `astro.config.mjs`, Vitest/ESLint/Prettier/Playwright | Versionar juntos en commit de fundamentos; mantener lockfile y no incluir secretos                                            |
| CI                                  | `.github/workflows/**`                                                                                                          | Versionar config de comprobaciones sin despliegue/secretos                                                                    |
| Documentación de decisiones y fases | `docs/professional-v2/*.md`                                                                                                     | Versionar documentos de producto, arquitectura, informes y readiness en grupos coherentes                                     |
| Evidencias V2                       | `docs/professional-v2/screenshots/**`                                                                                           | Revisar una por una y versionar únicamente capturas aprobadas; baseline académico tiene ubicación separada e intacta          |
| Aplicación académica rastreada      | `index.html`, `contacto.html`, `nosotros.html`, `servicios.html`, `css/**`, `js/**`, `imagenes/**`, `README.md` raíz            | Mantener intacta y excluir de commits de funcionalidad V2 salvo cambio explícitamente aprobado                                |
| Evidencias académicas               | `docs/academic-v1/**`, tag académico                                                                                            | Preservar; no alterar ni incorporar evidencia fabricada                                                                       |
| `debug.log`                         | 12.672 bytes; log de errores GPU/SharedImageManager de Chromium, sin marcadores comunes de credenciales detectados              | **No stagear.** Es artefacto aparentemente accidental. No eliminar ni ignorar sin aprobación; revisar origen antes del commit |
| Archivo raíz anómalo                | `tablish v2 architecture and technical foundations` (2.108 bytes)                                                              | Excluir del staging; conservar intacto y sin modificar                                                                        |
| Generados/temporales                | `node_modules/`, `.astro/`, `dist/`, `test-results/`, cachés                                                                    | Permanecen ignorados; no versionar                                                                                            |
| Entorno                             | `.env.example` (placeholders); no se detectó `.env` real                                                                        | Se puede versionar el ejemplo; excluir siempre `.env` y valores de secretos                                                   |

## Secuencia de commits propuesta (no ejecutada)

1. **Foundation:** scaffold, lockfile, runtime y calidad/CI sin deploy.
2. **Shell y producto editorial:** tokens, componentes globales, Inicio, Nosotros, Servicios y traducciones.
3. **Portfolio:** modelos, seis conceptos, rutas, filtros y galerías.
4. **Presupuesto demo:** esquemas, reducer, transporte simulado, privacidad y pruebas.
5. **Contacto/transparencia:** páginas locales, borrador informativo y auditoría técnica.
6. **Integración y documentación:** fallbacks no-JS, pruebas de recorrido, informes y manifest de recursos.

Antes de cada grupo: confirmar rama y diff por ruta; usar listas de archivos explícitas en `git add`; inspeccionar staged diff y secretos. Nunca usar `git add -A` para esta consolidación. Mantener commits pequeños si la historia de trabajo permite separar cambios sin reescribir ni descartar modificaciones.

Este documento no stagea archivos ni autoriza a eliminar `debug.log`, el archivo anómalo, generar commits, modificar historial, hacer merge o push.

## Estrategia confirmada para el checkpoint de Fases 4.7.2–4.7.3

Los masters de producción se conservan en `image-sources/originals/`, separados de los derivados públicos `public/images/optimized/`. Se localizaron 20 PNG (01–03 y 05–21; falta 04), con un total de 52,415,468 bytes. Los SHA-256 se volvieron a calcular con `scripts/image-inventory.mjs` y `Get-FileHash`; coinciden con `IMAGE_ASSET_INVENTORY.md`. Se incorporan intencionalmente en un directorio dedicado para preservar su reproducibilidad y trazabilidad, no mediante staging indiscriminado. Ningún master se copia a `dist`; la comprobación de build encontró cero PNG.

Las 136 variantes AVIF/WebP (11,629,900 bytes) se versionan por separado y son los únicos derivados raster publicados por Astro. El inventario confirma 16 masters integrados y cuatro conservados sin uso. Los masters y derivados son generación conceptual mediante ChatGPT Image Generation; las condiciones de uso y la revisión de posible similitud con material de terceros siguen pendientes antes de publicar. No se realizará push en este checkpoint.

Para el commit se preparan únicamente `.github/workflows/ci.yml`, `package.json`, `package-lock.json`, configuraciones Playwright, `docs/professional-v2/`, `e2e/`, `scripts/`, `src/`, `image-sources/originals/` y `public/images/optimized/`. Se excluyen `debug.log`, el archivo raíz anómalo, V1 raíz, `docs/academic-v1/`, dependencias, build, cachés y resultados temporales. Antes de commit se inspeccionarán índice, secretos, PII y resumen binario. La orden de commit queda limitada al checkpoint único autorizado en Fase 5.1; no autoriza push ni merge.
