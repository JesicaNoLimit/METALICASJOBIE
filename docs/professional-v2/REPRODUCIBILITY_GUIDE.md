# Guía reproducible — Fase 5.3

## Entorno comprobado

- Windows 11 (host de trabajo), Node `24.12.0`, npm `11.6.2`.
- Astro `7.4.14`, Playwright `1.65.2`; revisiones instaladas Playwright: Chromium `1255`, Firefox `1572`, WebKit `2388`.
- Referencia evaluada: commit `8c07e8b6696e42ecb1b61afa0dd7a7094a14227a` más los cambios no consolidados de Fase 5.3 al ejecutar tests.
- Preview local: build de producción y `127.0.0.1:4397`.

## Reproducir

```powershell
npm ci
npx playwright install chromium firefox webkit
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
node node_modules/astro/bin/astro.mjs preview --host 127.0.0.1 --port 4397 --strictPort
```

En otra terminal, mientras el preview sigue activo:

```powershell
npm run test:e2e:preview -- --project=chromium
npm run test:e2e:preview -- --project=firefox
npm run test:e2e:preview -- --project=webkit
npm run test:a11y
```

Detener únicamente el preview que se inició para la verificación con `Ctrl+C`. No reutilizar ni detener un proceso de origen desconocido. Las ejecuciones actuales demostraron los comandos de pruebas sobre el build local; no se ha ejecutado una instalación limpia del proyecto completo ni se han verificado las acciones remotamente.

El workflow instala los binarios con `npx playwright install --with-deps <browser>` en runners Ubuntu. En Windows, `--with-deps` no instala dependencias de sistema; se usa el instalador Playwright normal.
