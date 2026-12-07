# Baseline de rendimiento — Fase 5.1

## Alcance y lectura

Matriz Lighthouse de laboratorio sobre el build estático local, antes del ajuste y sobre el build final. Cada valor es la mediana de tres ejecuciones independientes; bytes y solicitudes proceden de `network-requests` del informe Lighthouse. `Perf/A11y/BP/SEO` son puntuaciones Lighthouse de 0 a 100. Las cifras de transferencia son bytes observados por Chrome en el preview local, sin compresión HTTP; no representan una visita de producción ni datos de usuarios.

Perfiles móviles: Lighthouse emula 412×823 CSS px, DPR 1,75, Moto G Power y throttling simulado de 4× CPU, RTT 150 ms y throughput configurado 1.638,4 Kbps. Perfil escritorio: preset Lighthouse desktop, viewport emulado 1350×940 DPR 1. La matriz inicial y final conservó versiones, rutas, servidor y configuración. Las condiciones completas y sus límites están en [PERFORMANCE_METHODOLOGY.md](PERFORMANCE_METHODOLOGY.md).

## Comparación por ruta y dispositivo

Tiempos en milisegundos. La flecha indica **baseline → final**. CLS usa cuatro decimales; transferencia usa bytes decimales. A11y/BP/SEO son puntuaciones de la matriz final.

| Ruta              | Perfil     |    Perf | A11y |  BP | SEO |     FCP |       LCP | Speed Index | TBT |      CLS | Solicitudes | Transferencia (B) |
| ----------------- | ---------- | ------: | ---: | --: | --: | ------: | --------: | ----------: | --: | -------: | ----------: | ----------------: |
| Inicio            | Escritorio | 100→100 |  100 | 100 |  66 | 211→247 |   328→327 |     211→247 |   0 | 0.0064→0 |       15→15 |     347917→348025 |
| Inicio            | Móvil      | 100→100 |  100 | 100 |  66 | 756→906 | 1281→1356 |     756→906 |   0 | 0.0005→0 |       13→11 |     659220→462142 |
| Nosotros          | Escritorio | 100→100 |   96 | 100 |  66 | 205→246 |   327→346 |     205→246 |   0 | 0.0043→0 |         8→8 |     120531→120646 |
| Nosotros          | Móvil      | 100→100 |   96 | 100 |  66 | 755→906 | 1506→1506 |     755→906 |   0 | 0.0009→0 |         7→7 |     145814→145929 |
| Servicios         | Escritorio | 100→100 |  100 | 100 |  66 | 210→248 |   329→328 |     210→248 |   0 | 0.0043→0 |       12→12 |     205630→205744 |
| Servicios         | Móvil      | 100→100 |  100 | 100 |  66 | 757→907 | 1282→1508 |     757→907 |   0 | 0.0021→0 |       11→11 |     489444→489558 |
| Ficha de servicio | Escritorio | 100→100 |   96 | 100 |  66 | 205→247 |   366→307 |     205→247 |   0 | 0.0145→0 |         9→9 |     180917→181048 |
| Ficha de servicio | Móvil      |   99→99 |   96 | 100 |  66 | 755→906 | 2105→2031 |     755→906 |   0 | 0.0185→0 |         8→8 |     325859→325990 |
| Portfolio         | Escritorio | 100→100 |   98 | 100 |  66 | 208→248 |   208→248 |     208→248 |   0 | 0.0092→0 |       13→13 |     373008→373128 |
| Portfolio         | Móvil      | 100→100 |   98 | 100 |  66 | 758→907 |   758→907 |     758→907 |   0 | 0.0135→0 |       12→12 |     630642→630762 |
| Ficha de proyecto | Escritorio | 100→100 |  100 | 100 |  66 | 206→249 |   446→449 |     206→249 |   0 | 0.0039→0 |       12→12 |     421766→421880 |
| Ficha de proyecto | Móvil      |  99→100 |  100 | 100 |  66 | 755→909 | 2030→1809 |     755→909 |   0 | 0.0013→0 |       10→10 |     469604→469718 |
| Presupuesto       | Escritorio | 100→100 |  100 | 100 |  66 | 207→246 |   207→246 |     207→246 |   0 | 0.0078→0 |       10→10 |     197403→197519 |
| Presupuesto       | Móvil      | 100→100 |  100 | 100 |  66 | 756→904 |   756→904 |     756→904 |   0 | 0.0014→0 |         9→9 |     197403→197519 |
| Contacto          | Escritorio | 100→100 |  100 | 100 |  66 | 205→246 |   205→246 |     205→246 |   0 | 0.0429→0 |         7→7 |       91241→91357 |
| Contacto          | Móvil      | 100→100 |  100 | 100 |  66 | 754→906 |   754→906 |     754→906 |   0 | 0.0149→0 |         6→6 |       91241→91357 |

