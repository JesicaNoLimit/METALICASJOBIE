# Auditoría de dependencias — Fase 5.3

## Reevaluación prepublicación — 26 de diciembre de 2026

El resultado de cero avisos que aparece más abajo corresponde al snapshot consultado el 7 de diciembre de 2026 y no describe el estado actual. La consulta autorizada de `npm audit --json` contra el registro oficial terminó el 26 de diciembre de 2026 con **5 paquetes vulnerables: 2 entradas de severidad alta y 3 moderadas**, sin críticas. `npm audit --omit=dev --json` devolvió el mismo resumen porque Astro y su cadena están declarados en `dependencies`, aunque en esta arquitectura estática se usan para desarrollo/build y no se envían como JavaScript al navegador. No se debe interpretar el audit de dependencias como evidencia de una vulnerabilidad ejecutable en el sitio desplegado.

Cadena confirmada por el lockfile: `astro@7.4.14 → svgo@4.1.0 → css-select@6.0.0 → css-what@7.0.0` y `domutils@3.2.2`. npm identifica avisos de `css-what` (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff) y de `domutils` (GHSA-42h4-gpjh-8xhf, GHSA-qx47-vpjg-465w, GHSA-f3vc-4w2g-4762, GHSA-5pwf-qwq7-cwxj, GHSA-pvqx-4ghw-x6gp, GHSA-67qx-9g9r-35qr). Las advisories oficiales fijan las correcciones en `css-what@8.1.0` y `domutils@4.1.0`; ambas versiones cruzan los rangos requeridos por los consumidores `^7.0.0` y `^3.2.2`. css-what 8 también es ESM-only.

El audit propone cambiar Astro a `5.15.9` con `isSemVerMajor: true`, lo que implicaría una regresión de major frente al Astro fijado. No se ejecutó `npm audit fix --force`, no se aplicaron overrides y no se modificó el lockfile. La corrección no se considera compatible hasta probar una cadena compatible en instalación limpia y completar build/tests. El `npm ls` del `node_modules` actual muestra paquetes faltantes/extraños; no se utilizó para inferir la integridad del lockfile.

Impacto contextual: los avisos de parser/serialización y recorridos de árboles afectan código de procesamiento de selectores/documentos en la cadena de build. La aplicación no recibe documentos ni selectores de usuarios en un backend, y esos paquetes no forman parte del artefacto JS de `dist`; aun así, procesar un recurso SVG no confiable durante un build o CI podría ampliar la superficie. No se demostró una explotación en el flujo actual. La combinación de dos avisos altos en dependencias de build es un **bloqueo de decisión prepublicación**: actualizar de forma probada o aceptar el riesgo explícitamente después de evaluar el contexto.

Fuentes oficiales: [npm audit del lockfile](https://docs.npmjs.com/cli/v11/commands/npm-audit), [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff), [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp), [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr), [release css-what 8.1.0](https://github.com/fb55/css-what/releases/tag/v8.1.0).

---

Fecha: 7 de diciembre de 2026. Rama evaluada: `develop/v2-professional-edition`. Checkpoint de entrada: `8c07e8b6696e42ecb1b61afa0dd7a7094a14227a`.

## Inventario y estado

- Runtime: Node `24.12.0`; npm `11.6.2`.
- Las dependencias directas están fijadas a versiones exactas en `package.json` y `package-lock.json`; `npm ci` utiliza el lockfile.
- `npm audit --audit-level=high`: **0 vulnerabilidades** informadas en la consulta del registro del 7 de diciembre de 2026.
- `npm ci` en una carpeta temporal vacía instaló 405 paquetes y auditó 412 paquetes; informó 0 vulnerabilidades. `npm ls --depth=0` también mostró `@img/sharp-wasm32@0.35.6` como `extraneous` en esa copia. El paquete aparece como opcional en el lockfile como parte del árbol de `sharp` para WebContainers/WASM; no es una dependencia directa ni se incorporó al build público. Se conserva como observación del comportamiento de npm en Windows, no como fallo de integridad del lockfile.

## Dependencias directas

| Paquete                              |          Versión | Uso                                     | Licencia declarada |
| ------------------------------------ | ---------------: | --------------------------------------- | ------------------ |
| `astro`                              |           7.4.14 | Generación estática                     | MIT                |
| `@astrojs/react`                     |            7.1.9 | Isla React del configurador             | MIT                |
| `react`, `react-dom`                 |           19.3.0 | Interactividad del configurador         | MIT                |
| `tailwindcss`, `@tailwindcss/vite`   |            4.3.5 | Estilos y pipeline de CSS               | MIT                |
| `zod`                                |            4.6.7 | Validación tipada                       | MIT                |
| `@fontsource-variable/inter`         |            5.3.0 | Tipografía local Inter                  | OFL-1.1            |
| `@fontsource-variable/space-grotesk` |            5.3.0 | Tipografía local Space Grotesk          | OFL-1.1            |
| `@astrojs/check`                     |           0.9.12 | Astro Check / TypeScript                | MIT                |
| `@axe-core/playwright`               |           4.14.1 | Auditoría automatizada de accesibilidad | MPL-2.0            |
| `@playwright/test`                   |           1.65.2 | Pruebas E2E                             | Apache-2.0         |
| `vitest`                             |            5.1.2 | Pruebas unitarias                       | MIT                |
| ESLint y parser TypeScript           | 10.16.0 / 8.74.0 | Lint                                    | MIT                |
| Prettier y plugin Astro              |  3.10.2 / 0.14.1 | Formato                                 | MIT                |
| TypeScript                           |            6.0.3 | Compilador                              | Apache-2.0         |

La tabla resume los paquetes directos instalados y la licencia declarada por sus manifiestos locales; **no sustituye** un inventario legal completo de todas las licencias transitivas.

## Riesgo y seguimiento

No se observaron avisos de seguridad en el snapshot del registro consultado. Esto no garantiza que no aparezcan avisos nuevos. No se ejecutó `npm audit fix` ni se actualizaron dependencias. Se añadió a CI `npm audit --audit-level=high`; su disponibilidad depende del registro npm durante cada ejecución.

La instalación limpia valida la resolución reproducible del lockfile en Windows. No se realizó un build desde un checkout temporal limpio: el build fue validado en el árbol de trabajo, y CI aún no se ha ejecutado remotamente.

## Resolución temporal — Fase 6.3.3 (27 de diciembre de 2026)

En una instalación limpia del árbol actual (`npm ci`), el registro npm informa 0 avisos en `npm audit` y `npm audit --audit-level=high`. El lockfile resuelve `astro@7.4.14` → `svgo@4.1.0` → `css-select@7.0.0` (`overridden`), `css-what@8.1.0` (`overridden`) y `domutils@4.1.2`. Astro y sus integraciones no se degradaron ni actualizaron.

La ausencia de hallazgos es específica a la resolución auditada, no una garantía de seguridad. SVGO aún declara rangos que no incluyen css-select 7 / css-what 8; por ello la regla es un override temporal, no una compatibilidad upstream garantizada. Se debe revisar cada 30 días y retirarlo cuando exista una cadena publicada oficialmente compatible. El detalle de las pruebas, el formato pendiente y Firefox no evaluable está en [PHASE_6_3_3_REPORT.md](PHASE_6_3_3_REPORT.md).
