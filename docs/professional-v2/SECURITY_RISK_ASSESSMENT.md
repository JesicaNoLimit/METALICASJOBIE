# Fase 6.3.2 — Evaluación del riesgo de seguridad de dependencias

**Fecha:** 27 de diciembre de 2026<br>
**Rama/HEAD:** `develop/v2-professional-edition` / `75b1e5e52af71b53da65a3b8dff82d0270fd963b`<br>
**Alcance:** avisos vigentes de la cadena Astro/SVGO, código fuente, artefacto `dist` existente y workflow local de GitHub Actions. No se modificaron dependencias ni se repitieron builds o suites costosas.

## Veredicto

**B. Publicación bloqueada hasta corregir las vulnerabilidades o disponer de una resolución compatible y validada.**

La superficie de explotación directa en la web estática es **muy baja**: los avisos requieren que código de servidor/herramienta procese selectores, árboles HTML/XML o feeds no confiables. No se encontró una entrada pública para esos datos, ni el sitio utiliza el optimizador SVGO. Los paquetes afectados no aparecen en los bundles de navegador ni forman parte del artefacto estático como runtime.

Sin embargo, la cadena vulnerable sí se instala en los entornos de desarrollo y compilación, y el workflow de CI ejecuta `npm audit --audit-level=high`. El audit actual reporta dos avisos altos y, por tanto, ese paso falla. La aceptación del bajo riesgo en la web publicada no elimina ese fallo ni demuestra que el proceso de build esté corregido. No se considera que la condición de publicación esté satisfecha mientras la vulnerabilidad permanezca sin resolución compatible o la responsable no apruebe una excepción formal de release distinta del flujo actualmente configurado.

Este veredicto no afirma que haya ocurrido explotación. Tampoco declara que los avisos estén resueltos. Los overrides y el downgrade descartados en Fase 6.3.1 siguen sin autorizarse.

## Auditoría vigente y cadena afectada

`npm audit --json`, consultado el 27 de diciembre de 2026, informó cinco paquetes afectados: tres agregados como moderados y dos como altos. La cadena es `astro → svgo → css-select → (css-what, domutils)`. Los avisos de `astro`, `svgo` y `css-select` son agregados de npm a partir de sus dependencias; no corresponden a avisos independientes de esos tres proyectos en el reporte consultado. Hay nueve avisos concretos: tres para `css-what` y seis para `domutils`.

Resoluciones del lockfile: Astro 7.4.14, SVGO 4.1.0, css-select 6.0.0, css-what 7.0.0 y domutils 3.2.2. npm propone Astro 5.15.9 como arreglo automático, marcado como cambio semver mayor. Se descarta porque sería una degradación de la versión mayor actual y no está autorizada.

## Revisión por aviso

