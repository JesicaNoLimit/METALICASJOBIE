# Lista de comprobación de publicación

Estado a cierre de Fase 6.1. «Pendiente» significa que no hay evidencia suficiente para darlo por resuelto.

## Bloqueos antes de publicación pública

- [ ] Mantener documentado el override temporal de la cadena Astro/SVGO: `npm audit` y el gate de nivel high pasan en la resolución local, pero css-select/css-what exceden los rangos declarados por SVGO. Revisar cada 30 días y retirarlo cuando exista soporte upstream. Ver `PHASE_6_3_3_REPORT.md`.

- [ ] Aprobar dominio y `PUBLIC_SITE_URL`; verificar canonical, hreflang, Open Graph, sitemap y redirecciones en ese host.
- [ ] Elegir alojamiento y revisar sus logs, cookies técnicas, retención, ubicación, subprocesadores y medidas de seguridad.
- [ ] Mantener `noindex, nofollow` hasta aprobar expresamente contenido, traducciones y rutas indexables.
- [ ] Revisar legalmente la información ilustrativa y adaptarla a la entidad y tratamientos reales; no inventar identidad del responsable.
- [ ] Conservar notices y licencias de dependencias, fuentes y cualquier recurso de terceros; la autora autorizó la publicación de sus recursos propios. Mantener los créditos de la V1 colaborativa.
- [ ] Revisar traducciones ES/GL/EN por una persona competente; revisión legal de las versiones publicadas.
- [x] Publicar la captura auténtica de evaluación autorizada por la autora en el README, sin censurar el nombre de pila de Artem ni los comentarios. El respaldo íntegro se conserva fuera del checkout y `dist`; la copia documental de Git no forma parte del sitio.
- [x] Retirar los originales duplicados de `public/` y del checkout después de verificar el respaldo privado permanente. No exponer Astro dev ni servir `public/` directamente.
- [ ] Ejecutar CI remota real y revisar protección de rama antes de integrar.
- [ ] Revisar Firefox en una ejecución real de GitHub Actions; no se declara aprobado hasta que esa ejecución termine correctamente.
- [ ] Verificar cabeceras, CSP, caché, compresión y comportamiento de privacidad en el host elegido.

## Comprobaciones antes de generar artefacto

- [ ] Usar el runtime fijado por `package.json` e instalación reproducible `npm ci`.
- [ ] Ejecutar Astro Check, ESLint, Prettier, Vitest y build.
- [ ] Confirmar 52 páginas y revisar el contenido de `dist` por secretos, informes privados, originales y archivos accidentales.
- [ ] Ejecutar pruebas funcionales y accesibilidad pertinentes en preview estático.
- [ ] Confirmar que el comando utilizado es `npm run build`, que encadena la exclusión de la evidencia privada.
- [ ] Confirmar que no hay envíos reales del configurador ni peticiones externas no autorizadas.
- [ ] Validar rutas localizadas y metadatos en el dominio aprobado.

## Condiciones no equivalentes a una certificación

- Lighthouse/axe automatizados no acreditan conformidad WCAG completa.
- WebKit de escritorio no equivale a Safari/iOS real.
- Comparativa V1/V2 y Lighthouse describen laboratorio local, no Core Web Vitals de campo.
- La CI configurada no se considera validada remotamente hasta que exista una ejecución en GitHub Actions.
