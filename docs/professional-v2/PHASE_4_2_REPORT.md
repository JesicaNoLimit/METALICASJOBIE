# Informe — Fase 4.2: Homepage premium e identidad visual

## Resultado

La portada técnica se sustituyó en ES, GL y EN por una homepage editorial responsive. La empresa se identifica en todo momento como proyecto ficticio de demostración; no hay testimonios, clientes, proyectos construidos, datos de contacto ni afirmaciones empresariales reales.

## Preflight y preservación

- Rama al inicio y al cierre: `develop/v2-professional-edition`.
- HEAD de partida: `5dfa6fa57d2b64258a9e1301c309225d2db7c153`.
- `main`: `3791d7539718d845e8b2e71bec478f4718352030`; tag `v1.0.0-academic`: `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- El árbol ya estaba sucio al iniciar: cambios documentales de Fases 2–3/Fase 4.1 y scaffolding no confirmado; se conservaron. No hubo commits, merge, push ni despliegue. La documentación y capturas `docs/academic-v1/` no se editaron.
- Archivo anómalo en raíz: `tablish v2 architecture and technical foundations` (sufijo Unicode privado). Se pudo leer durante el preflight; contiene salida antigua de diagnóstico Git. Se dejó intacto, no se buscaron ni terminaron procesos y se excluye de esta fase.
- `FoundationPage.astro` se conserva como componente de referencia técnica sin ruta ni enlace comercial; la portada pública no lo importa. No se borraron archivos previos.

## Implementación

- Isotipo MJ y variantes SVG en `public/brand/`, favicon actualizado e integración del lockup HTML/SVG en cabecera, portada y footer.
- Cabecera reutiliza rutas y menú móvil existentes; selector de tema ahora usa tres botones accesibles con estado `aria-pressed`. Footer editorial con navegación, categorías, aviso demostrativo y enlaces legales; sin datos de contacto.
- Home en seis bloques: hero, identidad/valores, categorías, portfolio vacío, proceso conceptual y CTA de presupuesto simulado. Las cuatro categorías provienen de Content Collections con IDs estables y traducciones por locale.
- Ilustraciones vectoriales originales marcan el hero y categorías como conceptuales. El portfolio permanece vacío y no genera fichas de proyectos.
- Tokens y CSS refinados para max-width editorial de 88rem, layouts asimétricos, paleta semántica, geometría de controles y reflow en móviles/zoom. Preferencia `prefers-reduced-motion` se mantiene.
- Las traducciones se integran en ES/GL/EN; gallego e inglés siguen necesitando revisión humana.

## Rutas y SEO

La portada usa `/`, `/gl/` y `/en/`. Se verificó generación estática de 22 rutas en el build. No se asignó dominio. Se conserva `noindex, nofollow`; los canonical/hreflang y sitemap dependen de la URL pública central y su aprobación. Las páginas internas siguen siendo placeholders de fases posteriores.

## Capturas

Capturas completas, DPR predeterminado del navegador de prueba, generadas por Playwright Chromium local sobre `http://localhost:4321`, viewport exacto, con tema aplicado a través del control accesible y `animations: disabled`:

Entorno de captura y reproducción: Windows, Node.js 24.12.0, npm 11.6.2, Playwright 1.65.2, Chromium 159.0.8154.6, DPR 1; viewport fijado en cada captura. La aplicación se sirvió localmente y no se consultó dominio público.

| Viewport  | Claro                                               | Oscuro                                             |
| --------- | --------------------------------------------------- | -------------------------------------------------- |
| 1920×1080 | `screenshots/phase-4-2/desktop-1920x1080-light.png` | `screenshots/phase-4-2/desktop-1920x1080-dark.png` |
| 768×1024  | `screenshots/phase-4-2/tablet-768x1024-light.png`   | `screenshots/phase-4-2/tablet-768x1024-dark.png`   |
| 390×844   | `screenshots/phase-4-2/mobile-390x844-light.png`    | `screenshots/phase-4-2/mobile-390x844-dark.png`    |

También se revisaron visualmente escritorio claro y móvil claro/oscuro. No se generaron capturas con menú abierto en esta fase.

## Validación ejecutada

- `npm run typecheck`: correcto, Astro Check 0 errores, 0 warnings, 0 hints.
- `npm run lint`: correcto.
- `npm run test`: 7 archivos, 20 pruebas correctas.
- `npm run test:e2e`: 14 pruebas correctas (rutas, secciones, locales, tema/persistencia/fallback, menú, teclado, enlaces, solicitudes externas, overflow responsive y al 200 %, movimiento reducido, metadatos y seis capturas).
- `npm run build`: correcto, salida estática; 22 rutas.
- En E2E no se observaron errores de página/consola en el conjunto cubierto ni peticiones externas. Solo recursos locales y localhost. No se enviaron formularios.
- Se detectaron y corrigieron desbordamientos de texto a escala del 200 % en cabecera/CTA, servicios y titulares; la comprobación correspondiente ahora pasa.
- No se ejecutó Lighthouse: no se pudo usar el navegador MCP conectado porque su perfil estaba ya abierto por otro proceso; no se instalaron herramientas. No se reportan scores ni métricas de campo.
- Las comprobaciones automatizadas no son una declaración de conformidad WCAG 2.2 AA; queda revisión manual completa con teclado, lectores de pantalla y contraste del contenido final.

## Recursos y dependencias pendientes

No se descargaron imágenes, no se generaron fotografías y no se añadieron dependencias. Consultar [IMAGE_PRODUCTION_PLAN.md](IMAGE_PRODUCTION_PLAN.md). Derechos de las imágenes académicas siguen sin confirmar; fuentes reales de proyectos y autorización de cualquier imagen futura también están pendientes.

## Archivos

La implementación afecta componentes Astro de portada/cabecera/footer/tema/idioma, páginas de inicio localizadas, tokens CSS, diccionarios, 12 documentos JSON de categoría, SVG de marca/favicon y E2E. Documentación: este informe, [BRAND_IDENTITY.md](BRAND_IDENTITY.md), [IMAGE_PRODUCTION_PLAN.md](IMAGE_PRODUCTION_PLAN.md), actualizaciones en DESIGN_SYSTEM, ROADMAP, DECISIONS, QUALITY_STRATEGY y README. Todos los cambios siguen sin commit junto con el trabajo previo.

## Riesgos y entrada a la Fase 4.3

Antes de crear páginas completas de Nosotros y Servicios, aprobar contenido demostrativo en cada idioma y realizar revisión humana GL/EN. No indexar hasta aprobar dominio, textos y aspectos legales. Mantener la limitación explícita de que los enlaces de categorías aterrizan en la página placeholder de Servicios. No reemplazar ilustraciones por fotografías hasta verificar derechos o generar recursos con aprobación. Repetir revisión de contraste, teclado y lector de pantalla sobre contenido final.

La fase se detiene aquí. La Fase 4.3 requiere autorización expresa.

## Estado Git de cierre

HEAD sigue en `5dfa6fa57d2b64258a9e1301c309225d2db7c153` y la rama activa es `develop/v2-professional-edition`. `main` sigue en `3791d7539718d845e8b2e71bec478f4718352030`; el tag anotado `v1.0.0-academic` continúa apuntando al commit desreferenciado `86772b8954ce8c876c580d3f417e8837410b2aa9`. No hay cambios en `docs/academic-v1/`. El árbol conserva cambios anteriores sin confirmar y suma los archivos de Fase 4.2; no se creó commit. El archivo anómalo permanece presente e intacto.
