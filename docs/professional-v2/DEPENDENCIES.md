# Dependencias de la base técnica

Verificadas e instaladas el 2026-12-05. Las dependencias directas están fijadas a versiones exactas en `package.json`; `package-lock.json` captura las transitivas y permite `npm ci`. El árbol instalado resolvió sus peer dependencies sin `--force` ni `--legacy-peer-deps`.

## Runtime y herramientas

| Paquete                                                         |  Versión exacta | Uso                                                                                                                                                     |
| --------------------------------------------------------------- | --------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js                                                         |         24.12.0 | Runtime fijado en `.nvmrc`, `engines.node` y GitHub Actions. Es la versión instalada que se verificó localmente; satisface el mínimo actual de Astro 7. |
| npm                                                             |          11.6.2 | Cliente observado localmente; `engines.npm` limita el major a 11.                                                                                       |
| `astro`                                                         |          7.4.14 | Generador estático, routing, Content Collections y pipeline Vite.                                                                                       |
| `@astrojs/check`                                                |          0.9.12 | Diagnóstico de componentes Astro y tipos. Peer TypeScript admite ramas 5 y 6.                                                                           |
| `@astrojs/react`                                                |           7.1.9 | Integración disponible para una futura isla del wizard; no se hidrata React en la base actual.                                                          |
| `react`, `react-dom`                                            |          19.3.0 | Runtime peer de la integración Astro-React.                                                                                                             |
| `tailwindcss`, `@tailwindcss/vite`                              |           4.3.5 | Utilidades y plugin oficial de Vite.                                                                                                                    |
| `zod`                                                           |           4.6.7 | Esquemas de proyecto y presupuesto; Astro Content usa su reexport `astro/zod` según documentación oficial.                                              |
| `@fontsource-variable/inter`                                    |           5.3.0 | Fuente Inter en archivos locales empaquetados con el build.                                                                                             |
| `@fontsource-variable/space-grotesk`                            |           5.3.0 | Fuente Space Grotesk local para display.                                                                                                                |
| `typescript`                                                    |           6.0.3 | Tipos estrictos y compatibilidad con el stack de chequeo seleccionado.                                                                                  |
| `@types/react`, `@types/react-dom`                              | 19.3.1 / 19.3.0 | Tipos del peer React.                                                                                                                                   |
| `@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin` |          8.74.0 | Parseo y reglas TS en flat config ESLint.                                                                                                               |
| `eslint`                                                        |         10.16.0 | Lint de TS/JS de la aplicación nueva y configuración.                                                                                                   |
| `prettier`                                                      |          3.10.2 | Formato controlado por configuración.                                                                                                                   |
| `prettier-plugin-astro`                                         |          0.14.1 | Formato de `.astro`.                                                                                                                                    |
| `vitest`                                                        |           5.1.2 | Pruebas unitarias; compatible con Node ≥22.12 y Vite ≥6.4.                                                                                              |
| `@playwright/test`                                              |          1.65.2 | Pruebas E2E Chromium.                                                                                                                                   |

La instalación limpia final informó **410 paquetes auditados y 0 vulnerabilidades** en ese momento; esto no sustituye auditorías posteriores ni demuestra ausencia de vulnerabilidades futuras.

## Licencias y decisiones de no inclusión

- Las distribuciones locales de Inter y Space Grotesk incluyen licencia SIL Open Font License 1.1 en sus paquetes (`node_modules/@fontsource-variable/*/LICENSE`). Su redistribución junto al sitio está permitida bajo las condiciones de OFL; no se modifica el software tipográfico.
- Se copian los notices requeridos al artefacto estático en `public/licenses/` para acompañar los archivos de fuente redistribuidos.
- No se añadió `eslint-plugin-astro`: la revisión de Fase 2 lo clasificó como experimental. ESLint analiza TS/JS y `astro check` analiza los componentes Astro.
- No se añadió Lighthouse CI todavía: objetivos y medición comparativa pertenecen al hardening posterior; evitar instalarlo antes de estabilizar páginas.
- No hay CMS, backend, base de datos, adaptador de servidor, librería de componentes, icon pack, analytics, proveedor de formulario ni SDK de Vercel.
- La dependencia de React se conserva para la isla prevista, sin activar hidratación en estas páginas de comprobación.

## Fuentes de compatibilidad

- [Requisitos oficiales de Astro](https://docs.astro.build/en/install-and-setup/): Astro 7 requiere Node 22.23.4 o posterior; Node local 24.12.0 cumple ese mínimo.
- [Integración React de Astro](https://docs.astro.build/en/guides/integrations-guide/react/): peer dependencies React/React DOM y configuración de la integración.
- [Colecciones de contenido Astro](https://docs.astro.build/en/guides/content-collections/): loader y Zod 4 mediante `astro/zod`.
- [Instalación oficial de Tailwind con Astro](https://tailwindcss.com/docs/installation/framework-guides/astro): `@tailwindcss/vite`.
- [Requisitos de Vitest](https://vitest.dev/guide/): Node ≥22.12 y Vite ≥6.4.
- [Matriz de typescript-eslint](https://typescript-eslint.io/users/dependency-versions/): TypeScript 6.0 compatible dentro de su rango soportado.
- Licencias incluidas por los paquetes locales de fuentes: Inter y Space Grotesk, ambas SIL OFL 1.1.
