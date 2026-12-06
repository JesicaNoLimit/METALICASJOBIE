# Arquitectura recomendada

## 1. Decisión

Recomiendo Astro con salida estática como arquitectura base. El sitio es mayoritariamente contenido y solo el asistente de presupuesto requiere interacción rica. Astro prerenderiza páginas y permite hidratar componentes concretos, por lo que encaja con la prioridad de HTML estático y JavaScript mínimo. Astro 7.4.14 es el release estable consultado el 2026-12-05; sus requisitos actuales indican Node 22.23.4 o superior y descartan versiones impares recientes. Node 26.13.1 figura como LTS y Vercel anunció soporte de Node 26 para builds y Functions. [Astro install](https://docs.astro.build/en/install-and-setup/), [Node releases](https://nodejs.org/en/about/previous-releases), [Node 26 en Vercel](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel)

Astro Content Collections proporcionará validación de contenido y tipos generados desde sus schemas; Tailwind CSS 4.3.5 se integra mediante el plugin oficial de Vite. [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/), [Tailwind + Astro](https://tailwindcss.com/docs/installation/framework-guides/astro)

## 2. Versiones estables recomendadas

Versiones exactas instaladas y verificadas el **2026-12-05**. `package-lock.json` fija el árbol reproducible. Astro Check, lint, Vitest y build pasaron; la matriz completa de versiones está en [DEPENDENCIES.md](DEPENDENCIES.md).

| Componente                         |           Versión | Uso / condición                                                                                                       |
| ---------------------------------- | ----------------: | --------------------------------------------------------------------------------------------------------------------- |
| Node.js                            |       **24.12.0** | Entorno disponible local/CI (`.nvmrc`, `package.json`, workflow); cumple el mínimo de Astro. Node 26 queda pospuesto. |
| Astro                              |        **7.4.14** | Sitio prerenderizado.                                                                                                 |
| `@astrojs/check`                   |        **0.9.12** | Diagnósticos y chequeo de tipos Astro.                                                                                |
| `@astrojs/react`                   |         **7.1.9** | Integración solo para la isla del wizard.                                                                             |
| React / React DOM                  |        **19.3.0** | Runtime disponible para la futura isla del wizard; no se hidrata en Fase 3.                                           |
| TypeScript                         |         **6.0.3** | Compilador compatible con herramientas actuales del ecosistema Astro/ESLint.                                          |
| Tailwind CSS / `@tailwindcss/vite` | **4.3.5 / 4.3.5** | CSS de utilidad y plugin Vite oficial.                                                                                |
| Zod                                |         **4.6.7** | Formularios y schemas de contenido; integración comprobada con `astro/zod`.                                           |
| Vitest                             |         **5.1.2** | Pruebas unitarias/componentes; requiere Vite ≥6.4 y Node ≥22.12.                                                      |
| Playwright Test                    |        **1.65.2** | Pruebas E2E Chromium; otros navegadores se pueden añadir más adelante.                                                |
| ESLint                             |       **10.16.0** | Lint de TS/JS.                                                                                                        |
| `typescript-eslint`                |        **8.74.0** | Reglas/parser TypeScript; su matriz publicada admite TS <6.1.                                                         |
| Prettier                           |        **3.10.2** | Formato; versión exacta fijada para consistencia.                                                                     |
| `prettier-plugin-astro`            |        **0.14.1** | Formato de componentes Astro; versiones exactas instaladas.                                                           |

React 19.3 es estable según el blog oficial de React. Las versiones de paquetes fueron comprobadas en sus publicaciones oficiales o páginas npm enlazadas; ejemplos: [Astro](https://www.npmjs.com/package/astro), [React versions](https://react.dev/versions), [Zod](https://www.npmjs.com/package/zod), [Vitest](https://www.npmjs.com/package/vitest), [Playwright](https://www.npmjs.com/package/@playwright/test), [ESLint](https://www.npmjs.com/package/eslint), [Prettier](https://prettier.io/docs/install/).

Astro Check cubre diagnósticos de `.astro`; ESLint cubre TS/JS. Se deja fuera `eslint-plugin-astro` por la cautela de madurez anotada en Fase 2. Lighthouse CI y sitemap quedan fuera hasta que exista contenido y un dominio aprobado. El Node seleccionado para Fase 3 es el runtime local `24.12.0`; la recomendación anterior de Node 26 se reevalúa en una fase posterior.

### Por qué TypeScript 6.0.3 y no el último major 7.0.2

TypeScript 7.0 es estable, pero Microsoft explicó que 7.0 no trae la API programática que utilizan herramientas del ecosistema; su nota recomendó mantener compatibilidad con TypeScript 6.0 mientras se desarrolla la nueva API. `typescript-eslint` publica un rango soportado `<6.1.0`. Por eso la opción prudente para Astro, `astro check` y ESLint es **6.0.3**, no adoptar 7.0 solo por ser el último major. Revaluar al estabilizar la API y confirmar `@astrojs/check`, `@astrojs/language-server` y typescript-eslint. [TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/), [compatibilidad typescript-eslint](https://typescript-eslint.io/users/dependency-versions/)

### Limitación de Tailwind 4

Tailwind 4 usa capacidades CSS modernas (`@property`, `color-mix`) y declara una matriz de navegadores modernos. Antes de aceptarlo hay que confirmar el público objetivo; si se necesita compatibilidad con navegadores antiguos, usar CSS nativo/tokens o reconsiderar Tailwind 3. [Compatibilidad Tailwind](https://tailwindcss.com/docs/compatibility)

## 3. Renderizado y uso de JavaScript

- Astro output estático por defecto; no usar adapter de servidor hasta aprobar una función que lo requiera.
- Astro renderiza navegación, páginas, cards, imágenes, metadatos y formularios como HTML.
- Un único island React para el wizard multi-paso; no hidratar el resto del sitio.
- Tema y filtros pueden resolverse con pequeños scripts nativos de cliente.
- Galería accesible: HTML semántico más un diálogo controlado, sin cargar un lightbox pesado por defecto.
- Sin API route, runtime server, edge function ni base de datos para esta fase.

## 4. Estructura propuesta del repositorio

La app Astro vivirá en la raíz del repo, donde están los documentos de proyecto. El scaffolding no debe borrar ni mover las páginas académicas ni los assets existentes. Las páginas antiguas permanecerán bajo sus rutas actuales, fuera de `src/pages` y fuera de `public`, mientras se construye la V2; el build solo publica rutas generadas por `src/pages`. Si se decide ofrecer una demo de V1 dentro de V2, se crea una copia revisada bajo una ruta explícita, no se mueve el original como parte de una limpieza.

```text
.
├── index.html / nosotros.html / servicios.html / contacto.html   # fuente V1 preservada
├── css/ js/ imagenes/                                            # fuente V1 preservada
├── docs/
│   ├── academic-v1/                                               # baseline inmutable
│   └── professional-v2/                                           # planificación
├── src/
│   ├── assets/                                                     # activos V2 aprobados y procesados
│   ├── components/                                                  # Astro UI compartida
│   ├── content.config.ts                                            # colecciones Zod
│   ├── content/{services,projects}/                                 # contenido localizado
│   ├── i18n/                                                        # mensajes, rutas y checks
│   ├── layouts/                                                     # base y layouts de sección
│   ├── lib/{quote,seo,media}/                                       # contratos y helpers puros
│   ├── pages/                                                       # rutas localizadas + 404
│   ├── schemas/                                                     # schemas de wizard compartidos
│   ├── scripts/                                                     # tema/filtros pequeños
│   └── styles/                                                      # Tailwind y tokens semánticos
├── public/                                                          # favicon, robots.txt, sitemap opcional/manual
├── tests/{unit,e2e,accessibility}/
├── astro.config.mjs, tsconfig.json, eslint.config.js
├── package.json, package-lock.json
└── .github/workflows/                                               # CI
```

La estructura base ya está creada. `src/content.config.ts` usa loaders de Astro y `astro/zod`; los directorios de colecciones están vacíos deliberadamente, sin clientes ni proyectos inventados. `.gitignore` y `.prettierignore` excluyen artefactos generados y protegen los archivos V1/evidencias académicas de formateos.

## 5. Contenido, diseño y límites de datos

Astro Content Collections contienen servicios, categorías y proyectos. Fichas por locale se vinculan por identificadores compartidos. Schemas Zod validan datos de contenido en build y el payload del wizard en cliente. Las imágenes locales aprobadas se importan como assets para metadata/dimensiones y generación responsive; no guardar copias de una imagen si no están confirmados licencia/derechos.

El proyecto no tiene base de datos ni fuente externa de contenido. El modo demo no persiste el payload del wizard; el estado temporal vive solo en memoria de la isla. Un contrato `QuoteTransport` mantiene UI, validación y transporte separados. El adaptador simulado nunca hace red.

## 6. CI y hosting

- GitHub Actions: checkout, configurar Node 24.12.0, `npm ci`, Astro check, lint, Vitest, build y Playwright Chromium. El workflow no contiene pasos de deploy ni secretos.
- Fijar action majors/SHA revisando compatibilidad oficial al crear el workflow; habilitar actualizaciones automatizadas de acciones y dependencias.
- Vercel es candidato para servir el directorio estático `dist`; sin adapter/server functions. Astro y Vercel autodetectan builds estáticos, pero alojamiento, cuenta, dominio, configuración y publicación necesitan aprobación separada.
- No se define DNS, dominio, credenciales, variables de entorno ni proveedor de envío en este diseño.

## 7. Alternativas evaluadas

| Alternativa                       | Evaluación                                                                                                                                                                                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| HTML/CSS/JS estático como V1      | Mínimo overhead pero el sitio ya necesita colecciones, rutas traducidas, validación y componentes compartidos; repetir la estructura elevaría el coste de mantenimiento. Sigue siendo válida para una versión reducida sin wizard ni portfolio de contenido. |
| Astro + Tailwind + isla React     | Recomendación. Sostiene HTML estático y content-first; React queda acotado a la interacción compleja. Riesgo: más dependencias y coordinación de versiones.                                                                                                  |
| Next.js/SSR                       | Descartada por ahora: no se aprobó contenido dinámico, cuentas, personalización por request ni persistencia. Aumenta runtime y superficie de despliegue sin necesidad demostrada.                                                                            |
| React SPA/Vite                    | Descartada: manda JavaScript cliente y reduce la ventaja de prerenderizado SEO para páginas de contenido.                                                                                                                                                    |
| Base de datos/CMS                 | No se justifica con catálogo editorial pequeño y repositorio como fuente de verdad; añadiría operación, permisos y coste. Reevaluar si personal no técnico necesita publicar con frecuencia.                                                                 |
| Servicio de formularios o backend | No introducir hasta aprobar proveedor, privacidad, seguridad y destinatario. El contrato permite integrar uno más adelante sin acoplar la UI.                                                                                                                |

## Estado tras Fase 4.5 — Configurador de presupuesto

La aplicación conserva generación estática Astro. Solo las páginas ES/GL/EN de presupuesto hidratan una isla React (`client:load`); el resto del sitio no importa el wizard interactivo. El formulario se separa entre diccionarios (`src/i18n/quote-dictionaries.ts`), schema/normalización Zod (`src/lib/quote/schema.ts`), reducer (`src/lib/quote/state.ts`), resolución del contexto URL (`src/lib/quote/context.ts`), componentes React y transporte (`src/lib/quote/demo-transport.ts`). El conjunto no incorpora dependencias nuevas.

El adaptador no usa red. Los datos del formulario permanecen solo en memoria; al cambiar idioma se confirma explícitamente la pérdida del borrador antes de la navegación. No se crea backend, API, almacenamiento ni precio. Los controles estáticos conservan explicación útil y no exponen un formulario inoperante si JavaScript no carga.

El build sigue produciendo 52 páginas estáticas. En el artefacto medido, `QuoteWizard` ocupa 121.997 bytes, el chunk compartido React 7.909 bytes y el JS total bajo `dist/_astro/` 342.223 bytes sin compresión. El baseline de bytes JS de Fase 4.4 no estaba registrado, así que no se afirma un delta. El detalle está en `PHASE_4_5_REPORT.md`.
