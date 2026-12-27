# Fase 6.5 — Consolidación final de publicación

**Rama:** `develop/v2-professional-edition`<br>
**HEAD de entrada:** `75b1e5e52af71b53da65a3b8dff82d0270fd963b`

## Evidencia académica

La autora confirmó la publicación íntegra de la evaluación auténtica de V1 y autorizó mantener el nombre de pila de Artem y los comentarios originales. La inspección visual solo encontró los nombres de pila Jesica y Artem, el texto de evaluación y la nota 10; no aparecen direcciones, identificadores, contactos u otros datos personales. La imagen no tiene chunks PNG de texto, EXIF o ICC.

Se creó un respaldo privado duradero fuera del checkout y del árbol desplegable. SHA-256 verificado:

`36C51DF059E0415838329FB66CC3667E9A92F332EB130A36481F3FB5B5286AFF`

Con el checksum del respaldo verificado, se copió la imagen original sin alteraciones a `docs/academic-v1/evaluation/grade-10-feedback.png` y se verificó otra vez el mismo SHA-256. Después se retiraron del checkout `public/images/image.png` y `docs/academic-v1/evaluation/grade-10-feedback-original.png`. El original privado permanece respaldado; la copia documental autorizada se incluye en el README y no en el sitio web.

## README y documentación

- README conserva la cabecera temática, narrativa V1/V2, capturas, comparativas, dashboard, metodología Spec-Driven, diagramas, arquitectura, stack y documentación.
- Se incorporó el encabezado **Evaluación académica — 10/10** y la imagen auténtica con texto alternativo descriptivo.
- Se quitaron las referencias a aprobación pendiente de la evidencia y se mantiene la limitación actual: Firefox no aprobado localmente, a la espera de CI.
- Se actualizaron `PUBLICATION_MANIFEST.md`, `PUBLICATION_CHECKLIST.md`, `RELEASE_READINESS.md` y `LICENSING_AND_ATTRIBUTION.md`; se preservan los informes históricos como registros de sus fases.
- El override temporal de la cadena Astro/SVGO se mantiene. El riesgo de rangos no oficiales y revisión cada 30 días sigue documentado.

## Validaciones realizadas

| Comprobación                          | Resultado                                                                                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Prettier global                       | Aprobado: todos los archivos coinciden con el formato configurado                                                                       |
| `git diff --check`                    | Aprobado; solo warnings de normalización LF/CRLF                                                                                        |
| `npm audit --audit-level=high`        | Aprobado: 0 vulnerabilidades informadas para el árbol actual                                                                            |
| `npm run build`                       | Aprobado: 52 páginas estáticas                                                                                                          |
| Enlaces e imágenes locales del README | 61 referencias comprobadas; 0 rotas                                                                                                     |
| Contenido de `dist`                   | 229 archivos / 13.358.003 bytes; 52 HTML. Sin PNG, source maps, evidencia, docs, informes, logs, `.env`, masters ni carpetas de fuentes |
| Evaluación en build                   | `dist/images/image.png` y la ruta documental bajo `dist` no existen                                                                     |

No se repitieron auditorías históricas de rendimiento o accesibilidad. La validación Firefox queda reservada para la ejecución de CI y no se declara aprobada. El resultado actual de npm audit no garantiza seguridad absoluta ni elimina la necesidad de retirar el override cuando haya compatibilidad upstream.

## Commits y límites

Se crearon los dos primeros commits locales autorizados, con rutas explícitas:

| Hash      | Mensaje                                                      | Contenido principal                                                   |
| --------- | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| `028bb7f` | `fix(deps): remediate vulnerable transitive dependencies`    | Override temporal, lockfile e informes de remediación                 |
| `868e886` | `docs(showcase): present academic and professional editions` | README, recursos gráficos del README y evidencia académica autorizada |

El tercer commit autorizado, `chore(release): consolidate v2 publication readiness`, queda reservado para las modificaciones documentales y de higiene de cierre enumeradas en `PUBLICATION_MANIFEST.md`. Se utilizaron rutas explícitas; no se incluyen los informes Lighthouse brutos, logs, cachés, builds, `node_modules`, archivo anómalo ni la copia privada del respaldo. Los cinco commits locales anteriores se conservaron y no se reescribieron.

No se modificaron `main` ni `v1.0.0-academic`. No se hizo push, merge, PR, release o despliegue. Firefox en CI, revisión remota del workflow y las condiciones operativas de publicación siguen pendientes.
