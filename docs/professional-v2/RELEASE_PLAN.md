# Plan de release

## Estado actual

La V2 se desarrolla en `develop/v2-professional-edition`. El tag académico `v1.0.0-academic` y `main` se preservan. Fase 6.1 consolida el estado del producto y la preparación documental; no publica, integra ramas ni crea una release.

## Secuencia propuesta

1. Resolver los bloqueos de `PUBLICATION_CHECKLIST.md` y aprobar explícitamente dominio, alojamiento, derechos, textos y estado de indexación.
2. Ejecutar el workflow de GitHub Actions sobre el commit candidato y corregir cualquier fallo verificable.
3. En el entorno de alojamiento elegido, comprobar HTTPS, cabeceras, CSP, caché/compresión, canonical, hreflang, sitemap, robots, rutas 404 y que el original de evaluación no se sirve.
4. Repetir pruebas de privacidad y navegador en el host; conservar informes y configuración.
5. Obtener autorización explícita para merge a `main`, despliegue y eventual tag `v2.0.0`. Estas acciones son independientes y no están autorizadas por este plan.

## Artefacto

- Runtime: Node `24.12.0`; npm requerido `>=11.6.2 <12`.
- Instalación: `npm ci`.
- Build de producción: `npm run build`.
- Salida estática: `dist/`.
- Preview local: `npm run preview`.
- Plataforma candidata: Vercel, sin configuración ni despliegue verificado.

Publicar únicamente el contenido de `dist` producido por `npm run build`; no subir `public/` por separado. El script posterior al build excluye la imagen privada de calificación. Mantener la imagen original fuera del repositorio de publicación.

## Reversión

La reversión en alojamiento deberá consistir en volver al artefacto estático anterior mediante el mecanismo del proveedor, una vez elegido y comprobado. No se prescribe una operación concreta sin conocer proveedor y dominio. No reescribir Git ni modificar el tag académico.
