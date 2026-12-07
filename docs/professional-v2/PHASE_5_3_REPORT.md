# Fase 5.3 — Seguridad, estabilidad, cross-browser e integración continua

Fecha: 7 de diciembre de 2026. Rama: `develop/v2-professional-edition`.

## Resumen

Se consolidaron Fases 5.1 y 5.2 en el checkpoint autorizado `8c07e8b6696e42ecb1b61afa0dd7a7094a14227a` (`perf(a11y): optimize performance and strengthen accessibility`). Antes de preparar ese commit se revisaron las 58 rutas staged, se excluyeron los 321 informes Lighthouse de rendimiento (255.506.749 B) y se conservaron fuera del índice; 18 JSON de accesibilidad y su manifiesto de integridad formaron parte del checkpoint. El inventario con rutas, tamaños y SHA-256 cubre los 339 artefactos originales (260.692.890 B). No se movieron ni eliminaron informes.

La Fase 5.3 no tiene commit propio. Se revisó seguridad y privacidad del frontend, exposición del build, dependencias, CI y compatibilidad funcional de tres motores. Se reparó una discrepancia real de puerto en la suite axe, se robusteció la espera de imágenes lazy en pruebas cross-browser y se reemplazó el hero duplicado de Servicios por una imagen local distinta de soldadura. No se realizó push, merge ni despliegue.

## Resultados

| Área                            | Resultado verificado                                                                                  |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Instalación limpia del lockfile | `npm ci` temporal en Windows: 405 paquetes instalados, 412 auditados; sin vulnerabilidades reportadas |
| `npm audit --audit-level=high`  | 0 vulnerabilidades en la consulta del registro del 7-12-2026                                          |
| Astro Check                     | 114 archivos; 0 errores, warnings o hints                                                             |
| ESLint / Prettier               | Aprobados                                                                                             |
| Vitest                          | 40/40                                                                                                 |
| Build                           | Aprobado; 52 páginas HTML estáticas                                                                   |
| E2E Chromium                    | 46/46                                                                                                 |
| E2E Firefox                     | 46/46                                                                                                 |
| E2E WebKit                      | 46/46                                                                                                 |
| Axe                             | 214/214; misma matriz de 52 páginas y cuatro estados visuales documentados en Fase 5.2                |
| `git diff --check`              | Aprobado; Git mostró avisos esperados de conversión LF/CRLF en Windows                                |

Las suites funcionales son 46 casos únicos ejecutados en tres motores; no son 138 casos diferentes. La matriz axe corre en Chromium. Firefox se debió lanzar fuera del sandbox porque la ejecución aislada se bloqueaba incluso en una navegación simple; fuera de este, las 46 pruebas finalizaron. WebKit ejecutó las 46 dentro del entorno. Las pruebas axe se repitieron después de corregir el puerto del preview y aprobaron.

## Seguridad, privacidad y build

No se confirmó una vulnerabilidad explotable. El contenido arbitrario de la descripción del presupuesto se mantiene como texto y no se ejecuta en una prueba de regresión; el flujo no envía datos ni los persiste. El almacenamiento de aplicación observado se limita a la preferencia de tema en `localStorage`. Las pruebas no detectaron solicitudes externas en los recorridos cubiertos. No se localizaron APIs de inserción HTML insegura, `eval`, XHR o envío mediante `fetch` en el código funcional inspeccionado.

El build contiene 229 archivos y 13.356.263 bytes agregados: 52 HTML, 22 SVG, 68 AVIF, 68 WebP, 10 WOFF2, 1 CSS, 3 JS, 3 TXT y 1 XML. No contiene PNG, source maps, `.env`, `debug.log`, informes, docs internos ni rutas locales de perfil. El mayor JS mide 212.317 B. El total agregado no representa lo transferido por una ruta individual.

