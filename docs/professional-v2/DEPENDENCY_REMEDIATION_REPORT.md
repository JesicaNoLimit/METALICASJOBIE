# Fase 6.3.1 — Dependency Remediation

**Fecha de revisión:** 26 de diciembre de 2026<br>
**Rama evaluada:** `develop/v2-professional-edition`<br>
**HEAD evaluado:** `75b1e5e52af71b53da65a3b8dff82d0270fd963b`

## Decisión

La remediación **no está lista para aplicarse al repositorio principal**. Se validó en una copia temporal que Astro 7.5.3 con overrides específicos de SVGO instala, compila y pasa las pruebas disponibles, y que `npm audit` informa cero vulnerabilidades en esa resolución. Sin embargo, esos overrides fuerzan `css-select` y `css-what` fuera de los rangos que declara SVGO 4.1.0. El resultado técnico no basta para considerar esa combinación una actualización oficialmente compatible.

No se modificaron `package.json` ni `package-lock.json` del repositorio principal. No se recomienda aplicar ahora el override. La opción preferida es esperar una versión de SVGO que declare compatibilidad con los paquetes corregidos, o evaluar una actualización coordinada de la cadena Astro/SVGO cuando los rangos de dependencias lo permitan. Cualquier alternativa que requiera saltarse esos rangos necesita una decisión expresa y una revisión adicional.

## Estado inicial

El árbol principal conservó sus cambios pendientes anteriores. Las dependencias directas de la rama evaluada son Astro `7.4.14` y `@astrojs/react` `7.1.9`; no se modificaron en esta fase. Una instalación limpia en la copia temporal de la configuración base produjo cinco avisos: tres moderados y dos altos, todos en la ruta transitiva de optimización SVG de Astro. El informe de npm ofrecía Astro `5.15.9` como remediación automática; esa versión retrocede a una versión mayor anterior y se descartó.

La remediación se probó en una carpeta temporal aislada, con una copia separada del estado de trabajo y sus cambios pendientes legítimos. Los cambios experimentales, el lockfile y los resultados de esa copia no se aplicaron al repositorio principal.

## Paquetes y avisos

| Paquete      | Resolución base observada | Severidad de npm | Paquete corregido indicado por el aviso                      | Contexto                                                                           |
| ------------ | ------------------------: | ---------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `astro`      |            7.4.14 directo | Moderada         | npm propone 5.15.9                                           | La ruta del aviso atraviesa `svgo`; la propuesta automática es un downgrade mayor. |
| `svgo`       |          4.1.0 transitivo | Moderada         | No había versión publicada posterior que cambiara sus rangos | Declara `css-select ^6.0.0` y `css-what ^7.0.0`.                                   |
| `css-select` |          6.0.0 transitivo | Alta             | 7.0.0 disponible                                             | `css-select` 7 depende de `css-what ^8` y `domutils ^4`.                           |
| `css-what`   |          7.0.0 transitivo | Moderada         | 8.1.0 disponible                                             | Contiene las correcciones de los avisos listados abajo.                            |
| `domutils`   |          3.2.2 transitivo | Alta             | 4.1.0+; se probó 4.1.2                                       | Los avisos describen complejidad de CPU al procesar ciertos árboles de documentos. |

Avisos oficiales revisados:

- `css-what`: [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff).
- `domutils`: [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp), [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr).

La aplicabilidad depende de procesar entradas especialmente construidas mediante esos analizadores. La aplicación es estática, no implementa backend y no acepta HTML o selectores del usuario para el procesamiento de SVGO. Los avisos, por sí solos, **no prueban que la aplicación haya sido explotada**. Aun así, el riesgo durante instalación y build existe en el entorno de desarrollo y compilación; no debe describirse como una vulnerabilidad demostrada de una ruta pública de runtime. Los paquetes afectados pertenecen a la cadena de herramientas y no se identificaron como código descargado por el navegador en producción.

## Alternativas evaluadas

### A. Actualización dentro de rangos declarados

Se revisaron las versiones disponibles en el registro oficial. Astro estaba en 7.5.3, `@astrojs/react` en 7.1.11, SVGO seguía en 4.1.0, `css-select` en 7.0.0, `css-what` en 8.1.0 y `domutils` en 4.1.2. Actualizar Astro de forma compatible no basta por sí solo: SVGO 4.1.0 sigue declarando los rangos que seleccionan las dependencias afectadas. No se encontró una versión de SVGO con rangos actualizados que permitiera una resolución limpia y corregida sin forzarlos.

