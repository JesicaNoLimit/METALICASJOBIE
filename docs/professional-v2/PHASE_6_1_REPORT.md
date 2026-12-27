# Fase 6.1 — Cierre técnico y preparación para publicación

## Resultado

Se revisó el estado real de la rama y se preparó el cierre técnico de V2. La implementación conserva sus 52 páginas estáticas, tres idiomas, tres preferencias de tema, configurador local de cinco pasos y portfolio de seis propuestas. La comparativa de Inicio de Fase 5.4 registró en laboratorio mejoras de Lighthouse Performance de 91 a 100 en escritorio y de 75 a 100 en móvil; el mayor LCP medido bajó de 2,005 s a 0,365 s en escritorio y de 11,779 s a 1,656 s en móvil. Son mediciones locales del checkpoint evaluado, no resultados de campo ni garantía del alojamiento.

## Estado Git y consolidación

- Rama: `develop/v2-professional-edition`.
- HEAD de partida: `d7560b7f4c830156a179d2e7a252655958ea09f8`.
- `main` preservada en `3791d7539718d845e8b2e71bec478f4718352030`.
- Tag académico preservado en `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- El checkpoint de esta fase incorpora cambios legítimos de Fase 5.4, revisión legal, protección del build y documentación de publicación. El mensaje autorizado es `chore(release): finalize v2 and prepare publication`.
- `debug.log`, el archivo anómalo de raíz, evidencia académica con nombres, dependencias, builds y evidencias brutas de rendimiento no forman parte del commit.

El número exacto de archivos y el nuevo HEAD se registran en el informe final de la sesión tras verificar el commit. No se realizó push, merge, PR ni despliegue.

## Evidencia académica y privacidad

`public/images/image.png` y `docs/academic-v1/evaluation/grade-10-feedback-original.png` se verificaron como copias byte a byte: 116.354 bytes cada una, SHA-256 `36c51df059e0415838329fb66cc3667e9a92f332eb130a36481f3fb5b5286aff`. La captura contiene nombres de pila y comentarios de evaluación. Los originales se preservan y se excluyen del commit y del README.

El script `scripts/exclude-private-academic-evidence.mjs`, encadenado al comando `npm run build`, retira el archivo exacto `dist/images/image.png` después del build. Se verificó que el resultado `dist` no lo contiene. En una instancia local aislada, Astro dev respondió `200 image/png`, 116.354 bytes, a `/images/image.png`: la imagen sigue accesible en desarrollo. No compartir ese servidor ni publicar directamente `public/`. El flujo de producción debe utilizar exclusivamente el `dist` resultante de `npm run build`. La ubicación privada definitiva de los masters y la copia pública redactada quedan para una decisión posterior; la captura no se ha alterado.

## Evidencias y repositorio

Los 321 informes históricos de rendimiento (255.506.749 bytes) permanecen íntegros en `reports/performance/` y fuera del historial ordinario. La comparación Fase 5.4 aporta seis capturas y doce JSON Lighthouse (8.048.201 bytes). Junto a doce capturas legales, el conjunto visual seleccionado ocupa 12.180.617 bytes; total de estos artefactos seleccionados: 20.228.818 bytes. Se inspeccionaron capturas y JSON antes de incluirlos. El inventario y política de conservación están en `AUDIT_ARTIFACTS_STRATEGY.md` y se detallan en `REPOSITORY_HYGIENE_REPORT.md`.

## Preparación técnica

La aplicación tiene salida estática Astro (`dist`) y un lockfile npm. `npm run build` excluye la evidencia de calificación. Vercel es candidato, no está configurado ni verificado mediante despliegue. GitHub Actions contiene jobs de calidad, Chromium/Firefox/WebKit y accesibilidad, con permisos `contents: read` y checkout sin credenciales persistentes; no hay resultado remoto que declarar.

Canonical y hreflang dependen de `PUBLIC_SITE_URL`; no hay dominio aprobado. Las páginas mantienen `noindex, nofollow`; `robots.txt` permite rastreo y el sitemap no incluye rutas indexables. Las cabeceras CSP, referrer, MIME y permisos están propuestas en documentación, no verificadas en alojamiento. HSTS no está habilitado.

## Validación

Como `npm ci` no pudo sustituir el `node_modules` del workspace debido a un binario bloqueado, las validaciones se ejecutaron contra una copia temporal aislada del código y la configuración, con instalación limpia desde el mismo lockfile:

| Comprobación                  | Resultado                                                       |
| ----------------------------- | --------------------------------------------------------------- |
| `npm ci` aislado              | Aprobado: 405 paquetes instalados; npm reporta 4 moderadas      |
| Astro Check                   | Aprobado: 115 archivos, 0 errores/avisos/hints                  |
| ESLint                        | Aprobado                                                        |
| Prettier                      | Aprobado para fuentes y documentación modificada                |
| Vitest                        | 43/43 aprobadas                                                 |
| Build de producción           | Aprobado: 52 páginas                                            |
| Playwright funcional Chromium | 47/47 aprobadas contra preview estático                         |
| Axe legal Chromium            | 12/12 aprobadas (3 locales × 4 temas/preferencias)              |
| `git diff --check`            | Aprobado; solo avisos de conversión LF/CRLF del entorno Windows |

El `dist` aislado pesa 13.354.157 bytes (229 archivos). No incluye `images/image.png`, rutas de auditoría ni el PNG original de evaluación. Esta medición es el tamaño completo del árbol generado, no los bytes transferidos por una visita. Las pruebas Firefox/WebKit no se repitieron en Fase 6.1 porque la modificación se limitó a copy legal, su test y la protección post-build; los casos legales de Firefox y WebKit ya habían pasado en la revisión legal previa. La CI remota, Safari/iOS real, lectores de pantalla reales y zoom nativo continúan sin verificación.

Una instalación aislada con `npm ci` desde el `package-lock.json` terminó correctamente (405 paquetes instalados). npm notificó cuatro vulnerabilidades moderadas en la cadena de build `astro → svgo → css-select → css-what`, relacionadas con los avisos GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942 y GHSA-9j36-46c5-8qff. El árbol instalado usa `css-what@7.0.0`, dentro de los rangos avisados por npm. La recomendación automática ofrece un cambio forzado a Astro 5.15.9 que npm califica como breaking; no se aplicó. La superficie es principalmente de procesamiento de SVG durante build, no se ha demostrado una ruta explotable con contenido no confiable. El riesgo queda abierto para evaluación/actualización compatible.

El intento de `npm ci` sobre `node_modules` del workspace falló con `EPERM` al borrar el binario nativo de Lightning CSS, que estaba bloqueado. No se detuvieron procesos ajenos. El segundo `npm audit` recibió un error de endpoint antes de que la consulta escalada devolviera los avisos anteriores. No se declara limpio el audit.

## Estado de publicación

V2 está preparada técnicamente para una futura revisión de publicación, pero no para publicación pública inmediata. Antes hacen falta decisiones de dominio y alojamiento, revisión jurídica y lingüística profesional, confirmación de derechos de recursos, decisión sobre evidencia académica y datos de terceros, verificación de CI remota y validación de cabeceras y privacidad en el alojamiento real. No se atribuye licencia al proyecto completo ni se declara conformidad WCAG completa.

## Inventario para el README de Fase 6.2

- Capturas originales V1: `docs/academic-v1/screenshots/` (12 PNG de escritorio, tablet y móvil). Su procedencia y derechos deben revisarse antes de mostrarlas públicamente.
- Capturas V2: carpetas `docs/professional-v2/screenshots/phase-4-7-2/`, `phase-4-7-3/` y `phase-5-3-1/`; revisar selección, peso y datos antes de uso.
- Comparativa visual: `screenshots/phase-5-4-comparison/` (seis capturas de Inicio V1/V2 en condiciones documentadas).
- Métricas: `V1_V2_COMPARISON.md` y `PHASE_5_4_REPORT.md`; resultados locales de laboratorio, no datos de usuarios.
- Calificación: evidencia auténtica preservada en las ubicaciones originales/documentales, no apta para publicación en su estado actual porque muestra nombres y comentarios. No incorporada aquí ni al README.
- Tecnologías y arquitectura: `ARCHITECTURE.md`, `DEPENDENCIES.md`, `FOUNDATION_REPORT.md` y `DEVELOPMENT_SETUP.md`.
- Créditos/atribuciones: `LICENSING_AND_ATTRIBUTION.md`; confirmar derechos y coautoría antes de publicar.
- Documentación técnica: inventario de `docs/professional-v2/README.md`; no es necesario reproducirla íntegramente en el README público.
