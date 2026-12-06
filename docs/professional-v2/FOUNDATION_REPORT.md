# Informe de fundamentos — Fase 3

Fecha: 2026-12-05. Rama de trabajo: `develop/v2-professional-edition`.

## Alcance realizado

Se configuró Astro con salida estática, strict TypeScript, Tailwind 4, integración React, Zod y tres Content Collections. Se añadieron tokens claro/oscuro, fuentes locales, componentes Astro reutilizables, selector de tema (system/light/dark), páginas mínimas ES/GL/EN, diccionarios, helpers de ruta y SEO, modelos de contenido, transporte simulado de presupuestos, Vitest, Playwright y GitHub Actions sin despliegue.

Los cuatro HTML, hojas CSS, JavaScript e imágenes académicas permanecen en sus rutas originales; no se migraron al build, no se editaron ni se usaron en V2. La carpeta de evidencias académicas no se cambió. No hay datos empresariales reales ni imágenes de portfolio.

## Preflight y referencias

- Árbol limpio al inicio de Fase 3; rama activa `develop/v2-professional-edition`.
- Commit inicial: `5dfa6fa57d2b64258a9e1301c309225d2db7c153`.
- `main` al inicio: `3791d7539718d845e8b2e71bec478f4718352030`.
- `v1.0.0-academic^{}` al inicio: `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- Runtime instalado: Node `v24.12.0`; npm `11.6.2`.
- Preflight de rama limpio, sin alterar referencias protegidas.

## Dependencias

Versiones exactas instaladas están registradas en [DEPENDENCIES.md](DEPENDENCIES.md), `package.json` y `package-lock.json`. `npm install` resolvió el árbol sin conflictos peer y sin opciones de relajación. La instalación limpia final informó 0 vulnerabilidades en 410 paquetes auditados. No se usaron pagos/servicios asociados al negocio. Chromium y FFmpeg de Playwright se descargaron para ejecutar E2E.

## Validación observada

| Comprobación            | Resultado                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Typecheck `astro check` | Pasó en la última ejecución; 35 archivos, 0 errores, 0 warnings, 0 hints.                                                       |
| ESLint                  | Pasó sobre TypeScript/JavaScript nuevo. Los `.js` académicos están excluidos para no alterar su calidad/historial.              |
| Prettier `--check`      | Pasó; `.prettierignore` preserva código V1 y `docs/academic-v1/`.                                                               |
| Vitest                  | Pasó; 6 archivos, 17 tests.                                                                                                     |
| Playwright              | Pasó; 9 E2E en Chromium, incluido fallback de tema con almacenamiento bloqueado.                                                |
| Build                   | Pasó; salida estática, tres páginas ES/GL/EN.                                                                                   |
| Navegación ES/GL/EN     | Verificada por E2E, incluyendo `lang` y cambio entre páginas equivalentes de inicio.                                            |
| Tema                    | E2E verificó preferencia del sistema, selección manual, persistencia al recargar y reacción a cambio de `prefers-color-scheme`. |
| Teclado                 | E2E verificó aparición y activación del enlace de salto al contenido.                                                           |
| Tráfico/submisiones     | E2E verificó que la shell no solicita hosts externos y no genera peticiones no-GET durante interacción local.                   |
| Recursos/consola        | E2E recorrió las tres rutas sin errores de consola, errores de página ni solicitudes fallidas.                                  |
| Responsive              | E2E pasó sin overflow en 390×844, 768×1024 y 1920×1080.                                                                         |
| Screenshots             | Generadas: `screenshots/mobile-390x844.png`, `tablet-768x1024.png` y `desktop-1440x900.png`.                                    |
| Lighthouse              | No ejecutado; los objetivos Lighthouse de Fase 2 son criterios futuros, no métricas de esta base.                               |

Una primera ejecución de `npm ci` detectó entradas opcionales multiplataforma que faltaban en el lockfile generado bajo Windows. Se regeneró con `npm install --package-lock-only --include=optional` y la segunda `npm ci` terminó correctamente (403 paquetes añadidos, 410 auditados, 0 vulnerabilidades). No se relajaron peers ni se usó `--force`.

## Sistema visual y tema

Implementados tokens semánticos para fondo, superficies, texto, texto atenuado, borde, foco y acento; escala de display fluida, espaciado de sección, radios, sombra, componentes de control, foco visible y `prefers-reduced-motion`. El cobre original se reserva para relleno con texto carbón; el acento de texto se ajusta por tema para conservar contraste. Inter y Space Grotesk son locales y sus paquetes incluyen SIL OFL 1.1.

El selector usa HTML nativo accesible, persiste exclusivamente la preferencia visual y soporta almacenamiento bloqueado mediante fallback sistema. Un script síncrono de `<head>` aplica tema antes del contenido visible; el test cubre su estado resultante, aunque no sustituye una inspección fotométrica de parpadeo en dispositivo real.

## Internacionalización y contenido

- Rutas estáticas: `/`, `/gl/`, `/en/`, con `lang` correcto.
- Los diccionarios tienen tipos derivados del español y un test recursivo de claves faltantes.
- Canonical/hreflang solo se generan con `PUBLIC_SITE_URL` configurada; no existe dominio inventado.
- Los textos gallegos e ingleses de la demo son borradores y requieren revisión lingüística humana antes de tratarse como copy final.
- Schemas para servicios, categorías, proyectos, imágenes/galerías, SEO y solicitud de presupuesto. Publicar imagen requiere derechos aprobados con referencia; proyecto verificado requiere evidencia.
- Cada colección contiene un solo fixture sintético no publicado para comprobar loaders y validación. No se añadieron clientes, certificaciones, proyectos reales, testimonios ni experiencia.

## Archivos

Añadidos: configuración raíz Astro/TypeScript/npm/ESLint/Prettier/Vitest/Playwright, `.nvmrc`, `.npmrc`, `.gitignore`, `.prettierignore`, `.env.example`, workflow CI, componentes/layout/páginas mínimas bajo `src/`, fixtures no publicados, modelos y tests, E2E, favicon SVG original, notices OFL, lockfile y capturas.

Modificados: documentos previos de planificación en `docs/professional-v2/` (README, arquitectura, modelo de contenido, decisiones, sistema visual, estrategia de calidad, flujo de presupuesto, sitemap y roadmap) para reflejar decisiones de Fase 3; creados `DEPENDENCIES.md`, `DEVELOPMENT_SETUP.md`, este informe y capturas. Eliminados: ninguno. Los archivos de aplicación académica y toda la documentación `docs/academic-v1/` permanecen sin cambios.

## Limitaciones y deuda abierta

- Los tests de tema prueban el DOM y almacenamiento del navegador, no contraste medido de cada componente ni la ausencia visual de un flash con captura de alta velocidad.
- La experiencia es una página técnica mínima, no una web corporativa; falta navegación y contenido de producto.
- No hay lógica de comprobación de equivalencia de traducciones para páginas dinámicas ni contenido real; solo página principal y helper.
- El adaptador simulado valida y responde éxito/error determinista para tests; wizard, estados visibles de carga/error, latencia y bloqueo de doble envío aún no están implementados.
- No se estableció URL pública; canonical y hreflang están omitidos por diseño hasta aprobación.
- Derechos de activos, traducciones humanas, copy legal y marca gráfica requieren validación.
- Se fijó Node 24.12.0 porque está instalado; revisar parches soportados antes de CI compartida o despliegue.
- No se desplegó ni se conectó la cuenta de Vercel.

## Entrada propuesta a Fase 4

Requiere autorización expresa. Alcance sugerido: navegación responsive completa, selector de idioma que conserve equivalentes en rutas internas, 404, política final de canonical/hreflang cuando exista dominio, sitemap, diccionarios UI completos y pruebas de accesibilidad manual. Antes de publicar contenido, mantener rotulado demo y no cargar imágenes hasta documentar sus derechos. No iniciar portfolio ni wizard completo como parte del cierre automático de esta Fase 3.
