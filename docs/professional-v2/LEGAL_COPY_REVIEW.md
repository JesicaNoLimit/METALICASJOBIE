# Revisión editorial legal

## Resultado

La página de información legal se reorganizó en español, gallego e inglés como una estructura ilustrativa de aspecto corporativo, diferenciando los apartados modelo de los hechos observados en la aplicación. Contacto y su copy se preservaron. No se realizó una revisión jurídica ni lingüística profesional.

## Aviso inicial

Se incorporó un único aviso informativo al inicio del contenido, dentro de una caja secundaria discreta con icono decorativo, borde semántico y texto legible en ambos temas:

> Los textos legales de este sitio tienen carácter ilustrativo. Para su utilización en una actividad empresarial real, deberán adaptarse a las circunstancias de la empresa y contar con la correspondiente revisión jurídica profesional.

Las versiones gallega e inglesa mantienen ese sentido. El aviso no aparece repetido como banner en cada apartado.

## Estructura editorial

- **Aviso legal:** objeto y ámbito, titular, acceso y uso responsable, propiedad intelectual e industrial, contenidos y responsabilidad, enlaces de terceros, cambios y legislación aplicable.
- **Privacidad:** responsable, principios, finalidades y bases jurídicas, conservación, destinatarios, derechos, seguridad y actualización.
- **Cookies y almacenamiento local:** preferencia visual, analítica/publicidad y funcionamiento del configurador.
- **Contenidos y recursos gráficos:** visualizaciones generadas mediante IA, autoría y atribuciones.

Los datos que tendría que aportar una empresa real (identidad, domicilio, datos registrales/fiscales y contacto cuando sean exigibles) se identifican como pendientes de adaptación. No se inventan titular, CIF/NIF, domicilio, jurisdicción, bases jurídicas, destinatarios, plazos de conservación ni canales para ejercer derechos.

## Comportamiento técnico descrito

La política distingue el código local del futuro alojamiento:

- El configurador mantiene sus respuestas temporalmente en memoria. El adaptador local no transmite ni registra las solicitudes; la aplicación no genera un presupuesto real.
- Reset y finalización limpian el borrador. Al abandonar la ruta, la isla se desmonta, aunque algunos navegadores pueden restaurar una página desde su caché de navegación.
- `localStorage` conserva únicamente la preferencia del tema en `jobie-theme-preference`; si no está disponible, se usa la preferencia del sistema.
- El código auditado no usa cookies, `sessionStorage` ni IndexedDB y no incluye rastreadores publicitarios o analítica no autorizada. Los recursos de la aplicación se sirven localmente.
- La navegación normal solicita documentos y recursos al servidor. El proveedor, registros y posibles tratamientos del alojamiento futuro no se describen porque no se han comprobado.

Las imágenes generadas con ChatGPT Image Generation se identifican como visualizaciones conceptuales, no como fotografías o trabajos ejecutados. Se conservan los créditos e historia académica; no se atribuyen derechos exclusivos ni licencias no confirmadas.

## Cambios técnicos

- Nuevo diccionario legal separado para ES/GL/EN en `src/i18n/legal-copy.ts`, con identificadores de sección estables entre locales.
- `LegalPage.astro` ahora renderiza el aviso, índice de cuatro secciones y subsecciones ancladas.
- Se ajustaron estilos localizados en `global.css` para la nota, jerarquía y separadores; cabecera, footer, temas y navegación se conservan.
- El proveedor de contenidos contact/legal mantiene intactos los textos de Contacto y expone el nuevo contenido legal a la página.
- Las pruebas verifican estructura equivalente, IDs estables, aviso único y afirmaciones técnicas verificadas.

## Validaciones

| Comprobación           | Resultado                                                                         |
| ---------------------- | --------------------------------------------------------------------------------- |
| Astro Check            | 115 archivos; 0 errores, avisos o hints                                           |
| ESLint                 | Aprobado                                                                          |
| Prettier               | Aprobado; JSON Lighthouse excluidos del formato por ser evidencia bruta inmutable |
| Vitest                 | 43/43 aprobadas                                                                   |
| Build                  | Correcto; 52 páginas estáticas                                                    |
| E2E Chromium           | Recorridos Contacto/Legal, enlaces, almacenamiento y reflow aprobados             |
| E2E WebKit             | Los mismos cuatro casos aprobados                                                 |
| E2E Firefox            | 4/4 aprobadas en una ejecución aislada con un worker fuera del sandbox            |
| Axe en páginas legales | 12/12 combinaciones Chromium aprobadas: 3 locales × 4 preferencias/temas          |
| Revisión visual        | 12 capturas revisadas/renderizadas: 3 locales × 2 temas × escritorio y móvil      |

Las primeras ejecuciones Firefox dentro del sandbox fallaron al crear la página (`Target crashed`). La salida de depuración de Playwright registró fallos al iniciar subprocesses/tab (`SpawnTarget`, error `-2147024809`); al repetir la suite legal, aislada y con un worker fuera del sandbox, pasó 4/4. Chromium y WebKit pasaron 8/8 conjuntamente. La cobertura axe es automatizada y no equivale a conformidad WCAG completa.

## Evidencias

Capturas completas en `screenshots/legal-copy-review/`: `es`, `gl`, `en` × `light`, `dark` × `desktop` (1440×1000) y `mobile` (390×844). Se inspeccionaron visualmente, entre otras, las capturas `es-light-desktop.png` y `gl-dark-mobile.png`. No se modificaron capturas académicas ni de fases anteriores.

## Pendiente antes de una actividad real

Confirmar titular y datos exigibles; adaptar finalidades, bases jurídicas, destinatarios y plazos a tratamientos reales; revisar proveedor y logs de alojamiento; establecer un canal para derechos cuando corresponda; confirmar derechos de recursos; aprobar dominio y jurisdicción; obtener revisión jurídica y lingüística profesional. La página es un borrador ilustrativo, no certifica cumplimiento normativo.

La rama permanece en `develop/v2-professional-edition`, HEAD `d7560b7f4c830156a179d2e7a252655958ea09f8`. No se hizo staging, commit, push, merge ni despliegue. Las evidencias de Fase 5.4 y los cambios documentales pendientes se preservan.
