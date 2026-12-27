# Manifiesto de publicación — actualización Fase 6.5

Este manifiesto separa el contenido que viaja al repositorio Git de los archivos que el build estático entrega al navegador. La autora autorizó sus recursos propios y la captura académica íntegra. La consolidación se ejecuta mediante staging por rutas explícitas; no se usa `git add -A` y no se hará push, merge ni despliegue en esta fase.

## Contenido consolidado por staging explícito

Los dos primeros grupos ya están en commits locales. El tercer grupo, de cierre documental e higiene, es el único pendiente de staging y commit.

### A. README y documentación profesional

- `README.md`
- `docs/academic-v1/BASELINE.md`
- `docs/academic-v1/evaluation/README.md`
- `docs/academic-v1/evaluation/grade-10-feedback.png`
- `docs/professional-v2/README.md`
- `docs/professional-v2/DECISIONS.md`
- `docs/professional-v2/DEPENDENCY_AUDIT.md`
- `docs/professional-v2/DEPENDENCY_REMEDIATION_REPORT.md`
- `docs/professional-v2/DEVELOPMENT_SETUP.md`
- `docs/professional-v2/LICENSING_AND_ATTRIBUTION.md`
- `docs/professional-v2/PUBLICATION_CHECKLIST.md`
- `docs/professional-v2/RELEASE_READINESS.md`
- `docs/professional-v2/REPOSITORY_HYGIENE_REPORT.md`
- `docs/professional-v2/ROADMAP.md`
- `docs/professional-v2/SECURITY_RISK_ASSESSMENT.md`
- `docs/professional-v2/PHASE_6_2_1_REPORT.md`
- `docs/professional-v2/PHASE_6_3_3_REPORT.md`
- `docs/professional-v2/PHASE_6_4_REPORT.md`
- `docs/professional-v2/PUBLICATION_MANIFEST.md`
- `docs/professional-v2/PHASE_6_5_REPORT.md`

Los informes históricos adicionales ya incluidos en los commits pendientes se preservan como registros de sus fases; no se propone borrarlos.

### B. Recursos visuales de presentación

- `docs/showcase/readme-hero-light.svg`
- `docs/showcase/readme-hero-dark.svg`
- `docs/showcase/performance-dashboard.svg`

Total actual: 10.831 bytes. Son recursos locales del README, fuera de `public/` y no se copian al build web.

### C. Remediación de dependencias

- `package.json`
- `package-lock.json`

Contienen solo el override temporal acotado y su resolución transitiva. Requieren aceptación explícita del riesgo upstream documentado.

### D. Higiene y privacidad

- `.gitignore`

`docs/academic-v1/BASELINE.md` aparece en el grupo A porque su cambio corrige una ruta local. No se autoriza incluir los archivos privados de evaluación.

### E. Informes y evidencias publicables

La evidencia auténtica autorizada se incluye únicamente en `docs/academic-v1/evaluation/grade-10-feedback.png` para README/GitHub, no para el sitio. Se conservan las capturas seleccionadas de fases previas y los informes comparativos versionados. No se incorpora el directorio ignorado `docs/professional-v2/reports/performance/` (321 archivos, 255.506.749 bytes), logs ni cachés. La autora autoriza publicar los recursos propios y masters ya presentes en los commits; deben conservarse procedencia, atribuciones y licencias de terceros.

## Historial que viajaría con un push

El push futuro incluiría los cinco commits anteriores no reescritos, los dos commits ya creados en esta fase y el commit final de cierre:

| Commit    | Mensaje                                                                   |
| --------- | ------------------------------------------------------------------------- |
| `a7da007` | `feat(v2): consolidate professional edition through phase 4.7.1`          |
| `f86de5b` | `feat(v2): integrate optimized visual assets and finalize product design` |
| `8c07e8b` | `perf(a11y): optimize performance and strengthen accessibility`           |
| `d7560b7` | `feat(v2): finalize corporate copy and validate production readiness`     |
| `75b1e5e` | `chore(release): finalize v2 and prepare publication`                     |
| `028bb7f` | `fix(deps): remediate vulnerable transitive dependencies`                 |
| `868e886` | `docs(showcase): present academic and professional editions`              |
| Pendiente | `chore(release): consolidate v2 publication readiness`                    |

