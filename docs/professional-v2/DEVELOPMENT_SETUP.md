# Preparación del entorno de desarrollo

## Requisitos

- Node.js `24.12.0`, indicado en `.nvmrc` y `package.json`.
- npm 11 (`11.6.2` fue la versión observada durante la Fase 3).
- Git.
- Para E2E local, Chromium correspondiente a Playwright Test `1.65.2`.

En Windows PowerShell este entorno bloquea `npm.ps1`; los comandos siguientes usan `npm.cmd`. En terminales que permiten `npm`, se puede omitir `.cmd`.

## Instalación y ejecución

```powershell
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd run dev
```

Abrir `http://localhost:4321/`, `http://localhost:4321/gl/` o `http://localhost:4321/en/`. El sitio contiene la homepage, páginas de servicios y portfolio, configurador local simulado, contacto e información legal ilustrativa. La identidad empresarial y los proyectos del portfolio son ficticios; no se procesan solicitudes comerciales.

## Scripts disponibles

| Comando                        | Función                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| `npm.cmd run dev`              | Servidor de desarrollo local.                                                        |
| `npm.cmd run build`            | Genera las rutas estáticas en `dist/`.                                               |
| `npm.cmd run preview`          | Sirve localmente el build generado.                                                  |
| `npm.cmd run typecheck`        | Ejecuta `astro check`.                                                               |
| `npm.cmd run lint`             | ESLint sobre el ámbito nuevo; el código V1 permanece excluido.                       |
| `npm.cmd run format`           | Formatea archivos elegibles; `.prettierignore` protege legacy y evidencia académica. |
| `npm.cmd run format:check`     | Comprueba formato sin reescritura.                                                   |
| `npm.cmd test`                 | Ejecuta Vitest una vez.                                                              |
| `npm.cmd run test:watch`       | Ejecuta Vitest en modo observación.                                                  |
| `npm.cmd run test:e2e`         | Ejecuta Playwright en Chromium y levanta el servidor local automáticamente.          |
| `npm.cmd run test:e2e:ui`      | Abre la interfaz de Playwright.                                                      |
| `npm.cmd run test:a11y`        | Ejecuta la matriz de auditoría automatizada con axe y Playwright.                    |
| `npm.cmd run test:e2e:preview` | Ejecuta E2E sobre el preview estático de producción.                                 |

## URL pública y privacidad

`PUBLIC_SITE_URL` queda vacía en `.env.example`. No se emiten canonical ni hreflang absolutos hasta aprobar un dominio. No hay variables privadas ni secretos configurados. El adaptador de presupuesto es local y no efectúa peticiones de red. La única preferencia persistida por cliente es `jobie-theme-preference`, que guarda `system|light|dark`.

## Lockfile y CI

Usar `npm ci` para respetar `package-lock.json`; no ejecutar `npm install` para actualizar dependencias sin revisión del diff y pruebas. GitHub Actions contiene jobs de calidad, pruebas por navegador y accesibilidad, pero no consta una ejecución remota verificada en esta fase y no contiene despliegue. El estado de npm audit y la cadena Astro/SVGO/CSS se documentan en `DEPENDENCY_AUDIT.md`; no considerar la auditoría histórica de Fase 5.3 como estado vigente.
