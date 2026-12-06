# Requisitos de producto

## Registro de verificación integrada

La implementación y el estado comprobado requisito por requisito se mantienen en [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md). Las páginas no se consideran listas para publicación por el hecho de estar implementadas: continúan `noindex`, las traducciones GL/EN requieren revisión humana, los textos legales son provisionales y las imágenes definitivas no están autorizadas/producidas.

## 1. Objetivo del producto

Crear una web corporativa contemporánea y accesible que presente METÁLICAS JOBIE, sus servicios y un portfolio de trabajos; facilite una solicitud estructurada de presupuesto; y permita consultar la experiencia en español, gallego e inglés y en tema claro u oscuro.

La V2 es una evolución individual de un proyecto académico colaborativo con nota 10/10. Debe conservar esa procedencia y distinguir de forma visible cualquier contenido demostrativo. Ninguna afirmación sobre actividad empresarial, clientes, certificaciones, testimonios, instalaciones o experiencia se tratará como real sin evidencia y aprobación.

## 2. Audiencias y necesidades

- Visitante que quiere entender qué trabajos ofrece la web demostrativa.
- Persona que necesita explorar proyectos y filtrar ejemplos por categoría.
- Persona que quiere preparar una solicitud de presupuesto, revisar sus respuestas y entender claramente si el modo de demostración transmite o no datos.
- Revisor académico/técnico que necesita identificar la autoría original y la evolución posterior.

## 3. Alcance funcional

### Web corporativa

- Rediseñar Inicio, Nosotros, Servicios y Contacto.
- Añadir Portfolio, detalle de proyecto, solicitud de presupuesto, páginas legales y 404.
- Mantener shell y componentes compartidos, navegación por teclado, estados de foco y jerarquía semántica.
- Diseño adaptable de móvil a escritorio; animación solo cuando aporte contexto y nunca como requisito para entender contenido.
- Metadatos técnicos y contenido por idioma.
- Aviso claro de que la V2 es un proyecto demostrativo mientras no se apruebe que representa un negocio real.

### Portfolio

- Listado estático desde Content Collections, con filtros de categoría operables por teclado.
- Una ruta de detalle por proyecto e idioma, galería accesible y texto alternativo localizado.
- Cada ficha lleva un `projectId` estable compartido entre idiomas; títulos y slugs sí pueden traducirse.
- El estado de contenido distingue `demo` de `verified`. El valor predeterminado será `demo`.
- No se publican clientes, certificaciones, testimonios, datos de obras ni resultados comerciales inventados.

### Asistente de presupuesto

1. Servicio.
2. Material y características.
3. Dimensiones, ubicación y descripción.
4. Datos de contacto.
5. Resumen editable y confirmación.

Requisitos de interacción y datos están detallados en [QUOTE_FLOW.md](QUOTE_FLOW.md). El sistema no calcula precios, no conserva PII en local/session storage, no transmite datos en modo demo y no invoca el endpoint Formspree original. El adaptador inicial será simulado y su respuesta se identificará como simulada.

### Tema

- Inicio con `prefers-color-scheme`; cambio manual mediante control accesible.
- Persistir solo la preferencia visual, nunca datos de presupuestos.
- Aplicar el tema antes del primer pintado para reducir parpadeos.
- Respetar `prefers-reduced-motion` y mantener contraste funcional en ambos temas.

### Idiomas

- `es` (predeterminado), `gl` y `en`.
- Rutas localizadas propias, selector que abra la página equivalente y no solo la portada.
- Traducir interfaz, contenido, filtros, formularios, validaciones, mensajes, SEO y textos alternativos.
- No presentar una página en otro idioma como traducida si no supera revisión humana.

## 4. Requisitos no funcionales

- WCAG 2.2 AA como criterio de diseño, con revisión automatizada y manual.
- HTML prerenderizado y JavaScript cliente limitado a interacciones concretas.
- TypeScript estricto y schemas de datos validados al compilar.
- LCP ≤ 2,5 s; CLS ≤ 0,1 en pruebas de laboratorio bajo condiciones declaradas.
- Objetivos Lighthouse: rendimiento ≥95, accesibilidad 100, SEO 100, buenas prácticas 100. Son objetivos de aceptación sujetos a medición; no resultados garantizados.
- Reducción de al menos 85 % del total de bytes de imágenes frente al inventario original equivalente, con calidad visual aprobada.
- Sin analítica, trackers, CMS, base de datos, autenticación o servicio de formularios por defecto.
- El sitio podrá compilarse y previsualizarse sin credenciales de servicios empresariales.

## 5. Reglas de contenido y confianza

- Identificar ejemplos ficticios con una etiqueta discreta pero legible (“Proyecto demostrativo”).
- No atribuir obras a la empresa si no hay prueba y permiso de publicación.
- Mantener los créditos y la historia académica consultables desde documentación y/o página Sobre nosotros.
- No usar “solicitud enviada” para una respuesta del adaptador simulado; usar “simulación completada; no se ha enviado”.
- La información legal de la demo no debe fingir una entidad legal real ni mostrar datos de contacto inventados.

## 6. Fuera de alcance sin aprobación adicional

Precios automáticos; contratación/pago; envío real de presupuestos; correo/SMS/WhatsApp automáticos; base de datos; almacenamiento de solicitudes; cuenta de usuario; panel de administración; CMS; mapas o analítica de terceros; copy que afirme actividad empresarial real; dominio o despliegue productivo.

## 7. Contacto y transparencia — Fase 4.6

- Contacto debe guiar al configurador demostrativo y explicar sus cinco pasos; no incorpora un segundo formulario ni canales de atención ficticios.
- La página incluye preguntas frecuentes nativas y enlaces a servicios, portfolio conceptual, Nosotros, presupuesto y privacidad.
- La información legal es provisional, describe solo el comportamiento observado del código y separa el procesamiento de la aplicación de cualquier tratamiento futuro del hosting.
- Antes de publicar deben revisarse responsable aplicable, proveedor y registros, dominio, derechos, contenido legal y traducciones por personas competentes. No se afirma exención ni cumplimiento legal completo.
