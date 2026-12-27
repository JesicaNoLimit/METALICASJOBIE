# Auditoría de seguridad y privacidad — Fase 5.3

## Alcance y metodología

Revisión estática de `src`, recursos públicos, configuración, dependencias y contenido del build; `npm audit`; pruebas locales de entradas y almacenamiento; recorridos E2E que observan solicitudes externas; revisión de la configuración GitHub Actions. No se enviaron datos ni se probaron hosts externos.

## Resultado

No se confirmó una vulnerabilidad explotable. Los hallazgos de configuración y pruebas se registran en [SECURITY_FINDINGS.md](SECURITY_FINDINGS.md). `npm audit` devolvió 0 avisos en las severidades reportadas. La auditoría no cubre vulnerabilidades futuras, el sistema operativo, el registro npm, el proveedor de hosting ni una revisión de penetración.

## Entradas del configurador

Una prueba E2E introduce caracteres Unicode, ampersand, etiquetas `img`/`script` y manejadores de evento como texto de descripción. El resumen conserva el contenido literal, no crea nodos de esos tipos y no ejecuta el marcador de prueba. Correo y descripción ficticios no aparecen en `localStorage` ni `sessionStorage`; no se observan peticiones a otro origen. La validación Zod y límites definidos por producto se mantienen. No existe recepción del lado servidor.

## Superficie web

- Astro genera HTML estático; React se reserva para el configurador.
- No se localizaron APIs de inserción HTML insegura, `eval`, `fetch`, XHR o `sendBeacon` en el código funcional inspeccionado.
- No se localizó un formulario conectado a Formspree ni integración con mapas, WhatsApp, analytics o telemetría.
- Los únicos `http(s)://` relevantes hallados en código son namespaces/estándares SVG/XML, enlaces de documentación o fixtures; no son conexiones automáticas de runtime.
- El almacenamiento `localStorage` está limitado a la preferencia de tema. El idioma se expresa mediante navegación/ruta. No se observaron cookies, `sessionStorage`, IndexedDB, Cache Storage ni Service Worker en el código de la app.
- Las pruebas funcionales en Chromium, Firefox y WebKit verifican recorridos seleccionados sin solicitudes externas.

## Build y exposición

Build inspeccionado: 52 HTML; 22 SVG; 68 AVIF; 68 WebP; 10 WOFF2; un CSS, tres JS, tres TXT y un XML. Total: 229 archivos y 13.356.263 bytes agregados. No se encontraron PNG, `.map`, `.env`, `debug.log`, informes, documentación interna ni rutas locales de perfil en `dist`. El fichero `client.*.js` mayor mide 212.317 bytes; se distribuyen tres archivos JavaScript. No se interpreta el total agregado como transferencia de una sola ruta.

## Cabeceras

`astro preview` es un servidor local de comprobación y no valida configuración de Vercel. No hay cabeceras de producción verificadas. La propuesta, sus restricciones CSP y sus requisitos previos están en [PRODUCTION_SECURITY_HEADERS.md](PRODUCTION_SECURITY_HEADERS.md).

## Privacidad y publicación

El comportamiento local observado concuerda con `PRIVACY_TECHNICAL_AUDIT.md`; las condiciones del proveedor futuro, logs, retención, ubicación y subprocesadores continúan pendientes. Antes de publicar se requiere revisar dominio, alojamiento, responsable cuando corresponda, texto legal, derechos y cambios en el flujo de datos. No se certifica cumplimiento normativo.

String-match notes: the generated legal pages intentionally mention Formspree and WhatsApp in negative disclosure text. These are plain text notices, not links, endpoints, integrations or requests. The external-request checks recorded no calls to those services.
