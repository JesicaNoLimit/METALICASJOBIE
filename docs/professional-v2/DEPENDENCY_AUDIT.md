# Auditoría de dependencias — Fase 5.3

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
