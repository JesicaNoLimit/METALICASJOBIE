# Arquitectura recomendada

## 1. Decisión

Recomiendo Astro con salida estática como arquitectura base. El sitio es mayoritariamente contenido y solo el asistente de presupuesto requiere interacción rica. Astro prerenderiza páginas y permite hidratar componentes concretos, por lo que encaja con la prioridad de HTML estático y JavaScript mínimo. Astro 7.4.14 es el release estable consultado el 2026-12-05; sus requisitos actuales indican Node 22.23.4 o superior y descartan versiones impares recientes. Node 26.13.1 figura como LTS y Vercel anunció soporte de Node 26 para builds y Functions. [Astro install](https://docs.astro.build/en/install-and-setup/), [Node releases](https://nodejs.org/en/about/previous-releases), [Node 26 en Vercel](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel)

Astro Content Collections proporcionará validación de contenido y tipos generados desde sus schemas; Tailwind CSS 4.3.5 se integra mediante el plugin oficial de Vite. [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/), [Tailwind + Astro](https://tailwindcss.com/docs/installation/framework-guides/astro)

## 2. Versiones estables recomendadas

Versiones observadas en fuentes oficiales/registro del paquete el **2026-12-05**. Son una propuesta inicial, no instalaciones ni una garantía de que todas las combinaciones hayan sido integradas. Fase 3 deberá resolver peer dependencies, probar build/type-check y congelar versiones exactas en un lockfile antes de considerarlas aprobadas.

| Componente | Versión propuesta | Uso / condición |
|---|---:|---|
| Node.js | **26.13.1 LTS** | Entorno local y CI. En Vercel fijar `26.x` porque la plataforma elige parches dentro del major. |
| Astro | **7.4.14** | Sitio prerenderizado. |
| `@astrojs/check` | **0.9.12** | Diagnósticos y chequeo de tipos Astro. |
| `@astrojs/react` | **7.1.9** | Integración solo para la isla del wizard. |
| React / React DOM | **19.3.0** | Runtime de esa isla, si queda aprobada. |
| TypeScript | **6.0.3** | Compilador compatible con herramientas actuales del ecosistema Astro/ESLint. |
| Tailwind CSS / `@tailwindcss/vite` | **4.3.5 / 4.3.5** | CSS de utilidad y plugin Vite oficial. |
| Zod | **4.6.7** | Formularios y schemas de contenido, sujeto a validar compatibilidad de tipos con `astro/zod`. |
| Vitest | **5.1.2** | Pruebas unitarias/componentes; requiere Vite ≥6.4 y Node ≥22.12. |
| Playwright Test | **1.65.2** | Pruebas E2E Chromium/Firefox/WebKit. |
| ESLint | **10.16.0** | Lint de TS/JS. |
| `typescript-eslint` | **8.74.0** | Reglas/parser TypeScript; su matriz publicada admite TS <6.1. |
| `eslint-plugin-astro` | **3.2.3** | Lint de `.astro`; complemento comunitario. Revisar madurez/compatibilidad antes de bloquear CI. |
| Prettier | **3.10.2** | Formato; versión exacta fijada para consistencia. |
| Lighthouse CI (`@lhci/cli`) | **0.16.1** | Auditorías repetibles de laboratorio en CI, si la configuración no añade fragilidad. |

React 19.3 es estable según el blog oficial de React. Las versiones de paquetes fueron comprobadas en sus publicaciones oficiales o páginas npm enlazadas; ejemplos: [Astro](https://www.npmjs.com/package/astro), [React versions](https://react.dev/versions), [Zod](https://www.npmjs.com/package/zod), [Vitest](https://www.npmjs.com/package/vitest), [Playwright](https://www.npmjs.com/package/@playwright/test), [ESLint](https://www.npmjs.com/package/eslint), [Prettier](https://prettier.io/docs/install/).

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

Los nombres son una propuesta de planificación y se pueden ajustar al scaffold vigente de Astro durante Fase 3. Los ficheros académicos se excluyen del build y no se cambian.

## 5. Contenido, diseño y límites de datos

Astro Content Collections contienen servicios, categorías y proyectos. Fichas por locale se vinculan por identificadores compartidos. Schemas Zod validan datos de contenido en build y el payload del wizard en cliente. Las imágenes locales aprobadas se importan como assets para metadata/dimensiones y generación responsive; no guardar copias de una imagen si no están confirmados licencia/derechos.

El proyecto no tiene base de datos ni fuente externa de contenido. El modo demo no persiste el payload del wizard; el estado temporal vive solo en memoria de la isla. Un contrato `QuoteTransport` mantiene UI, validación y transporte separados. El adaptador simulado nunca hace red.

## 6. CI y hosting

- GitHub Actions: checkout, configurar Node 26, `npm ci`, Astro check, lint, formato en modo check, Vitest, Playwright, build y auditorías. Los navegadores de Playwright se instalarían en CI, no en esta fase.
- Fijar action majors/SHA revisando compatibilidad oficial al crear el workflow; habilitar actualizaciones automatizadas de acciones y dependencias.
- Vercel es candidato para servir el directorio estático `dist`; sin adapter/server functions. Astro y Vercel autodetectan builds estáticos, pero alojamiento, cuenta, dominio, configuración y publicación necesitan aprobación separada.
- No se define DNS, dominio, credenciales, variables de entorno ni proveedor de envío en este diseño.

## 7. Alternativas evaluadas

| Alternativa | Evaluación |
|---|---|
| HTML/CSS/JS estático como V1 | Mínimo overhead pero el sitio ya necesita colecciones, rutas traducidas, validación y componentes compartidos; repetir la estructura elevaría el coste de mantenimiento. Sigue siendo válida para una versión reducida sin wizard ni portfolio de contenido. |
| Astro + Tailwind + isla React | Recomendación. Sostiene HTML estático y content-first; React queda acotado a la interacción compleja. Riesgo: más dependencias y coordinación de versiones. |
| Next.js/SSR | Descartada por ahora: no se aprobó contenido dinámico, cuentas, personalización por request ni persistencia. Aumenta runtime y superficie de despliegue sin necesidad demostrada. |
| React SPA/Vite | Descartada: manda JavaScript cliente y reduce la ventaja de prerenderizado SEO para páginas de contenido. |
| Base de datos/CMS | No se justifica con catálogo editorial pequeño y repositorio como fuente de verdad; añadiría operación, permisos y coste. Reevaluar si personal no técnico necesita publicar con frecuencia. |
| Servicio de formularios o backend | No introducir hasta aprobar proveedor, privacidad, seguridad y destinatario. El contrato permite integrar uno más adelante sin acoplar la UI. |
