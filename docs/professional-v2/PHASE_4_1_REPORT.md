# Fase 4.1 — Navegación y estructura global

**Estado:** completada en la rama `develop/v2-professional-edition`; sin commit, merge, push ni despliegue.
**Alcance:** shell de navegación, páginas mínimas por idioma, SEO condicionado, 404, documentación y pruebas. Las páginas comerciales permanecen como marcadores explícitos.

## Resultado

- Se centralizó el mapa de 7 secciones y sus 21 rutas equivalentes en `src/i18n/routes.ts`. El español no tiene prefijo; gallego e inglés usan `/gl/` y `/en/`.
- Se completó la cabecera con navegación, página activa, selector de idioma y tema, CTA de presupuesto y menú móvil tipo disclosure. Escape cierra el menú y devuelve el foco al botón; los enlaces cierran el panel al navegar. No se usa trampa de foco porque el menú no es modal.
- Se completó el footer traducido con rutas secundarias, aviso demostrativo y ausencia expresa de datos de contacto o perfiles externos.
- Las páginas de Nosotros, Servicios, Portfolio, Presupuesto, Contacto y Legal existen en los tres idiomas. Son marcadores `noindex, nofollow`; no presentan servicios, proyectos, testimonios o identidad empresarial como reales. Presupuesto indica que no se transmiten datos.
- Se reservaron rutas dinámicas de proyectos por idioma mediante `getStaticPaths()` vacío. No se genera ninguna ficha sin contenido expresamente aprobado.
- La página 404 estática ofrece recuperación a Inicio, Servicios, Proyectos y Contacto. El HTML de 404 usa español y el selector indica que cambiar idioma abre la home de ese idioma.
- Se añadieron title, descripción, Open Graph, canonical, hreflang, x-default y favicon. No se emiten URL absolutas cuando `PUBLIC_SITE_URL` está vacía o no es válida. El dominio sigue sin aprobarse.
- `robots.txt` permite rastreo para que los buscadores puedan leer la directiva noindex. El sitemap sigue el mapa central, pero queda vacío porque ninguna página está aprobada para indexación. No contiene localhost ni un dominio inventado.
- Se deshabilitó la barra de desarrollo de Astro en el proyecto para que no cubra la interfaz en las vistas de referencia. La barra solo pertenece al modo desarrollo y no se publica.

## Rutas generadas

| Página        | Español                        | Gallego                     | Inglés                      |
| ------------- | ------------------------------ | --------------------------- | --------------------------- |
| Inicio        | `/`                            | `/gl/`                      | `/en/`                      |
| Nosotros      | `/nosotros/`                   | `/gl/sobre/`                | `/en/about/`                |
| Servicios     | `/servicios/`                  | `/gl/servizos/`             | `/en/services/`             |
| Portfolio     | `/trabajos/`                   | `/gl/traballos/`            | `/en/work/`                 |
| Presupuesto   | `/presupuesto/`                | `/gl/orzamento/`            | `/en/quote/`                |
| Contacto      | `/contacto/`                   | `/gl/contacto/`             | `/en/contact/`              |
| Legal         | `/legal/`                      | `/gl/legal/`                | `/en/legal/`                |
| No encontrada | `/404.html` del build estático | Estrategia común en español | Estrategia común en español |

Las rutas de detalle son dinámicas y no producen páginas hasta disponer de proyectos aprobados.

## Componentes y archivos principales

- Añadidos: `src/i18n/routes.ts`, `src/i18n/routes.test.ts`, `src/components/PlaceholderPage.astro`, las 18 páginas internas localizadas, las tres rutas dinámicas vacías, `src/pages/404.astro`, `src/pages/sitemap.xml.ts`, `public/robots.txt` y `docs/professional-v2/PHASE_4_1_REPORT.md`.
- Modificados: `Header.astro`, `LanguagePicker.astro`, `Footer.astro`, `BaseLayout.astro`, `FoundationPage.astro`, diccionarios, estilos globales, wrappers de home, configuración de Astro, configuración E2E y la suite Playwright.
- No se añadieron dependencias. Se preservaron las páginas/documentos académicos y los recursos originales.

## Validación

Comprobaciones ejecutadas localmente:

