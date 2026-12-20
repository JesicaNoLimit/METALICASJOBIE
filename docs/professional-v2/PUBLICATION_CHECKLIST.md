# Lista de comprobación de publicación

Estado a cierre de Fase 6.1. «Pendiente» significa que no hay evidencia suficiente para darlo por resuelto.

## Bloqueos antes de publicación pública

- [ ] Aprobar dominio y `PUBLIC_SITE_URL`; verificar canonical, hreflang, Open Graph, sitemap y redirecciones en ese host.
- [ ] Elegir alojamiento y revisar sus logs, cookies técnicas, retención, ubicación, subprocesadores y medidas de seguridad.
- [ ] Mantener `noindex, nofollow` hasta aprobar expresamente contenido, traducciones y rutas indexables.
- [ ] Revisar legalmente la información ilustrativa y adaptarla a la entidad y tratamientos reales; no inventar identidad del responsable.
- [ ] Confirmar derechos y condiciones de uso de recursos gráficos, fuentes, marca y materiales académicos compartidos.
- [ ] Revisar traducciones ES/GL/EN por una persona competente; revisión legal de las versiones publicadas.
- [ ] No publicar la captura de calificación original: contiene nombres de pila y comentarios de evaluación. Obtener autorización de terceros y preparar una copia redactada en Fase 6.2 si se decide mostrarla.
- [ ] Mantener el original fuera del contenido público y no servir `public/images/image.png` mediante un servidor de desarrollo expuesto.
- [ ] Ejecutar CI remota real y revisar protección de rama antes de integrar.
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
