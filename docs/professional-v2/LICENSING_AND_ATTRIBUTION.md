# Licencias y atribución

## Estado

No se asigna una licencia al proyecto completo. La presencia de avisos de licencia de dependencias, tipografías o herramientas no concede derechos sobre el resto del repositorio ni sobre materiales académicos compartidos.

## Código y dependencias

Las dependencias se enumeran en `package.json` y se fijan en `package-lock.json`. Antes de una distribución pública se debe revisar la licencia de cada paquete y conservar avisos requeridos. Las fuentes Inter y Space Grotesk se incorporan mediante paquetes locales de Fontsource; verificar y conservar sus notices/licencias aplicables en la distribución. No declarar una licencia global sin aprobación.

La resolución local de Fase 6.3.3 informó cero avisos con `npm audit`, mediante un override temporal y acotado a la cadena de SVGO. Los paquetes forzados quedan fuera de los rangos que SVGO declara; esto no es soporte upstream ni garantía de seguridad. Revisar cada 30 días y retirar el override cuando exista una actualización oficialmente compatible. Detalle: `DEPENDENCY_AUDIT.md` y `PHASE_6_3_3_REPORT.md`.

## Imágenes

La autora confirma la autoría de los recursos propios del proyecto y autoriza su publicación. Las imágenes generadas con ChatGPT Image Generation se presentan como visualizaciones conceptuales, no como obras ejecutadas; procedencia y transformaciones figuran en `IMAGE_PROVENANCE.md`. Se conservan los avisos y licencias de recursos de terceros cuando corresponden.

La autora autoriza publicar la captura auténtica con la nota 10/10, el nombre de pila de Artem y los comentarios originales para acreditar la naturaleza colaborativa de V1. La copia pública no modifica ni censura el contenido. Un respaldo íntegro se conserva fuera del repositorio y del árbol desplegable; el build excluye la evidencia de la web corporativa.

## Autoría académica

La V1 académica colaborativa queda identificada por su tag inmutable `v1.0.0-academic`. Deben conservarse los créditos originales y confirmarse permisos antes de reutilizar código, capturas o recursos de V1 en contextos externos. La autoría de aportaciones individuales de V2 debe describirse con precisión y sin atribuirse el trabajo colaborativo original.

## Antes de publicación

- [ ] Revisar notices y licencias reales de dependencias/fuentes.
- [ ] Confirmar derechos y condiciones de recursos gráficos.
- [ ] Confirmar permisos y forma de atribución de la V1.
- [ ] Aprobar cualquier licencia del proyecto completo por separado.
