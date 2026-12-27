# Presupuestos de rendimiento

Los valores de esta tabla son objetivos de producto; las columnas de resultado son mediciones Lighthouse de laboratorio de esta fase, no una garantía de usuario real.

| Métrica                                   |                           Presupuesto |                                                        Resultado Fase 5.1 | Estado                                    |
| ----------------------------------------- | ------------------------------------: | ------------------------------------------------------------------------: | ----------------------------------------- |
| Lighthouse Performance                    |                                   ≥95 |                     99–100 mediana en las 16 combinaciones de ruta/perfil | Cumple en la muestra                      |
| Lighthouse Accessibility                  |             100 objetivo automatizado |                                                         96–100 según ruta | Parcial; requiere auditoría formal/manual |
| Lighthouse Best Practices                 |                                   100 |                                                         100 en la muestra | Cumple en la muestra                      |
| Lighthouse SEO                            | 100 solo cuando indexación se apruebe |                                         66 por `noindex, nofollow` actual | No objetivo durante prepublicación        |
| LCP laboratorio                           |                                ≤2,5 s |                                              máximo mediano 2,031 s móvil | Cumple en la muestra                      |
| CLS laboratorio                           |                                  ≤0,1 |                                mediana final 0 en todas las combinaciones | Cumple en la muestra; no campo            |
| TBT laboratorio                           |                               ≤200 ms |                                         0 ms en las medianas de la matriz | Cumple en la muestra; no equivale a INP   |
| Solicitudes externas no autorizadas       |                                     0 | 0 observadas en los recorridos automatizados previos y suites funcionales | Sin regresión observada                   |
| Reducción inventario V2 equivalente vs V1 |                        −85 % objetivo |             No evaluado por inventario semántico equivalente en esta fase | Pendiente de comparar                     |

## Presupuestos operativos propuestos

- Mantener LCP ≤2,5 s, CLS ≤0,1 y TBT ≤200 ms para laboratorio con el perfil fijado.
- Reservar solicitudes eager para imagen LCP y contenido que aparece en el primer viewport; diferir tarjetas y galerías secundarias.
- Evitar que JavaScript del configurador sea transferido en rutas que no alojan la isla.
- Revisar tamaño comprimido por ruta cuando se confirme alojamiento y compresión. La transferencia local actual no se usa como sustituto de gzip/Brotli.
- Definir objetivos de bytes por tipo de ruta en Fase 5.2 tras examinar `image-delivery-insight` y selección de DPR; no degradar activos para ajustarse a números sin inspección visual.
- Mantener registro de FCP/LCP/TBT/CLS por tres repeticiones y mediana; añadir rango cuando se compare en CI.
- No reportar INP o Core Web Vitals de campo hasta tener datos reales representativos con aprobación de privacidad.
