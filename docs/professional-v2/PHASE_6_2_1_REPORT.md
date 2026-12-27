# Fase 6.2.1 — README profesional

**Fecha:** 26 de diciembre de 2026<br>
**Rama:** `develop/v2-professional-edition`<br>
**HEAD:** `75b1e5e52af71b53da65a3b8dff82d0270fd963b`

## Resultado

Se reorganizó el README de entrada como presentación del producto, caso de estudio y guía de desarrollo. La historia distingue el origen académico colaborativo de la evolución individual de V2, y conserva la nota 10/10 como dato documentado sin incluir la imagen privada de evaluación ni nombres de terceros.

## Cambios

- Cabecera editorial SVG adaptada al tema claro u oscuro de GitHub mediante `<picture>`.
- Historia del producto, V1 y V2, con capturas reales de escritorio y móvil. Se añadieron comparaciones visuales de Inicio y Servicios usando los PNG originales preservados, sin deformarlos ni reconstruirlos.
- Dashboard SVG con las cifras de Lighthouse de Fase 5.4 y tabla textual equivalente. Se incluyen los resultados menos favorables de V2: FCP y número de solicitudes; también se explica la diferencia SEO por `noindex, nofollow`.
- Diagramas Mermaid para el proceso Spec-Driven y la arquitectura existente.
- Secciones de stack, calidad, instalación, documentación, créditos, transparencia y estado de publicación.
- Recursos exclusivos del README en `docs/showcase/`, fuera de `public/`.

## Recursos y fuentes

| Archivo nuevo                             |  Tamaño | Uso                                    |
| ----------------------------------------- | ------: | -------------------------------------- |
| `docs/showcase/readme-hero-light.svg`     | 3.224 B | Cabecera para tema claro               |
| `docs/showcase/readme-hero-dark.svg`      | 3.224 B | Cabecera para tema oscuro              |
| `docs/showcase/performance-dashboard.svg` | 4.383 B | Resumen visual estático de laboratorio |

**Total de recursos gráficos nuevos:** 10.831 B. No se copiaron capturas al showcase: el README enlaza las evidencias existentes en `docs/academic-v1/screenshots/` y `docs/professional-v2/screenshots/`.

Las métricas provienen de `docs/professional-v2/PHASE_5_4_REPORT.md` y `V1_V2_COMPARISON.md`. Las tecnologías y comandos se contrastaron con `package.json`, el lockfile y la documentación de setup. El estado pendiente de dependencias se presenta como cinco paquetes afectados (dos avisos altos y tres moderados), no como cero; la revisión vigente y su contexto están en `DEPENDENCY_AUDIT.md`.

## Dinamismo y demo

El README usa selección de cabecera por preferencia de color de GitHub, dos diagramas Mermaid, `<details>` para vistas adicionales y navegación por anclas. No se muestra un badge de workflow ni de release: no existe una ejecución remota verificada para este checkpoint ni una release V2 publicada. Se enlaza el workflow real y se declara esa limitación.

Se capturaron 12 estados reales con Playwright en un workspace temporal. El codificador local de Windows produjo un archivo GIF de un solo cuadro (3.331.952 B), por lo que no se incorporó como animación. Se dejaron capturas estáticas reales de Inicio, portfolio y configurador; no se añadieron herramientas ni dependencias al proyecto.

## Validación

- 62 referencias locales del README comprobadas; ninguna ruta de archivo rota.
- Dos bloques Mermaid verificados estructuralmente (declaración de gráfico y conexiones). Su renderizado final en GitHub no pudo comprobarse sin publicar la rama.
- Prettier 3.10.2 pasó para Markdown y SVG con configuración aislada y parsers explícitos. El chequeo con la configuración del proyecto no pudo cargar `prettier-plugin-astro` desde el `node_modules` disponible; no se modificaron ni instalaron dependencias.
- `git diff --check` ejecutado sin errores de espacios. Git mostró avisos habituales de conversión LF/CRLF en archivos pendientes.
- No se ejecutó el conjunto de pruebas de la aplicación: los cambios de esta fase son README y SVG de documentación, sin alteraciones de código, configuración o dependencias.
- Se revisaron visualmente capturas seleccionadas. No se encontró ni se abrió la evaluación privada.

## Git y límites

El HEAD sigue en `75b1e5e52af71b53da65a3b8dff82d0270fd963b`; rama `develop/v2-professional-edition`, cinco commits por delante de la referencia remota conocida. No se hizo staging, commit, push, merge ni despliegue. Se preservaron las modificaciones pendientes de Fase 6.2. Los tres SVG son archivos nuevos; no se cambió código de la web ni workflows.

El renderizado del README por GitHub, el estado remoto de CI, una release, el despliegue y la futura evidencia académica aprobada quedan pendientes. Este README no incorpora esa evidencia privada ni afirma que se haya publicado V2.
