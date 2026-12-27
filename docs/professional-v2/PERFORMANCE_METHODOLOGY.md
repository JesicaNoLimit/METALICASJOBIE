# Metodología de rendimiento — Fase 5.1

## Entorno

- Fecha de ejecución: 7 de diciembre de 2026 (UTC en `fetchTime` de Lighthouse).
- Sistema: Windows NT 10.0.26300.0.
- Node.js 24.12.0; npm 11.6.2.
- Astro 7.4.14.
- Lighthouse 13.7.0, obtenido mediante npm exec/cache local; no se añadió al manifiesto ni al lockfile del proyecto.
- Google Chrome estable 158.0.8127.108. Lighthouse usó Chrome headless local; la versión de Chrome utilizada por el UA emulado móvil aparece en los informes JSON.
- Commit evaluado: `f86de5b49210f3cdc0483c5586b17e30df50dbb1` para baseline y el build de la fase con modificaciones locales para medición final. No hubo otro commit.
- Build estático Astro, servido con `astro preview` en `127.0.0.1:4399`, sin proxy ni CDN. El preview responde `Cache-Control: no-cache`; no aplica compresión Brotli/Gzip.

## Configuración y repeticiones

Se usó la CLI de Lighthouse con las salidas HTML y JSON, un Chrome profile temporal administrado por Lighthouse y ejecuciones secuenciales. No hubo Playwright, capturas ni otro Lighthouse simultáneos durante cada matriz. Se usaron ocho rutas ES: Inicio, Nosotros, Servicios, ficha de puertas y ventanas, Portfolio, ficha de escalera suspendida, Presupuesto y Contacto. Cada ruta se midió en perfil móvil y escritorio con tres repeticiones; se informa mediana.

El perfil móvil predeterminado de Lighthouse 13.7 usa emulación 412×823 CSS px, DPR 1,75, dispositivo Moto G Power y throttling simulado: 4× CPU, RTT 150 ms y throughput nominal 1.638,4 Kbps (configuración registrada en JSON). El preset desktop emula 1350×940, DPR 1. El `userAgent`, versión, `benchmarkIndex`, settings completos y fecha de cada ejecución están preservados en JSON.

Lighthouse restableció almacenamiento/cache de acuerdo con su configuración por defecto (`disableStorageReset=false`). Cada ejecución se lanzó directamente a la ruta desde el preview. No se usó caché caliente entre repeticiones. La misma configuración se mantuvo antes/después.

Para revisar idiomas, se midieron Inicio y una ficha de servicio en GL y EN, tres ejecuciones móviles por ruta (12 JSON). Son un control representativo, no la matriz completa de todas las traducciones.

## Métricas e interpretación

Se conservan Performance, Accessibility, Best Practices, SEO, FCP, LCP, Speed Index, TBT, CLS, solicitudes y bytes de transferencia reportados por `network-requests`. TBT es una métrica de laboratorio y no sustituye INP. No hay usuarios reales suficientes ni medición CrUX; por tanto, no se declara Core Web Vitals de campo.

Los bytes son los reportados por Chrome en HTTP local e incluyen tamaños de transferencia HTTP indicados por Lighthouse, pero no representan compresión de producción. No deben confundirse con el tamaño íntegro del `dist`, ni con la suma de las variantes responsive que un navegador no descarga todas en una visita.

## Variabilidad y diagnóstico

Las tandas muestran FCP/Speed Index finales más altos (~40 ms desktop y ~150 ms móvil en casi todas las rutas) que los iniciales, mientras los scores permanecen esencialmente iguales. Esta tendencia general no se atribuyó causalmente al cambio porque también apareció en las mediciones exploratorias previas al preload de fuentes y no se limitó a páginas modificadas. Se conserva el dato y se recomienda repetir en una máquina de CI aislada si se requiere comparación fina.

Durante la medición exploratoria dos ejecuciones iniciales de Portfolio desktop mostraron CLS 0,123. Una traza identificó movimiento de nodos de texto cuando se aplicaban las fuentes locales tras el render inicial. Se añadió preload local de los dos archivos latinos ya incluidos en la aplicación. Tres diagnósticos posteriores dieron CLS 0; la matriz final tuvo mediana 0 en Portfolio y en todas las demás rutas. Los informes y trazas exploratorios se conservan en `reports/performance/after/`.

## Reproducir

1. Instalar dependencias desde el lockfile con Node/npm fijados.
2. Ejecutar `npm run build`.
3. En una terminal propia, ejecutar `npm run preview -- --host 127.0.0.1 --port 4399`.
4. Usar Lighthouse 13.7.0 y Chrome 158.0.8127.108. Ejecutar la CLI secuencialmente con `--output=html,json`, `--port=0`, flags headless registrados, y `--preset=desktop` solo para escritorio. El móvil usa el preset Lighthouse predeterminado.
5. Hacer tres ejecuciones por ruta/perfil; no ejecutar pruebas/capturas paralelamente. Calcular mediana de las tres.
6. Archivar cada HTML/JSON y registrar build, host, versiones y configuración.

Los informes JSON contienen los valores de configuración exactos para reconstruir los comandos y validar futuras versiones. La comparativa con la V1 se deja para Fase 5.4, porque aún debe asegurarse equivalencia de Chrome/Lighthouse, perfil y servidor.

El intento inicial de usar Chrome headless dentro del sandbox falló al iniciar el proceso GPU (`STATUS_ACCESS_DENIED`); se completó el benchmark con Chrome estable local, sin cerrar procesos de navegador preexistentes. Todas las matrices finales terminaron correctamente.
