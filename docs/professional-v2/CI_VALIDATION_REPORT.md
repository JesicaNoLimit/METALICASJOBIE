# Validación de CI — Fase 5.3

## Workflow

`.github/workflows/ci.yml` separa calidad estática/unitaria/build, pruebas E2E funcionales en matriz Chromium/Firefox/WebKit y la matriz Chromium de accesibilidad. Los jobs instalan con `npm ci`, usan Node `24.12.0`, permisos globales `contents: read`, checkout sin credenciales persistidas y SHA completas para `actions/checkout` y `actions/setup-node`. No hay secretos ni despliegue. El job de calidad ejecuta `npm audit --audit-level=high`.

Los previews usan build estático y puerto estricto `4397`, con comprobación de readiness y `trap` que detiene solo el proceso hijo creado en el job. El config local de a11y se alineó al mismo puerto; antes apuntaba a `4401`, lo que causó conexiones rechazadas. E2E excluye el directorio de accesibilidad para que el job funcional no duplique la matriz axe. Los tests de captura quedan excluidos mediante `grepInvert`.

## Verificación local real

| Comprobación            | Resultado                                                |
| ----------------------- | -------------------------------------------------------- |
| Astro Check / typecheck | 114 archivos, 0 errores, 0 warnings, 0 hints             |
| ESLint                  | Aprobado                                                 |
| Prettier                | Aprobado                                                 |
| Vitest                  | 40 aprobados                                             |
| Build de producción     | Aprobado; 52 páginas estáticas                           |
| Playwright Chromium     | 46/46                                                    |
| Playwright Firefox      | 46/46                                                    |
| Playwright WebKit       | 46/46                                                    |
| Playwright axe          | 214/214                                                  |
| `git diff --check`      | Aprobado; avisos de conversión LF/CRLF de Git en Windows |

Los comandos E2E se ejecutaron contra el preview estático en `4397`. Firefox necesitó ejecución fuera del sandbox por bloqueo del proceso de navegador en el entorno aislado. Las suites funcionales cross-browser se ejecutaron separadas de capturas.

## Límite de validación remota

El workflow fue revisado y el YAML pasó la comprobación de formato del repositorio. No se dispone de una ejecución remota de GitHub Actions; no se hizo push. No se validó con `actionlint`, por no estar disponible como dependencia local. La compatibilidad de las acciones se apoya en las referencias exactas fijadas y deberá confirmarse cuando CI ejecute en GitHub. Ningún informe local debe interpretarse como una ejecución de CI remota.
