# Asistente de presupuesto — diseño y contrato

## Integración y fallback sin JavaScript — Fase 4.7.1

El contenido introductorio estático del wizard permanece visible; sin JavaScript se oculta la isla y se muestra el aviso de limitación. Para móvil, la navegación principal se muestra como HTML normal y los selectores JavaScript de tema/idioma se sustituyen por enlaces equivalentes y una indicación de preferencia del sistema. Esto no añade persistencia ni cambia el adaptador simulado.

## 1. Límite del flujo

El usuario prepara una **solicitud**; el sistema no da una cotización, no estima precios ni confirma capacidad/fecha de un negocio. La versión inicial opera con adaptador simulado y no transmite datos. El resumen aclara las respuestas y permite editar antes de la simulación.

## 2. Pasos y datos

| Paso                                   | Campos propuestos                                                                                     | Validación                                                                                                                     |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1. Servicio                            | `serviceId`                                                                                           | Selección válida de catálogo; el CTA puede preseleccionar servicio, nunca precio.                                              |
| 2. Material y características          | `materialId`, `features[]`, opción “No lo sé”                                                         | Opciones permitidas para servicio; límites de selección; “otro” limitado y texto claro.                                        |
| 3. Dimensiones, ubicación, descripción | medidas con unidad, tipo/cantidad si aplica; localidad/CP aproximado; descripción                     | Números finitos y rangos de entrada definidos con negocio más tarde; longitud máxima; no exigir dirección exacta en modo demo. |
| 4. Contacto                            | nombre y un canal de respuesta mínimo acordado; email/teléfono opcionales o requeridos según decisión | HTML `autocomplete`, formato, límites y errores localizados; privacidad junto al control si existe envío real.                 |
| 5. Resumen                             | Todos los campos previos con Editar por sección                                                       | Render seguro de texto, normalización, confirmación sin cálculo.                                                               |

La política de campos de contacto está pendiente: solo recoger lo imprescindible. No añadir dirección completa, archivos adjuntos, DNI, cuentas ni campos sensibles sin necesidad aprobada.

## 3. Navegación y estados

Estados por paso: `idle → editing → invalid | valid → submitting → simulated-success | error`. `submitting` bloquea doble submit, mantiene foco y comunica carga. Fallo conserva respuestas en memoria y ofrece reintentar o volver a editar. Éxito demo informa explícitamente que nada se ha enviado.

- Anterior conserva todas las respuestas en memoria.
- Continuar valida solo el paso actual, anuncia errores y enfoca primer control inválido.
- Resumen permite volver directamente a cada paso.
- Cambio de idioma durante un wizard: propuesta inicial es conservar estructura y respuestas en memoria si la aplicación no se desmonta; si ruta full navigation causa reset, avisar antes. Esto queda como decisión de producto.
- Refresh/cierre de pestaña borra respuestas; no hay `localStorage`, `sessionStorage`, IndexedDB, cookies de solicitud ni query parameters.
- El control de theme sí puede persistir preferencia, sin mezclarla con estado del wizard.

## 4. Schemas Zod y contratos TypeScript

Los schemas por paso se componen en un `QuoteDraftSchema`; al confirmar se parsea el `QuoteSubmissionSchema` completo. Los valores restringidos se modelan como unions/enums derivadas de catálogos estables. El estado del wizard mantiene `step`, `draft`, estado submit, errores por campo y `requestId` temporal. Validación cliente mejora UX, no es frontera de seguridad.

Contrato conceptual:

```ts
type QuoteResult =
  | { status: 'simulated-success'; reference: string }
  | { status: 'simulated-error'; message: string };

interface QuoteTransport {
  submit(input: QuoteRequest, idempotencyKey: string): Promise<QuoteResult>;
}
```

Fase 3 implementa `QuoteRequest`, `QuoteResult` y `QuoteTransport` en `src/lib/quote/`. `DemoQuoteTransport` valida Zod y acepta un idempotency key temporal, puede devolver éxito/error sintético para tests y no hace `fetch`, no guarda payload ni imprime datos de contacto. Su referencia es constante de demo y no es número de caso. El futuro `HttpQuoteTransport` requeriría aprobación, ruta server-side, revalidación Zod, rate limit/anti-spam, protección de datos, idempotencia servidor y secretos solo del lado servidor. El wizard no está implementado.

## 5. Duplicados y seguridad

- Guard síncrono `inFlight` más botón disabled/estado busy evita doble activación en cliente.
- Generar key de idempotencia aleatoria en memoria por intento; futuro receptor debe deduplicar esa key. No confiar solo en deshabilitar botón.
- Recortar/normalizar texto al enviar; límites de bytes/caracteres; texto del resumen renderizado como texto, nunca HTML interpretado.
- No `console.log` del payload. Tests usan identidades sintéticas y no red.
- No reutilizar Formspree de la V1 ni llamar a servicios empresariales en demo.