| Aviso y severidad original                                                                    | Condición de explotación descrita por el aviso                                                                                                                                   | Uso y exposición encontrados en este proyecto                                                                                                    | Impacto efectivo y residual                                                                                                                                                               |
| --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) — css-what, moderada | Una aplicación analiza un selector no confiable y después lo serializa/emite dentro de una hoja CSS, permitiendo escapar del ámbito previsto.                                    | No hay filtros construidos desde selectores de usuario ni generación de CSS desde entradas del visitante.                                        | No hay ruta de explotación identificada en producción. Riesgo teórico de integridad de estilos solo si en el futuro se conecta entrada no confiable a ese flujo en una herramienta/build. |
| [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) — css-what, moderada | El parser recibe selectores con miles de niveles de pseudoclases anidadas y agota la pila.                                                                                       | No se encontró llamada del proyecto a `css-what` ni parser de selector alimentado por URL/formulario.                                            | Denegación de servicio del proceso Node que analizara dicha entrada; no hay servicio Node público ni selector entrante identificado.                                                      |
| [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) — css-what, moderada | `stringify()` serializa un AST profundamente anidado derivado de entrada no confiable y agota la pila.                                                                           | El proyecto no construye ni serializa AST de selectores.                                                                                         | Mismo alcance: proceso de build/desarrollo si se añadiera ese flujo; no se identificó impacto en el sitio publicado.                                                                      |
| [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) — domutils, alta     | `removeSubsets()` recibe muchos nodos de HTML/XML no confiable, incluidos árboles anchos o profundos, y consume CPU; css-select puede invocarlo al consultar un array de raíces. | No se encontró HTML/XML remoto, subida de archivos ni consulta de raíces aportadas por usuarios. Los SVG del sitio son archivos del repositorio. | Denegación de servicio del proceso que procese un documento malicioso. La severidad original es alta, pero la condición de entrada no se observó en la app ni en el build configurado.    |
| [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w) — domutils, moderada | `find()`/`findAll()` y helpers recorren un documento no confiable profundamente anidado con coste cuadrático.                                                                    | No se usan esas funciones directamente y no se procesan documentos de usuario.                                                                   | Riesgo de disponibilidad limitado al procesamiento Node del árbol; sin superficie de runtime en el sitio estático.                                                                        |
| [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762) — domutils, moderada | `getText()`, `textContent()` o `innerText()` recorren un documento HTML/XML no confiable muy profundo hasta agotar la pila.                                                      | No hay función de extracción de texto de documentos de usuario en el código de aplicación.                                                       | Sin ruta pública identificada. Podría afectar al proceso de build únicamente si una futura herramienta entrega documentos no confiables a esas APIs.                                      |
| [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj) — domutils, moderada | `findOne()`, `existsOne()` o `getElementById()` recorren un documento no confiable profundamente anidado y agotan la pila.                                                       | No se localizó esa ruta de uso en la aplicación.                                                                                                 | Riesgo condicional de disponibilidad de un proceso Node, sin endpoint de aplicación que exponga esos métodos.                                                                             |
| [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) — domutils, moderada | `compareDocumentPosition()`/`uniqueSort()` compara nodos de documento no confiable con profundidad extrema y coste cuadrático.                                                   | No se invocan sobre documentos externos o introducidos por usuario.                                                                              | Sin vector de entrada identificado; impacto potencial de CPU en proceso Node bajo la precondición indicada.                                                                               |
| [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) — domutils, alta     | `getFeed()` procesa un RSS/Atom no confiable con elementos `item`/`entry` anidados y multiplica objetos de medios hasta agotar memoria.                                          | No existe parser RSS/Atom ni ingestión de feeds en el producto.                                                                                  | Impacto original alto de disponibilidad/memoria en una aplicación que expusiera esa operación; no se encontró ese uso en proyecto, build o web.                                           |