No se verificaron cabeceras de producción, TLS, CDN, caché ni tratamiento del futuro hosting. Se documentó una propuesta progresiva de cabeceras; no se activa CSP a ciegas porque Astro genera scripts inline y no se permite relajar CSP con `unsafe-eval`. HSTS queda supeditado a un dominio HTTPS aprobado.

## CI y estabilidad

El workflow separa calidad/build, E2E en matriz Chromium/Firefox/WebKit y axe en Chromium. Acciones fijadas por SHA, permisos mínimos, checkout sin persistir credenciales, `npm ci`, auditoría de dependencias y preview estático en puerto `4397`. El config axe anteriormente esperaba `4401`; se alineó con el servidor de preview y ahora 214 casos pasan. Se excluyen capturas de la suite funcional para evitar colisiones. La sintaxis del YAML se revisó con Prettier; no hubo ejecución remota de GitHub Actions ni `actionlint` local.

WebKit no solicita imágenes `loading="lazy"` aún fuera de viewport; la aserción inicial confundía “todavía no solicitada” con recurso roto. La prueba ahora solicita eager solo durante la comprobación y confirma carga natural. Ningún ajuste de carga del producto fue necesario. Los históricos timeouts del servidor dev no se reprodujeron contra el preview estático con dos workers.

## Solicitud adicional: hero de Servicios

La página de Servicios ya no reutiliza la imagen de materiales de Nosotros. Ahora utiliza el recurso local `/images/optimized/service-repair-fabrication/service-repair-fabrication-1200.webp`, que muestra soldadura, con texto alternativo localizado. El test confirma que las rutas de ambos heroes usan recursos distintos. No se incorporaron imágenes externas.

## Cambios de Fase 5.3

- Workflow CI ampliado y endurecido; configuración local E2E de preview con tres motores y exclusión de axe/capturas.
- Configuración axe alineada al preview en puerto 4397.
- Nuevas pruebas de texto HTML/JS como entrada y privacidad/transporte simulado; expectativas de carga responsive adaptadas a lazy loading.
- Hero de Servicios con imagen distinta y alt traducido.
- Documentación: auditoría de seguridad, hallazgos, dependencias, cross-browser, CI, reproducibilidad y propuesta de cabeceras.

## Limitaciones y condiciones previas a publicación

- Sin ejecución remota de GitHub Actions.
- Sin lector de pantalla real, zoom nativo al 200/400 %, Safari real/iOS ni dispositivos físicos; axe/Lighthouse no sustituyen esa evaluación.
- No se verificaron hosting, logs, retención, dominio, TLS, cabeceras de producción ni políticas de terceros.
- `npm ci` se validó en copia temporal solo para dependencias; no se ejecutó build en un checkout temporal limpio.
- Derechos de imágenes IA, traducciones humanas, revisión legal, responsable aplicable y dominio siguen pendientes.
- No se declara seguridad absoluta, conformidad WCAG completa ni cumplimiento legal.

## Próxima fase propuesta: 5.4

Preparar una comparación V1/V2 reproducible de rendimiento y experiencia, con entorno, condiciones de caché, dispositivos, navegación y metodología comparables. Definir qué rutas son equivalentes, separar métricas de laboratorio y usuario real y no comparar resultados históricos con configuraciones distintas sin explicar su límite. Antes de abrir 5.4, autorizar y consolidar los cambios pendientes de Fase 5.3 en un commit independiente.

## Documentación de apoyo

- [Auditoría de seguridad](SECURITY_AUDIT.md) y [hallazgos](SECURITY_FINDINGS.md).
- [Dependencias](DEPENDENCY_AUDIT.md).
- [Compatibilidad por motor](CROSS_BROWSER_COMPATIBILITY.md).
- [Validación CI](CI_VALIDATION_REPORT.md) y [reproducibilidad](REPRODUCIBILITY_GUIDE.md).
- [Cabeceras propuestas](PRODUCTION_SECURITY_HEADERS.md).
