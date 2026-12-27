# Fase 5.4 — Comparativa V1/V2

## Resultado

Se creó el checkpoint autorizado para Fases 5.3 y 5.3.1: `d7560b7f4c830156a179d2e7a252655958ea09f8` (`feat(v2): finalize corporate copy and validate production readiness`). La comparación se ejecutó sobre la V1 inmutable `v1.0.0-academic` (`86772b8954ce8c876c580d3f417e8837410b2aa9`) y el build de la V2 en ese HEAD. No hubo cambios de aplicación durante las mediciones, ni push, merge o despliegue.

La medición repetida comparable disponible es la página de Inicio: tres ejecuciones Lighthouse válidas por versión y perfil. La V2 transfiere menos bytes y presenta un LCP de laboratorio notablemente menor. Su FCP fue algo mayor. Estas observaciones describen los artefactos locales en el entorno indicado; no son datos de usuarios reales ni una garantía de producción.

## Metodología

- Commit evaluado V2: `d7560b7f4c830156a179d2e7a252655958ea09f8`.
- V1: extracción temporal de `v1.0.0-academic`, sin modificar el tag ni el árbol académico.
- Servidor: `python -m http.server` de Python 3.8.10 para ambos sitios, en loopback, puertos 45241 (V1) y 45242 (V2); respuestas HTTP 200. V2 servida desde `dist` de un build Astro de producción.
- Lighthouse 13.7.0, Chrome Headless 158.0.0.0, Windows 10.0.26300, Node 24.12.0 y npm 11.6.2. Lighthouse emuló Chrome 136 en los perfiles.
- Cada corrida utilizó un perfil Lighthouse independiente y caché limpia; cada combinación/version tuvo tres observaciones. Se comparan medianas y rangos, no la mejor corrida.
- Escritorio: emulación 1350×940 CSS, DPR 1, CPU 1×, throttling simulado 40 ms RTT y 10.240 Kbps.
- Móvil: emulación 412×823 CSS, DPR 1,75, perfil Moto G Power (2022), CPU 4×, 150 ms RTT, 1.638,4 Kbps de throughput simulado.
- Las ejecuciones ocurrieron el 7 de diciembre de 2026 UTC. Los seis JSON por versión están conservados en `reports/comparison-5-4/{v1,v2}/`.

Una primera tanda de corridas etiquetadas como escritorio no llevaba el preset de escritorio en todos los casos. Se detectó verificando `screenEmulation` en los JSON; esas salidas no se utilizaron como resultados finales. Se repitieron y se conservaron únicamente las tres corridas cuyo JSON confirma el perfil descrito. No se ocultó ni se interpretó como regresión funcional.

## Resultados de Lighthouse

| Versión | Perfil     | Performance | Accessibility | Best Practices | SEO |    FCP mediana (rango) |      LCP mediana (rango) | Speed Index mediana |  TBT | CLS mediana | Solicitudes | Transferido según Lighthouse |
| ------- | ---------- | ----------: | ------------: | -------------: | --: | ---------------------: | -----------------------: | ------------------: | ---: | ----------: | ----------: | ---------------------------: |
| V1      | Escritorio |          91 |           100 |             96 |  91 |       254 ms (242–255) |    2.005 s (2.002–2.020) |              254 ms | 0 ms |           0 |           7 |                  2.224.187 B |
| V2      | Escritorio |         100 |           100 |            100 |  66 |       285 ms (284–288) |         365 ms (364–388) |              285 ms | 0 ms |           0 |          15 |                    431.058 B |
| V1      | Móvil      |          75 |           100 |             96 |  91 |       903 ms (902–903) | 11.779 s (11.778–11.779) |              903 ms | 0 ms |      0,0055 |           7 |                  2.224.187 B |
| V2      | Móvil      |         100 |           100 |            100 |  66 | 1.206 ms (1.205–1.208) |    1.656 s (1.505–1.658) |            1.206 ms | 0 ms |           0 |          11 |                    545.369 B |

### Lectura de resultados