Los cinco commits anteriores incluyen 20 masters PNG bajo `image-sources/originals/` (52.415.468 bytes) y 13 imágenes en `imagenes/` (27.202.286 bytes), además de capturas y código. Sus objetos nuevos suman 162.210.401 bytes sin comprimir. La autora confirma autoría de los recursos propios y autoriza su publicación. Los créditos colaborativos de V1 y las licencias/notices de terceros se preservan; ignorar rutas ahora no elimina objetos del historial.

## Inventario de Fase 6.4

Las cantidades de la tabla siguiente son el snapshot registrado en la auditoría de Fase 6.4, antes de incorporar la evidencia académica y los dos commits nuevos. No son un recuento posterior de la rama actual.

| Inventario                            |              Cantidad |        Tamaño | Publicación prevista                                                                |
| ------------------------------------- | --------------------: | ------------: | ----------------------------------------------------------------------------------- |
| Rutas versionadas en el snapshot 6.4  |                   635 | 218.791.018 B | Referencia histórica de GitHub                                                      |
| `.git` local                          |        1.020 archivos | 201.607.462 B | No es un artefacto web; push solo transmite objetos necesarios que falten en remoto |
| `dist` actual                         | 229 archivos, 52 HTML |  13.358.003 B | Web, exclusivamente como resultado de `npm run build`                               |
| Capturas V2                           |                   138 |  85.464.695 B | GitHub en evidencia seleccionada; no web                                            |
| Informes del directorio `reports/`    |                   352 | 268.794.023 B | Solo 31 / 13.287.274 B ya están versionados; bruto pesado excluido                  |
| Informes de rendimiento ignorados     |                   321 | 255.506.749 B | No GitHub ni web por staging normal                                                 |
| Masters de `image-sources/originals/` |                    20 |  52.415.468 B | GitHub si se publican los cinco commits; no forman parte de `dist`                  |
| `imagenes/` heredado                  |                    13 |  27.202.286 B | GitHub en el historial; no forma parte del `dist` Astro inspeccionado               |

Los tamaños son bytes locales de archivos y no equivalen al tamaño comprimido de una transferencia Git, CDN o visita web.

## Matriz de exposición

| Contenido                                                                       | GitHub                                 | Web desplegada desde build                       | Estado / aprobación                                                            |
| ------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------ |
| Código fuente, pruebas, workflows y documentación                               | Sí, al publicar la rama y su historial | No, salvo páginas y recursos generados           | El build estático solo sirve su artefacto                                      |
| Imágenes optimizadas locales bajo recursos públicos                             | Sí                                     | Sí, si son referenciadas/copied por Astro        | La autora autoriza sus recursos; conservar procedencia y notices               |
| Masters PNG `image-sources/originals/`                                          | Sí, dentro de commits ya creados       | No, no están en `dist`                           | Autorizados por la autora; mantener registro de origen y naturaleza conceptual |
| Imágenes académicas bajo `imagenes/`                                            | Sí, dentro de commits/historial        | No en el `dist` Astro inspeccionado              | La autora autoriza recursos propios; preservar atribuciones colaborativas      |
| Informes Lighthouse seleccionados versionados                                   | Sí                                     | No                                               | Revisar tamaño y no confundir informes con datos de campo                      |
| Informes Lighthouse brutos ignorados                                            | No por staging normal                  | No                                               | Conservar localmente; no eliminar                                              |
| Captura académica auténtica `docs/academic-v1/evaluation/grade-10-feedback.png` | Sí, con 10/10 y comentarios originales | No; build la excluye de `dist`                   | Autorizada por la autora; SHA-256 verificado                                   |
| Respaldo privado original                                                       | No                                     | No                                               | Copia permanente fuera del checkout y deploy, SHA-256 verificado               |
| Duplicados `public/images/image.png` y `grade-10-feedback-original.png`         | No                                     | No                                               | Retirados del checkout tras verificar respaldo permanente                      |
| `.env` real, logs, cachés, builds, dependencias                                 | No por reglas actuales                 | `dist` inspeccionado no contiene estos elementos | Mantener exclusiones; `.gitignore` no limpia historial                         |