El detalle técnico de las condiciones de explotación y el parche indicado por cada advisory está en la [base oficial de avisos de GitHub](https://github.com/advisories). Los dos avisos altos corresponden a `removeSubsets()` y `getFeed()`; no se trata de dos endpoints vulnerables de la aplicación.

## Artefacto de producción

Se inspeccionó el `dist` local disponible, generado por la configuración estática del proyecto. Contiene 229 archivos: 52 HTML, 22 SVG, 68 AVIF, 68 WebP, 10 WOFF2, 3 JavaScript, 1 CSS, 3 TXT, 1 XML y un README de licencias. No contiene archivos de servidor Node, adaptadores, source maps, binarios `.node`, módulos `.mjs`/`.cjs`, directorios `/api` o `/_image`, ni endpoints de optimización SVG. El README bajo `dist/licenses/` es un recurso estático de atribución.

Astro está configurado con `output: 'static'`. No hay rutas API en `src/pages`. El módulo `astro/dist/assets/svg/svgo.js` carga SVGO de forma diferida para la API de optimizador configurable; la configuración de este proyecto no declara `svgOptimizer`, y no se encontró uso de `astro:assets`/`Image`/`Picture` que active optimización de SVG. Los SVG locales presentes se publican como archivos estáticos. Por tanto, en la configuración inspeccionada no se encontró una llamada de build a las funciones afectadas. Esto no elimina los paquetes de la instalación ni su riesgo de cadena de suministro.

Se revisaron los tres JS de `dist/_astro`: no contienen los nombres `svgo`, `css-select`, `css-what` o `domutils`. No hay Node runtime en el artefacto. Una plataforma futura podría, no obstante, ejecutar Node para construir antes de copiar los archivos; ese entorno pertenece al riesgo de build y no al runtime estático. El proveedor de alojamiento aún no se ha verificado.

No se localizó control de subida de archivos (`type="file"`), endpoint de procesamiento de SVG ni entrada de HTML/XML/feed. El configurador usa `DemoQuoteTransport`: valida localmente y devuelve estado sintético; no serializa ni transmite el payload. La auditoría previa de privacidad y los E2E registran cero solicitudes del configurador a orígenes externos. Estas pruebas respaldan los recorridos cubiertos, no una garantía universal.

## Desarrollo, build y CI

### Desarrollo y build local

Astro y la cadena SVGO están instalados en el entorno de desarrollo y la compilación. Aunque las funciones vulnerables no se configuran ni se invocan en el build observado, un proceso local que procesara documentos o selectores no confiables sí podría sufrir el impacto descrito. El proyecto no ofrece esa funcionalidad. Los recursos de la app (colecciones, SVG y derivados gráficos) provienen del árbol del repositorio; las 136 variantes de imágenes son recursos versionados/locales usados como salida, no URLs externas que se transformen al recibir una solicitud. Los originales PNG se procesan mediante un script local separado; CI ejecuta `build`, no `images:optimize`.

### GitHub Actions

El workflow `.github/workflows/ci.yml` declara `permissions: contents: read`, usa acciones fijadas por SHA, checkout con `persist-credentials: false`, eventos `pull_request` y push de la rama profesional. No usa `pull_request_target`, no declara secretos y limita los jobs funcionales y de accesibilidad a 30 y 20 minutos; el job `quality` no fija `timeout-minutes` explícito. Para pull requests de forks, el patrón `pull_request` y el permiso de solo lectura reducen exposición de credenciales; el workflow todavía instala dependencias y compila el contenido propuesto. Como en cualquier CI que ejecuta código de un PR, un PR malicioso puede cambiar workflow o scripts, por lo que la revisión de cambios y la no disponibilidad de secretos son controles necesarios.

El paso `npm audit --audit-level=high` falla actualmente porque npm informa dos paquetes con severidad alta. Este fallo es reproducible en la respuesta actual de `npm audit`; no se ha verificado una ejecución remota de GitHub Actions ni la política de protección de rama. El gate no debe ocultarse ni rebajarse en esta fase. **CI no puede declararse verde bajo la política actual.**

### Producción

Si se publica únicamente el directorio `dist` como sitio estático, las dependencias vulnerables no son ejecutadas por solicitudes de visitantes. La superficie explotable descrita por los avisos no está presente en ese artefacto. La exposición en un build futuro depende de que el hosting vuelva a instalar/ejecutar dependencias y de los inputs de ese build; Vercel no se ha configurado ni probado aquí. No se presume que un proveedor de hosting tenga secretos, logs o políticas concretas; se deben revisar antes de habilitar previews o builds de pull requests.

## Medidas proporcionadas

Controles existentes y evidencia:

- Mantener lockfile y `npm ci`; revisar dependencias y cambios al manifiesto en pull requests.
- Mantener `contents: read`, SHA completos y `persist-credentials: false` en Actions.
- No configurar `pull_request_target` para compilar contenido no confiable ni exponer secretos a previews externos.
- Mantener el proyecto sin parser de feeds, endpoint de imágenes, carga de archivos, backend ni transformaciones de selector controladas por visitante.
- Publicar solo artefactos estáticos `dist`; no ejecutar un runtime Node para servir contenido dinámico.
- Mantener el paso de audit visible. A la fecha de esta revisión falla por avisos altos; no se debe marcar como aprobado.
- Añadir `timeout-minutes` al job `quality` como endurecimiento futuro y fijar un tiempo razonable al build de alojamiento. Esto no corrige dependencias y no se cambió ahora.
- Revisar el resultado de `npm audit` y avisos upstream cada 14 días mientras los avisos sigan abiertos, y de inmediato al aparecer un advisory nuevo o una release compatible. Al llegar una versión de SVGO compatible, repetir instalación limpia, audit, build y validaciones funcionales antes de retirar este bloqueo.

No se activaron Dependabot ni GitHub Security Alerts. Se recomienda que la mantenedora evalúe activarlos desde la configuración del repositorio después de confirmar visibilidad y notificaciones. Dependabot puede alertar y proponer actualizaciones; no debe aceptarse una propuesta automática de downgrade mayor ni un override sin revisión de rangos y pruebas.

## Riesgo residual y condición de decisión

| Área                 | Severidad original                                | Exposición efectiva observada                                                                                       | Riesgo residual                                                                                                                                            |
| -------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Runtime web estático | Hasta alta en avisos de dependencias              | No hay runtime Node, bundle afectado, endpoint ni datos de visitante procesados por esas APIs en `dist`.            | Muy bajo para estos avisos, condicionado a servir solo el build estático inspeccionado y a que no se añada procesamiento server-side.                      |
| Desarrollo/build     | Hasta alta                                        | Paquetes están en la instalación; proyecto no configura el optimizador SVGO ni entrada de documentos no confiables. | Bajo pero no nulo: cambios futuros de configuración/dependencia podrían activar código; una entrada no confiable no está permitida hoy.                    |
| CI                   | Dos advisories altos y cuatro moderados concretos | Instala dependencias y construye PR; permisos mínimos, sin secretos declarados; audit de alto nivel falla.          | Riesgo bajo de explotación de las funciones concretas con inputs actuales, pero bloqueo operativo real del quality job y riesgo de supply chain inherente. |
| Hosting futuro       | No evaluado                                       | No hay despliegue.                                                                                                  | Desconocido hasta definir proveedor, permisos, secretos, previews y comandos de build.                                                                     |

Para reconsiderar el veredicto B se requiere una resolución soportada por rangos upstream (preferiblemente SVGO/Astro actualizados), `npm audit` sin esos avisos, instalación y pruebas completas; o, si la mantenedora plantea una excepción, una decisión explícita que acepte el riesgo de build y un mecanismo de release que no presente falsamente el audit rojo como aprobado. La segunda opción no está recomendada y no se implementa aquí.

## Estado de Git y cambios

HEAD, main, tag académico, dependencias, lockfile, código y configuración permanecen sin cambios. No se realizó staging, commit, push, merge ni despliegue. Este informe y la actualización de estado de `RELEASE_READINESS.md` son los únicos cambios de esta fase. Se preservaron todos los cambios pendientes anteriores.

## Actualización — Fase 6.3.3 (27 de diciembre de 2026)

La desarrolladora autorizó un override temporal bajo la rama Astro → SVGO para css-select 7.0.0 y css-what 8.1.0; domutils 4.1.2 queda como dependencia transitiva seleccionada por css-select. Se conservan Astro 7.4.14 y @astrojs/react 7.1.9. El árbol actual registra 0 avisos con ambos comandos `npm audit`, y el build estático y suites Chromium, WebKit y axe completan. Este resultado reduce el riesgo registrado por npm para esta resolución, pero no cambia el hecho de que SVGO declara rangos anteriores ni acredita soporte oficial.

Estado de comprobación: Firefox sigue pendiente por `Target crashed` al abrir páginas; Prettier sigue detectando solo `DEVELOPMENT_SETUP.md`, un archivo preexistente que no se reformateó. Por eso se conserva un riesgo residual de compatibilidad que requiere revisión, no una declaración de seguridad completa. El seguimiento y el procedimiento de retirada se detallan en `PHASE_6_3_3_REPORT.md`.