- Transferencia observada de Inicio: reducción de 80,6 % en escritorio y 75,5 % en móvil frente a V1. Los bytes son la suma de recursos observada por Lighthouse en esta ejecución local; no son el peso total del repositorio ni equivalen a transferencia comprimida en el hosting futuro.
- LCP móvil mediano: de 11,779 s a 1,656 s. LCP de escritorio: de 2,005 s a 0,365 s.
- FCP/Speed Index mediano creció 31 ms en escritorio y 303 ms en móvil; se informa como contrapeso y no se atribuye causalidad a un cambio concreto.
- TBT fue 0 ms en las cuatro medianas. TBT es una métrica de laboratorio y no sustituye INP.
- V2 obtiene SEO 66 por las directivas prepublicación `noindex, nofollow`; V1 obtiene 91. No se retiró la política deliberada para elevar la puntuación.
- No se dispone de CrUX ni de Core Web Vitals de campo. No se certifica el estado de CWV de usuarios reales.

El inventario comparable de rendimiento solo cubre la homepage: no hay mediciones equivalentes V1 de las otras páginas y no se extrapolan estos resultados a todo el sitio.

## Evidencias y capturas

Se conservan 12 informes JSON Lighthouse, seis por versión. Las capturas emparejadas de portada, tema claro, DPR 1 y viewport visible (no página completa) son:

- `screenshots/phase-5-4-comparison/v1-home-desktop-1920x1080.png`
- `screenshots/phase-5-4-comparison/v2-home-desktop-1920x1080.png`
- `screenshots/phase-5-4-comparison/v1-home-tablet-768x1024.png`
- `screenshots/phase-5-4-comparison/v2-home-tablet-768x1024.png`
- `screenshots/phase-5-4-comparison/v1-home-mobile-390x844.png`
- `screenshots/phase-5-4-comparison/v2-home-mobile-390x844.png`

Se inspeccionaron visualmente las capturas V2 de escritorio y móvil. La captura de escritorio conserva la composición editorial de dos columnas y muestra la imagen de estructura metálica; en móvil, la secuencia se apila y el titular/CTA siguen visibles. El recorte móvil prioriza la unión estructural. Estas capturas no constituyen una comparación exhaustiva de todas las páginas, temas o locales.

Los JSON seleccionados son evidencia detallada, pero Lighthouse los genera con rutas locales y metadatos de entorno. Se mantienen fuera del commit y deben tratarse como artefactos técnicos; revisar/anonimizar cualquier copia antes de compartirla externamente. Las evidencias brutas históricas de Fase 5.1 se conservan sin modificarlas en su ubicación original y no se incorporaron a Git.

## Alcance funcional y validación

Este trabajo no cambió código funcional. El checkpoint había pasado Astro Check (114 archivos), ESLint, Prettier, Vitest (40), build (52 páginas), Playwright funcional (47 casos por Chromium, Firefox y WebKit) y axe (214 comprobaciones), según `PHASE_5_3_1_REPORT.md`. No se repitieron esas pruebas porque la comparación solo generó informes/capturas y documentación, sin alterar fuentes.

Se creó el build de producción para V2 y se comprobó su servicio local. La V1 se extrajo del tag protegido en una ubicación temporal. No se ejecutó el conjunto entero de validaciones de software como parte de esta fase de medición.

## Git, procesos y límites

- Rama: `develop/v2-professional-edition`.
- HEAD: `d7560b7f4c830156a179d2e7a252655958ea09f8`.
- `main` verificada en `3791d7539718d845e8b2e71bec478f4718352030`; tag académico verificado en el commit original.
- No se hizo otro commit, staging, push, merge ni despliegue.
- El directorio de medición y capturas, y los informes históricos sin seguimiento, permanecen sin consolidar. `debug.log` y el archivo anómalo de raíz se preservaron y excluyeron.
- Los servidores Python de comparación fueron iniciados para esta fase en los puertos 45241 y 45242. La consulta del proceso de cierre devolvió “Acceso denegado”; por tanto, no se afirma que se hayan detenido. No se enviaron señales a procesos no verificables.
- Lighthouse emitió avisos de limpieza de directorios temporales en Windows; los procesos finalizaron y los JSON se guardaron. No se borraron esos temporales manualmente.

## Conclusión y siguientes pasos

La comparación de laboratorio de Inicio favorece a la V2 en Performance, LCP y bytes transferidos. La menor velocidad de FCP/Speed Index en V2 y la diferencia deliberada de SEO deben considerarse junto a esos resultados. Para una decisión de publicación aún son necesarias la revisión legal y lingüística humana, la aprobación de dominio/hosting, la confirmación de derechos, la revisión de cabeceras en el alojamiento real y datos de campo posteriores a publicar con autorización.

La fase queda cerrada. La siguiente etapa requerirá autorización independiente; no se inició Fase 6.
