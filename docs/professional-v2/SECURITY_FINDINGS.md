# Hallazgos de seguridad — Fase 5.3

Fecha: 7 de diciembre de 2026. Alcance: aplicación Astro estática y configurador de solicitudes simulado. No se probaron servicios externos.

| ID     | Tipo / severidad                                    | Evidencia y condición                                                                                                                                                 | Acción / estado                                                                                                                                      | Riesgo residual                                                         |
| ------ | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| SEC-01 | Riesgo de configuración, medio antes de publicación | No hay cabeceras HTTP de producción verificables en `astro preview`; el alojamiento todavía no está configurado.                                                      | Se documenta una propuesta por fases en `PRODUCTION_SECURITY_HEADERS.md`; sin cabeceras ficticias en la app estática. Pendiente de alojamiento real. | CSP, HTTPS, caché y cabeceras deben probarse en el dominio final.       |
| SEC-02 | Hallazgo de entorno, bajo                           | La matriz de Playwright de accesibilidad apuntaba a `4401`, pero el preview disponible y el job de CI usan `4397`; las primeras 214 ejecuciones no llegaban a la app. | Se unificó el puerto a `4397` en config y workflow; las 214 pruebas posteriores pasaron.                                                             | CI remota no ejecutada.                                                 |
| SEC-03 | Hallazgo de prueba, bajo                            | WebKit no descarga inmediatamente imágenes `loading="lazy"` fuera del viewport; dos comprobaciones las marcaban rotas antes de solicitarse.                           | Las pruebas ponen las imágenes en eager solo en el contexto de test y esperan carga real; WebKit y Firefox pasan. No se cambia el producto.          | La carga visual real sigue sujeta al viewport y a la red del navegador. |
| SEC-04 | Configuración de acciones, riesgo reducido          | El workflow usaba tags flotantes y conservaba credenciales de checkout por defecto.                                                                                   | Acciones fijadas a SHA completa; `contents: read` y `persist-credentials: false`.                                                                    | Revisar periódicamente SHA y versiones de acciones.                     |

## Vulnerabilidades confirmadas

No se confirmó ninguna vulnerabilidad explotable en el frontend durante esta fase. `npm audit` informó cero vulnerabilidades al momento de la consulta. Esta conclusión no equivale a una garantía de seguridad ni a una auditoría de infraestructura.

## Controles observados

- No se encontraron `innerHTML`, `insertAdjacentHTML`, `dangerouslySetInnerHTML` ni `eval` en el código de aplicación inspeccionado.
- El texto introducido en la descripción del presupuesto, incluso con marcado HTML/JS aparente, se presenta como texto; una prueba E2E comprueba ausencia de ejecución.
- La validación Zod permanece en el cliente y el adaptador simulado no realiza `fetch` ni envía información.
- El almacenamiento funcional persistente observado es la preferencia visual `jobie-theme-preference` en `localStorage`; el borrador de presupuesto permanece en memoria y se limpia al completar o reiniciar.
- Las pruebas observan cero solicitudes externas en recorridos cubiertos. No hay analítica, píxeles, fuentes remotas ni service worker en el código revisado.
- El build no publica PNG originales, source maps, informes de auditoría ni archivos `.env`; el total estático agregado medido es 13.356.263 bytes en 229 archivos. Es el conjunto de archivos del sitio, no el peso de una visita.

## Límites

El proyecto no tiene backend, pero eso no elimina riesgos del navegador, dependencias, contenido, cadena CI, alojamiento o configuración de dominio. No se evaluaron ataques a un servidor, ya que no existe uno en el alcance, ni se afirma cumplimiento total de OWASP.