## 6. Accesibilidad

- Stepper semántico con step actual y progreso textual “Paso 2 de 5”.
- Cada campo con label persistente, hint/error vinculados por `aria-describedby`, `aria-invalid` en error.
- Errores anunciados en región live; no solo color ni toast que desaparece.
- Foco al H2 de paso tras continuar/retroceder; al fallar, foco al primer campo inválido y resumen de errores.
- Todos los pasos, edición del resumen, selectores/materiales y diálogo de éxito operables con teclado.
- No usar autofocus que abra teclado móvil al cargar.
- Reducir animación con `prefers-reduced-motion`; no desplazar abruptamente viewport.

## 7. Transporte y resultado

MVP: simulador local claramente rotulado, configurable para devolver éxito/error en pruebas deterministas. No hay conexión, postMessage, email, webhook, registro, CRM o analytics. La UI separa `QuoteForm`, schemas/normalización y `QuoteTransport`; eso permite incorporar proveedor en futuro sin que el componente conozca HTTP.

## 8. Criterios funcionales

1. No se avanza un paso inválido; se anuncia por teclado y se asocia error al control.
2. Respuestas persisten al avanzar/volver y siguen editables en resumen.
3. El doble click/Enter mientras hay submit produce como máximo una promesa `submit` activa.
4. Demo devuelve “no enviado” y no produce solicitudes de red ni almacenamiento con PII.
5. Error simulado conserva respuestas y permite reintento sin borrar campos.
6. Todos los mensajes existen en los tres idiomas antes de publicar locale.
7. El resumen no calcula importe, plazos ni certeza de proyecto.

## Implementación — Fase 4.5

El flujo está implementado como isla React en `QuoteWizard.tsx`, hidratada con `client:load` únicamente en las tres rutas de presupuesto. Astro mantiene contenido introductorio estático y una explicación alternativa visible sin JavaScript. El estado se centraliza en `src/lib/quote/state.ts` mediante reducer; el schema Zod de `src/lib/quote/schema.ts` es la fuente única para validar cada paso y el payload final.

El estado de negocio incluye `serviceId`, `projectId?`, material, acabado, campos condicionales, descripción, contacto mínimo, aceptación explícita del modo demo, paso activo, errores y estado de transporte. La secuencia válida es `service → materials → details → contact → review → submitting → success|error`. Back/edit conserva respuestas en memoria; cambiar servicio invalida campos específicos y referencia de proyecto. Reset y éxito limpian todo el borrador. Una guarda síncrona impide envíos duplicados.

Los servicios se pasan desde Astro Content Collections. Los parámetros `serviceId` y `projectId` se contrastan con elementos publicados y con su relación real; los identificadores antiguos son aceptados solo mediante alias de compatibilidad. Entradas inválidas o relaciones inconsistentes se ignoran con fallback a un flujo normal. No se incluyen datos personales en URL.

`DemoQuoteTransport` solo devuelve el resultado del simulador: no hace solicitudes HTTP, no guarda el payload ni registra datos personales. `?demoOutcome=error` activa un fallo recuperable determinista para comprobación manual; la suite inyecta el resultado en sus casos. El éxito comunica literalmente que no se enviaron datos a ninguna empresa. No se genera precio ni correo.

El contenido del borrador solo vive en memoria de la isla. No se usa localStorage, sessionStorage, cookies ni persistencia análoga para datos del formulario. Como el cambio de idioma navega a una página estática y desmonta React, al detectar un borrador activo se solicita confirmación antes de abandonarlo. Cancelar mantiene ruta y estado; confirmar acepta abandonar el borrador. Los navegadores pueden restaurar documentos anteriores desde su caché de navegación; la aplicación no controla esa retención temporal del navegador. La preferencia de tema permanece bajo el mecanismo preexistente y separada del formulario.

Resultados al cierre de Fase 4.5: 37 pruebas unitarias aprobadas; 12 E2E del wizard y 34 E2E de regresión sin capturas históricas sobrescritas, más la prueba de capturas, todas aprobadas. Revisar `PHASE_4_5_REPORT.md` para límites y resultados exactos.

La página de Contacto enlaza a este configurador como única interacción de solicitud. La página Legal describe el flujo como un borrador informativo basado en el código local: valores de contacto solo en memoria, resultado simulado, sin solicitudes externas, y limpieza al completar/reiniciar o desmontar la isla. No convierte el adaptador en un canal real ni cambia el contrato.