- `npm run typecheck`: 0 errores, 0 avisos y 0 sugerencias en 63 archivos analizados.
- `npm run lint`: correcto.
- `npm run format:check`: correcto tras aplicar Prettier a los documentos y fuentes nuevos o modificados.
- `npm test`: 7 archivos y 20 pruebas unitarias aprobadas.
- `npm run test:e2e`: 13 pruebas aprobadas en Chromium. Incluyen 21 rutas, metadatos y active state, equivalencia de idioma, menú móvil/teclado/Escape, tema en todas las rutas y persistencia, almacenamiento bloqueado, landmarks/foco, reduced motion, errores de consola, enlaces internos, ausencia de tráfico externo, 404, robots/sitemap/favicon, overflow en tres anchos, zoom de texto al 200 % y capturas.
- Lighthouse no se ejecutó: no forma parte de las dependencias disponibles y esta fase no instaló herramientas. No se afirman puntuaciones.
- El workflow existente `.github/workflows/ci.yml` incluye `npm ci`, typecheck, lint, formato, unit tests, build y E2E con Chromium; tiene permiso `contents: read` y no despliega. Su ejecución remota no se verificó en esta fase.

### Capturas

Guardadas bajo `docs/professional-v2/screenshots/phase-4-1/`:

- `desktop-1920x1080-light.png`, `desktop-1920x1080-dark.png`.
- `tablet-768x1024-light.png`, `tablet-768x1024-dark.png`.
- `mobile-390x844-light.png`, `mobile-390x844-dark.png`.
- `mobile-390x844-light-menu-open.png`, `mobile-390x844-dark-menu-open.png`.

Las dimensiones declaradas son el viewport del navegador; las capturas usan página completa, por lo que su altura en píxeles excede el viewport cuando hay contenido desplazable. La página Inicio sigue siendo la muestra de tokens de Fase 3, no una home comercial terminada.

## Accesibilidad y limitaciones

- Se revisaron mediante Playwright teclado, enlace de salto, landmarks, foco visible, apertura/cierre del menú, Escape y restauración del foco, selectores con etiquetas, reduced motion en CSS, overflow en escritorio/tablet/móvil y reflow al duplicar el tamaño base del texto.
- Ratios calculados para los tokens de texto: acento claro `#8C4018` sobre marfil `#F5F4F0`: 6,67:1; acento oscuro `#F09A60` sobre carbón `#101214`: 8,49:1; texto carbón sobre cobre `#D97732`: 5,93:1; texto muted claro: 7,20:1; texto muted oscuro: 11,26:1. Esos pares superan 4,5:1, pero esto no constituye una auditoría WCAG completa ni prueba todas las combinaciones/estados.
- El servidor Astro ya estaba activo en `localhost:4321`; Playwright lo reutilizó. La primera ejecución sufrió colisión de puerto/resolución IPv4, se adaptó a `localhost` y se completó sin detener el proceso.
- No se verificó el fallback 404 en Vercel ni en otro hosting real. El comportamiento documentado es el archivo estático estándar `404.html`; la estrategia localizada de hosting queda pendiente.
- Gallego e inglés son traducciones provisionales y requieren revisión humana. Legal es contenido demostrativo pendiente de revisión profesional.
- No se publicaron imágenes ni datos externos. El nombre original se mantiene acompañado del aviso de proyecto ficticio.
- El árbol de Git ya contenía cambios no confirmados de Fase 3 al iniciar esta fase, además de un archivo no seguido con nombre anómalo que el sistema informó como bloqueado por otro proceso. Se preservaron; no se atribuyen a Fase 4.1. Consultar el resumen de Git final antes de continuar.

## Requisitos pendientes y riesgos

1. Aprobar dominio público para canonical, hreflang y entradas de sitemap.
2. Revisión humana de gallego e inglés y del texto legal demostrativo.
3. Confirmar derechos antes de incorporar fotografías, renders o activos de marca.
4. Aprobar contenido de empresa, servicios y proyectos; no hay portfolio publicable aún.
5. Elegir y verificar la configuración final de errores 404 del alojamiento.
6. Ejecutar Lighthouse y evaluación manual con lector de pantalla en una fase de contenido estable.

## Propuesta de Fase 4.2

Desarrollar las páginas editoriales de Nosotros y Servicios con copy demostrativo aprobado y traducible, conservar `noindex` hasta revisión lingüística/legal, validar estructura semántica y SEO sin activar datos estructurados de empresa. No incorporar imágenes hasta cerrar derechos. Criterios de entrada: aprobación de la narrativa de demostración y revisores para gallego/inglés; ningún dato empresarial sin verificar.