## Lectura de resultados

- La matriz final tiene Performance mediana de 99 o 100 en todas las rutas y perfiles. Todos los LCP móviles medidos quedan por debajo de 2,5 s; el máximo es 2,031 s en la ficha de servicio. TBT es 0 ms y CLS mediano es 0 en las 16 combinaciones finales.
- Inicio móvil redujo 197.078 bytes observados (29,9 %) y dos solicitudes frente al baseline. El cambio principal comprobado es que las tarjetas de proyectos bajo el contenido inicial ya no se cargan eager en Inicio.
- La imagen LCP de las fichas de servicio pasó de `loading=lazy` sin `fetchpriority` a `loading=eager` con `fetchpriority=high`. El informe final confirma que es descubrible en el HTML y no diferida. El LCP móvil mediano pasó de 2.105 a 2.031 ms; esta diferencia es de laboratorio y no se extrapola a campo.
- La precarga de fuentes locales eliminó el salto de texto diagnosticado en Portfolio escritorio: tres ejecuciones de diagnóstico posteriores dieron CLS 0. La matriz final mantiene CLS 0 en las 16 medianas.
- FCP/Speed Index aparecen sistemáticamente unos 40 ms más altos en escritorio y alrededor de 150 ms en móvil en la tanda final, incluso en rutas ajenas a las modificaciones. No se encontró una causa de código común; se registran como variación de entorno/tanda, no se ocultan ni se presentan como regresión causal probada.
- Las puntuaciones Lighthouse de accesibilidad son 96 para Nosotros y fichas de servicio, 98 para Portfolio, y 100 en las demás rutas medidas. El informe automatizado no es una auditoría WCAG completa. Los informes individuales contienen el detalle de cada auditoría.
- SEO 66 en todas las rutas es consecuencia deliberada de `noindex, nofollow` mientras el contenido y la publicación no estén aprobados. No se quitó la política para alterar el score.

## Variantes lingüísticas

Se midieron tres veces en perfil móvil Inicio y ficha de servicio en gallego e inglés. Las medianas de Lighthouse Performance son 100 para ambas portadas; en ficha de servicio, 99 para gallego y 99 para inglés. LCP mediano aproximado: 1.355 s (Inicio GL), 1.284 s (Inicio EN), 2.033 s (servicio GL) y 2.029 s (servicio EN). CLS fue 0 en las 12 ejecuciones. Los informes JSON están en `reports/performance/after/locales/`.

## Evidencia sin procesar

- Baseline comparativo: 48 JSON y 48 HTML en `reports/performance/before/`.
- Matriz final: 48 JSON y 48 HTML en `reports/performance/after/final/`.
- Comprobaciones de idioma: 12 JSON en `reports/performance/after/locales/`.
- Ejecuciones exploratorias y trazas CLS: conservadas bajo `reports/performance/after/`; no se mezclan en la matriz comparativa final.

No se ejecutó ni se declara una medición de campo, CrUX o INP.