La propuesta automática de Astro 5.15.9 se rechazó porque rebaja Astro a una versión mayor anterior. No se ejecutó `npm audit fix --force`.

### B. Actualización coordinada de Astro e integraciones

En la copia temporal se probó Astro 7.5.3 con `@astrojs/react` 7.1.10. La combinación instaló y conservó compatibilidad de peer dependencies, pero el audit siguió informando cinco vulnerabilidades. `@astrojs/react` 7.1.11 añade, según el audit de ese candidato, un aviso moderado adicional; por ello no se utilizó esa versión para la alternativa recomendada. La actualización coordinada no resuelve los rangos internos de SVGO y no es una remediación suficiente por sí misma.

Fuentes de versiones consultadas: [Astro releases](https://github.com/withastro/astro/releases), [Astro en npm](https://www.npmjs.com/package/astro?activeTab=versions), [@astrojs/react en npm](https://www.npmjs.com/package/%40astrojs/react?activeTab=versions), [SVGO en npm](https://www.npmjs.com/package/svgo), [css-select en npm](https://www.npmjs.com/package/css-select?activeTab=versions), [css-what en npm](https://www.npmjs.com/package/css-what?activeTab=versions) y [domutils en npm](https://www.npmjs.com/package/domutils).

### C. Overrides temporales, último recurso

Solo en la copia temporal se probaron Astro 7.5.3, `@astrojs/react` 7.1.10 y overrides anidados bajo Astro para seleccionar `css-select` 7.0.0 y `css-what` 8.1.0. La resolución instaló `domutils` 4.1.2. `npm ci` terminó correctamente, `npm ls` mostró la cadena esperada y `npm audit` reportó cero vulnerabilidades.

El riesgo residual es de compatibilidad no declarada: SVGO 4.1.0 solicita `css-select ^6` y `css-what ^7`, mientras que el override instala las versiones 7 y 8. Las pruebas del producto no sustituyen las pruebas de compatibilidad del mantenedor de SVGO. El override eleva el coste de mantenimiento y puede romperse en futuras actualizaciones, aunque el build actual se haya completado. Por ese motivo no se recomienda aplicar esta alternativa sin aprobación y sin validar el contrato de SVGO de forma más profunda.

## Validación de la alternativa C en la copia temporal

| Comprobación                                                    | Resultado                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci`                                                        | Aprobado.                                                                                                                                                                                                                                                        |
| `npm audit`                                                     | 0 avisos en esta resolución forzada.                                                                                                                                                                                                                             |
| `npm ls astro @astrojs/react svgo css-select css-what domutils` | Árbol resuelto según lo esperado; los dos paquetes forzados aparecen marcados como `overridden`.                                                                                                                                                                 |
| Astro Check (`npm run typecheck`)                               | Aprobado: 115 archivos, sin errores, advertencias ni hints.                                                                                                                                                                                                      |
| ESLint                                                          | Aprobado.                                                                                                                                                                                                                                                        |
| Prettier (`format:check`)                                       | No aprobado: detectó 231 archivos del árbol copiado con formato distinto al esperado. No se aplicó formateo masivo ni se atribuye el resultado al cambio de dependencias.                                                                                        |
| Vitest                                                          | Aprobado: 43 pruebas.                                                                                                                                                                                                                                            |
| Build estático                                                  | Aprobado: 52 páginas.                                                                                                                                                                                                                                            |
| Playwright Chromium funcional                                   | 47/47 aprobadas.                                                                                                                                                                                                                                                 |
| Playwright Firefox                                              | No evaluable en este entorno: los 47 casos fallaron al crear páginas por `Target crashed`; una prueba mínima también reprodujo el crash del navegador. Se clasifica como fallo de runtime del navegador del entorno, no como fallo de aserción de la aplicación. |
| Playwright WebKit funcional                                     | Primera ejecución: 46/47; una aserción de foco falló. Reejecución aislada de esa prueba: 1/1 aprobada. No se declara un pase completo de la primera ejecución.                                                                                                   |
| Axe                                                             | 214/214 aprobadas.                                                                                                                                                                                                                                               |
| Inventario de imágenes                                          | 20 originales presentes en la copia; 136 variantes, 11.629.900 bytes agregados frente a 52.415.468 bytes de originales; reducción agregada del almacenamiento derivado: 71,79 %.                                                                                 |
| Revisión visual                                                 | Capturas de homepage y servicios inspeccionadas; no se observó regresión evidente en la alternativa temporal.                                                                                                                                                    |

Las mediciones de imagen describen el conjunto local de variantes, no la transferencia de una visita. Las pruebas se realizaron en la copia temporal con la combinación C y no validan compatibilidad oficial de SVGO con los overrides.

## Riesgos residuales y recomendación

1. **No aplicar automáticamente los overrides.** El audit cero es real para el árbol temporal, pero los rangos declarados por SVGO no admiten esos paquetes.
2. **No usar el downgrade propuesto por npm.** Astro 5.15.9 supone retroceder una versión mayor.
3. **Mantener sin cambios las dependencias principales por ahora.** No se modificaron los manifiestos ni el lockfile de la rama principal.
4. **Revisar de nuevo cuando SVGO publique una versión compatible** con `css-select` 7, `css-what` 8 y `domutils` 4; entonces volver a ejecutar instalación limpia, audit y la suite completa.
5. Si se requiere remediación antes de que exista esa publicación, decidir explícitamente si se acepta el override como riesgo temporal y exigir pruebas adicionales focalizadas sobre el uso de SVGO y la generación de SVG.

### Veredicto

**Bloqueado para aplicar una remediación al proyecto principal; candidato temporal técnicamente funcional, pero no oficialmente compatible.** La combinación probada demuestra que el build y las suites principales funcionan en la copia, no que la cadena forzada esté soportada por SVGO. Se requiere autorización expresa para asumir ese riesgo o esperar una cadena de dependencias con rangos compatibles.

## Estado del repositorio principal

- Rama y HEAD sin cambios respecto al inicio de la fase.
- `package.json` y `package-lock.json` permanecen intactos.
- Se preservaron los cambios pendientes de Fase 6.2 y 6.2.1.
- No se hizo staging, commit, push, merge ni despliegue.
- El único archivo nuevo autorizado en el repositorio principal es este informe.
- El preview temporal iniciado para validar la alternativa se detuvo al finalizar.

## Actualización — Fase 6.3.3 (27 de diciembre de 2026)

Por autorización expresa se aplicó al árbol principal el override mínimo, sin cambiar Astro `7.4.14`, `@astrojs/react` `7.1.9` ni SVGO `4.1.0`. La regla queda limitada a `astro > svgo`: `css-select@7.0.0` y `css-what@8.1.0`. `domutils@4.1.2` se resuelve por el rango publicado por `css-select@7`; no se fuerza mediante una regla adicional. El diff del lockfile se limita a esa cadena transitiva y sus dependencias necesarias.

Validación efectiva en el repositorio principal: `npm ci` aprobado; `npm audit` y `npm audit --audit-level=high` con 0 avisos; `npm ls` muestra ambas resoluciones marcadas `overridden`; Astro Check 115 archivos sin diagnósticos; ESLint aprobado; Vitest 43/43; build 52 páginas; Playwright Chromium 47/47 y WebKit 47/47; axe 214/214. Firefox no es un pase: los 47 casos terminan al crear página/contexto con `Target crashed`, igual que la limitación reproducida antes de este cambio. `npm run format:check` falla únicamente para el documento preexistente `DEVELOPMENT_SETUP.md`; no se modificó con Prettier.

La salida inspeccionada contiene 52 HTML de un total de 229 archivos y no se encontraron PNG, source maps, evidencia de evaluación, archivos de auditoría ni archivos de entorno. El build correcto acredita que los recursos SVG y de imagen existentes se procesan con esta resolución; no sustituye pruebas de todos los futuros insumos.

El override es temporal y fuerza versiones fuera de los rangos que SVGO declara. El resultado verde de npm audit describe esta resolución concreta; no equivale a garantía de seguridad ni a compatibilidad oficial. Revisar cada 30 días (próxima revisión: 27 de enero de 2027), y antes si SVGO/Astro publican una actualización compatible o aparece un aviso nuevo. Al estar disponible una cadena compatible, retirar el bloque `overrides`, regenerar el lockfile con las versiones oficiales y repetir `npm ci`, ambos comandos audit, `npm ls`, Astro Check, lint, formato, Vitest, build, E2E Chromium/Firefox/WebKit y axe. No mantener el override si se introduce una incompatibilidad.

**Estado:** remediación del audit validada localmente, con limitaciones de verificación en Firefox y Prettier. Véase `PHASE_6_3_3_REPORT.md`.
