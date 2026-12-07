# Auditoría editorial — Fase 5.3.1

## Alcance

Se revisaron las cadenas visibles de los diccionarios ES/GL/EN, contenido de categorías, servicios y proyectos, componentes de Inicio/Nosotros/Servicios/Portfolio, navegación y pie, metadatos editoriales y el configurador. La revisión distingue el texto que orienta al visitante de los avisos que evitan afirmaciones engañosas.

## Cambios realizados

| Área         | Antes                                                                            | Después / criterio                                                                                                                                                            |
| ------------ | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inicio       | Avisos demostrativos repetidos en hero, secciones y pie                          | Se conserva «Damos forma al metal»; se eliminan avisos redundantes y queda una única nota discreta al final del sitio.                                                        |
| Nosotros     | Presentación que explicaba repetidamente el carácter de demostración             | Filosofía centrada en diseño, funcionalidad, materiales y atención al detalle, sin atribuir experiencia o instalaciones.                                                      |
| Servicios    | Eyebrows y llamadas reiteraban el carácter demostrativo                          | Descripciones concretas sobre soluciones y decisiones de diseño; las opciones se expresan como posibilidades a valorar. Se preserva la imagen de soldadura del hero.          |
| Portfolio    | Repetición de «conceptual/demostrativo» en tarjetas, título, pie de imagen y CTA | Lenguaje editorial de propuesta de diseño; una aclaración contextual conserva que las imágenes IA no representan obras ejecutadas.                                            |
| Configurador | Interfaz hablaba de implementación/simulación de forma técnica                   | Preguntas y pasos se expresan como una solicitud profesional; antes del contacto y en el resultado se conserva una explicación inequívoca de que no hay precio ni envío real. |
| Metadatos    | Títulos y descripciones con lenguaje de demo o repetición                        | Metadatos naturales sobre carpintería y diseño metálico, sin ubicación comercial ni promesas. La información legal y Contacto no se reescribieron.                            |

## Ejemplos en los tres idiomas

| ES                                                         | GL                                                       | EN                                     |
| ---------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------- |
| «Damos forma al metal»                                     | «Dámoslle forma ao metal»                                | “We shape metal”                       |
| «Soluciones metálicas para espacios que piden algo propio» | «Solucións metálicas para espazos que piden algo propio» | “Metalwork shaped around the space”    |
| «Propuesta de diseño»                                      | «Proposta de deseño»                                     | “Design proposal”                      |
| «No se ha enviado ni recibido ninguna solicitud»           | «Non se enviou nin se recibiu ningunha solicitude»       | “No request has been sent or received” |

Las traducciones se ajustaron para sonar naturales y conservar el mismo nivel de cautela. No han recibido revisión profesional humana.

## Transparencia conservada

- Inicio: una nota en el pie aclara el carácter académico/de portfolio y que no existe una empresa operativa representada.
- Portfolio y fichas: las propuestas e imágenes generadas mediante IA se distinguen de trabajos ejecutados.
- Configurador: no se crean precios, no se envían datos y el mensaje final no afirma recepción ni contacto futuro.
- Información legal y privacidad: no modificadas.
- Contacto: el contenido, datos y comportamiento de `ContactPage.astro` y `contact-legal.ts` permanecen sin cambios. El componente compartido Footer sí reduce la advertencia duplicada en Contacto, sin alterar el cuerpo de la página.
- Créditos académicos, canonical, robots y política `noindex` se mantienen.

## Criterios de seguridad editorial

No se añadieron nombres de clientes, ubicaciones, fechas, dimensiones verificadas, cálculos, garantías, certificaciones, historia empresarial, maquinaria, instalaciones ni cifras de capacidad. Los materiales y aplicaciones se presentan como posibilidades, sujetas a definición y evaluación técnica.

## Validación

- Astro Check: 114 archivos, cero errores/avisos/indicaciones.
- ESLint y Prettier: aprobados.
- Vitest: 40 pruebas aprobadas.
- Playwright funcional: 47 casos aprobados en Chromium, 47 en Firefox y 47 en WebKit.
- Build: 52 páginas estáticas.
- Matriz axe final: 214/214 aprobadas en las rutas/estados incluidos en la matriz.
- Capturas representativas: `screenshots/phase-5-3-1/`.