## Evidencia académica: estado y siguiente paso seguro

El respaldo privado y la captura pública original verifican SHA-256 `36C51DF059E0415838329FB66CC3667E9A92F332EB130A36481F3FB5B5286AFF`. La copia pública conserva el contenido íntegro y está en el README. La candidata redactada anterior permanece en Temp como derivado no publicado; no es la evidencia que se incorpora.

El respaldo permanente se conserva en una ubicación privada fuera del repositorio y del árbol desplegable. Después de verificar su checksum se retiraron los dos duplicados del checkout; la copia pública documental permanece bajo `docs/academic-v1/evaluation/`. Se verificará en el build que no aparezca en `dist`.

La autora confirmó que desea mantener el nombre de pila de Artem y compartir los comentarios; la evidencia publicada es la captura original, sin censura ni alteración de la calificación.

## Consolidación de Fase 6.5

Los commits locales creados y autorizados se separaron de esta forma:

1. `028bb7f` — `fix(deps): remediate vulnerable transitive dependencies`; override temporal, lockfile e informes asociados.
2. `868e886` — `docs(showcase): present academic and professional editions`; README, SVG de presentación, índice de evaluación y evidencia auténtica.
3. Pendiente — `chore(release): consolidate v2 publication readiness`; higiene, correcciones documentales y reportes finales autorizados.

El staging explícito del tercer commit queda limitado a:

- `.gitignore`
- `docs/academic-v1/BASELINE.md`
- `docs/professional-v2/DEVELOPMENT_SETUP.md`
- `docs/professional-v2/LICENSING_AND_ATTRIBUTION.md`
- `docs/professional-v2/PUBLICATION_CHECKLIST.md`
- `docs/professional-v2/README.md`
- `docs/professional-v2/RELEASE_READINESS.md`
- `docs/professional-v2/REPOSITORY_HYGIENE_REPORT.md`
- `docs/professional-v2/ROADMAP.md`
- `docs/professional-v2/PHASE_6_2_1_REPORT.md`
- `docs/professional-v2/PHASE_6_4_REPORT.md`
- `docs/professional-v2/PHASE_6_5_REPORT.md`
- `docs/professional-v2/PUBLICATION_MANIFEST.md`

Los cinco commits anteriores no se reescribieron. El tercer commit incorpora los informes de cierre y el manifiesto actualizado.

## Pendientes antes de publicación

- Validación de Firefox en CI; no está aprobado localmente en este estado.
- Preservar procedencia, créditos y notices de los recursos propios y de terceros.
- Ejecutar la validación final de CI, con atención a Firefox, antes de push/merge.
- Ejecutar CI remotamente; revisar configuración y alojamiento real; elegir dominio y proveedor.
- Mantener el override documentado y su revisión de 30 días; no presentarlo como compatibilidad upstream oficial.
- Completar revisiones legal y lingüística profesional y resolver las condiciones de `RELEASE_READINESS.md`.

## Exclusiones y límites

El staging final excluye los respaldos privados, duplicados privados de evaluación, `debug.log`, el archivo anómalo de raíz, dependencias, builds, cachés e informes Lighthouse brutos ignorados. La copia autorizada `docs/academic-v1/evaluation/grade-10-feedback.png` se versiona para GitHub/README; no se copia al artefacto web. `PUBLICATION_CHECKLIST.md` y `RELEASE_READINESS.md` mantienen las condiciones pendientes, incluida la validación Firefox en CI. Al cierre se crearán tres commits locales; no habrá push, merge o despliegue.
