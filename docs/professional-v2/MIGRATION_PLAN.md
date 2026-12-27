# Plan de migración y preservación

## 1. Invariantes

- `v1.0.0-academic` permanece apuntando a `86772b8954ce8c876c580d3f417e8837410b2aa9`.
- `main` permanece protegida y sin cambios hasta aprobación de merge.
- `docs/academic-v1/` y los créditos académicos se conservan.
- Desarrollo V2 en `develop/v2-professional-edition`; no usar `feat/v2-professional-edition` como rama de trabajo (ya se integró la preservación).
- No borrar assets/fuentes originales por “limpieza”. Cambios de contenido sobre copias V2 con trazabilidad.
- No reutilizar endpoints ni datos externos de la V1.
- Tag `v2.0.0` y merge final requieren autorización expresa.

## 2. Preparación por etapas

1. **Auditar entrada:** rama correcta, árbol limpio, sincronización remota y refs/tag en valores esperados. Confirmar que no hay trabajo ajeno; si hay, no sobreescribirlo.
2. **Crear base Astro en raíz:** agregar config, package manifest/lock, tsconfig, lint/format y `src/`; excluir HTML V1 del build por convención de rutas. No mover ni reescribir originales.
3. **Introducir identidad:** tokens, fuentes aprobadas, layout/header/footer, shell de navegación e i18n. Documentar qué contenido es demo.
4. **Migrar contenido estructurado:** traducir/adaptar textos a collections y schemas; revisar equivalencia/claims; agregar los assets aprobados como import/copia V2 y conservar fuente V1.
5. **Portfolio:** relaciones/ID estables, filtros, detalle y galería; sin casos ficticios que se presenten como reales.
6. **Contacto y quote wizard:** separar schemas, UI y transport; solo adaptador simulado; sin persistencia/solicitudes.
7. **Calidad y SEO:** pruebas por locale/tema, responsive, teclado, Lighthouse/asset budgets; build reproducible y config host candidata.
8. **Revisión:** presentación y revisión humana; corregir diferencias; una pull request desde develop a main solo tras aprobación específica.
9. **Tag final:** crear `v2.0.0` solo con autorización expresa, aceptación final y decisión de política de release.

## 3. Tratamiento de la V1

No mover a `archive/` automáticamente, porque las rutas académicas y las capturas ya tienen una identidad histórica clara y un movimiento generaría ruido en blame/historial. El build Astro lee rutas desde `src/pages`; HTML antiguo fuera de esa carpeta no entra en `dist` salvo que una configuración lo copie. Confirmar esa exclusión mediante build en una fase futura antes de despliegue.

Si se necesita publicar la V1, hacerlo bajo una ruta aislada (`/academic-v1/`) mediante copia revisada y con aprobación, sin sobrescribir la V2 ni reconstruir evidencia de nota. El tag seguirá siendo la fuente histórica exacta.

## 4. Contenido y activos

- Migrar solo bloques de contenido necesarios; no copiar claims reales sin verificación.
- Reutilizar images originales únicamente tras permiso/licencia; derivar outputs V2 en nuevos ficheros.
- Atribución y créditos se mantienen en documentación y cuando corresponda en producto.
- Sustituir número/mapa/endpoints originales por datos confirmados o retirarlos.
- Añadir fecha/origen editorial a los nuevos textos y separar autoría académica de aportación individual posterior.

## 5. Control Git

- Confirmar rama `develop/v2-professional-edition` en cada fase; usar commits pequeños con un tema y mensaje descriptivo.
- Evitar `reset --hard`, `clean -fd`, rebase de commits compartidos, cherry-pick masivo y cambios de tags.
- Revisar `git diff --stat`, `git diff --check`, estado y rutas afectadas antes de pedir revisión.
- No hacer commit/push/merge/deploy sin autorización correspondiente. En Fase 3 tampoco se autoriza ninguna de esas acciones.
- Pull requests explican alcance, screenshots, accesibilidad, tests, riesgos y datos usados; la evaluación académica se enlaza, no se replica.
