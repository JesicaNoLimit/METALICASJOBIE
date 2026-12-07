# Propuesta de cabeceras de seguridad para producción

Estado: propuesta; no instalada ni comprobada en Vercel. `astro preview` no replica el proveedor de alojamiento.

| Cabecera                    | Propuesta                                                                   | Condición                                                                                                      |
| --------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `X-Content-Type-Options`    | `nosniff`                                                                   | Validar tipos MIME de todos los assets                                                                         |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`                                           | Comprobar enlaces externos futuros y política informativa                                                      |
| `Permissions-Policy`        | Deshabilitar cámara, micrófono y geolocalización que no usa la app          | Revisar si se incorpora alguna API legítima                                                                    |
| `frame-ancestors`           | `'none'` o lista aprobada                                                   | Aplicar en CSP; confirmar si se necesita incrustación                                                          |
| `Strict-Transport-Security` | Activar solo con HTTPS estable                                              | Requiere dominio aprobado, HTTPS y revisión del alcance; no habilitar `includeSubDomains`/preload sin análisis |
| `Content-Security-Policy`   | Empezar en `Report-Only`; política por recursos locales y sin `unsafe-eval` | Enumerar y resolver todos los scripts/estilos inline antes de enforcement                                      |

## CSP y scripts Astro

El build contiene scripts inline para menú, tema, selector de idioma y lógica de tema. Una CSP `script-src 'self'` los bloquearía. No se propone añadir `'unsafe-inline'` como atajo ni `'unsafe-eval'`. Antes de enforcement se debe diseñar una estrategia compatible (por ejemplo, hashes de contenido calculados en build, revisados ante cada cambio), desplegar primero `Content-Security-Policy-Report-Only` y comprobar todos los recorridos: navegación sin/con JS, tema, galería, filtros e isla del configurador. Los estilos inline y las APIs/atributos de componentes requieren una auditoría equivalente de `style-src`.

Propuesta inicial a revisar con el proveedor: `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; upgrade-insecure-requests` más un `script-src` con hashes exactos del artefacto. **No copiar ni publicar esta política sin generar hashes y validar reportes**. La ausencia de una CSP activa es riesgo residual, no vulnerabilidad confirmada en este preview.

No se conoce dominio final, cabeceras, CDN, TLS, caché ni logs del alojamiento. Las cabeceras, compresión y HSTS requieren prueba contra una instancia de producción antes de retirar `noindex` o publicar.
