import type { Locale } from './dictionaries';
import { getLegalCopy } from './legal-copy';

const content = {
  es: {
    contact: {
      eyebrow: 'Un espacio para explorar una idea',
      title: 'Todo gran proyecto comienza con una idea.',
      lead: 'Esta experiencia te permite explorar, paso a paso, cómo podría definirse un proyecto de diseño metálico. Es una demostración interactiva, no un canal de atención comercial.',
      configuratorLabel: 'Configurador demostrativo · cinco pasos',
      configuratorTitle: 'Da forma a una solicitud conceptual.',
      configuratorBody:
        'Selecciona un área, define materiales y características, describe el proyecto, revisa los datos ficticios y consulta un resumen. No se calcula un precio ni se transmite la solicitud.',
      steps: [
        'Servicio',
        'Materiales y acabados',
        'Características del proyecto',
        'Datos ficticios de contacto',
        'Resumen y simulación',
      ],
      quoteCta: 'Explorar el configurador',
      simulationNote:
        'Usa datos ficticios. La aplicación no remite solicitudes a una empresa.',
      transparencyTitle: 'Una demostración, con sus límites a la vista.',
      transparencyItems: [
        'METÁLICAS JOBIE es una identidad ficticia para mostrar una evolución de diseño y desarrollo web.',
        'Los proyectos del portfolio son conceptos ilustrados; no representan obras realizadas.',
        'No se genera un presupuesto económico ni se inicia una contratación.',
        'No existe una empresa receptora de solicitudes dentro de esta aplicación.',
      ],
      exploreTitle: 'Sigue explorando',
      faqTitle: 'Preguntas sobre esta experiencia',
      faqs: [
        {
          question: '¿Qué puedo hacer con el configurador?',
          answer:
            'Puedes recorrer cinco pasos, escoger opciones conceptuales y revisar un resumen editable. Es una demostración de interfaz; no solicita ni confirma un servicio real.',
        },
        {
          question: '¿Se calcula un precio real?',
          answer:
            'No. La aplicación no calcula precios, tarifas, plazos ni estimaciones económicas.',
        },
        {
          question: '¿Se envía mi solicitud a una empresa?',
          answer:
            'No. El adaptador de esta versión devuelve un resultado simulado en el navegador y no transmite la solicitud.',
        },
        {
          question: '¿Los proyectos publicados corresponden a trabajos reales?',
          answer:
            'No. Están identificados como conceptos demostrativos y se acompañan de ilustraciones originales.',
        },
        {
          question: '¿Se almacenan mis datos?',
          answer:
            'Los datos del configurador permanecen en memoria mientras recorres la página. No se guardan en el almacenamiento del navegador. La preferencia visual del tema sí puede guardarse localmente.',
        },
        {
          question: '¿Puedo modificar una solicitud antes de finalizar?',
          answer:
            'Sí. Puedes retroceder y editar las respuestas en el resumen. Al completar la simulación se elimina el borrador de la interfaz.',
        },
      ],
      legalLink: 'Consulta privacidad, recursos y límites de la demostración.',
      legalLinkLabel: 'Información legal y privacidad',
    },
    legal: {
      eyebrow: 'Transparencia del proyecto',
      title: 'Información legal y privacidad.',
      lead: 'Borrador informativo basado en el código de la demostración actual. No certifica cumplimiento normativo ni sustituye una revisión legal antes de publicar.',
      contents: 'En esta página',
      sections: [
        {
          id: 'naturaleza',
          title: 'Naturaleza y finalidad',
          body: 'METÁLICAS JOBIE 2.0 es un proyecto ficticio de demostración y portfolio. Tiene su origen en un proyecto académico colaborativo de Desarrollo de Aplicaciones Web y continúa con una evolución profesional individual. La identidad visual no acredita la existencia de una empresa operativa, ni de un responsable comercial o de atención.',
          points: [
            'El sitio muestra una experiencia de diseño y desarrollo web.',
            'No ofrece bienes o servicios, no constituye una oferta y no permite formalizar contratos.',
          ],
        },
        {
          id: 'privacidad',
          title: 'Datos introducidos en el configurador',
          body: 'El configurador puede pedir nombre, correo electrónico y, opcionalmente, teléfono, además de respuestas sobre un proyecto. Recomienda utilizar datos ficticios. En el código actual estos valores se mantienen en el estado en memoria de la isla interactiva; el adaptador simulado no los envía a un servicio externo ni los escribe en almacenamiento del navegador.',
          points: [
            'Al reiniciar o completar la simulación, la interfaz limpia el borrador.',
            'La aplicación no guarda el borrador al recargar o navegar; algunos navegadores podrían restaurar temporalmente una página anterior desde su caché de navegación.',
            'No introduzcas datos personales reales: la experiencia no ofrece un canal de contacto ni seguimiento.',
          ],
        },
        {
          id: 'navegador',
          title: 'Almacenamiento y preferencias del navegador',
          body: 'La aplicación guarda exclusivamente la preferencia visual elegida (sistema, claro u oscuro) bajo la clave `jobie-theme-preference` de `localStorage`. No utiliza cookies, `sessionStorage` ni IndexedDB en su código. Si el almacenamiento está bloqueado, el tema recurre a la preferencia del sistema; el configurador continúa siendo temporal.',
          points: [
            'Las rutas pueden llevar identificadores públicos de servicio o proyecto para preseleccionar contexto; no incluyen campos personales.',
            'El navegador y el sistema operativo pueden mantener datos técnicos propios fuera del control de esta aplicación.',
          ],
        },
        {
          id: 'red',
          title: 'Solicitudes de red y alojamiento',
          body: 'En la aplicación auditada, las fuentes tipográficas y los recursos gráficos se sirven desde archivos locales del proyecto. No se encontraron integraciones de analítica, rastreadores, mapas, WhatsApp, Formspree ni un transporte de formulario por red. El sitio no declara aquí las prácticas de un alojamiento futuro: el proveedor, sus registros y sus condiciones todavía no están aprobados ni verificados.',
          points: [
            'La navegación normal requiere cargar páginas y recursos desde el servidor que aloje el sitio.',
            'Antes de publicar se deberán revisar el proveedor, sus registros técnicos, la configuración, los tratamientos adicionales y la información aplicable.',
          ],
        },
        {
          id: 'propiedad',
          title: 'Autoría, propiedad intelectual y recursos',
          body: 'La versión académica original fue desarrollada de forma colaborativa; esta evolución profesional posterior se documenta por separado y conserva su historial. La existencia de esta versión no atribuye derechos exclusivos sobre aportaciones académicas compartidas. Las ilustraciones de portfolio son conceptos creados para la demostración, no fotografías ni evidencia de trabajos ejecutados. Las licencias de fuentes locales se incluyen en el repositorio.',
          points: [
            'No se deben reutilizar recursos académicos en la V2 sin confirmar sus permisos.',
            'Las imágenes nuevas se generaron con ChatGPT Image Generation el 6 de diciembre de 2026 y se presentan como visualizaciones conceptuales. Sus condiciones de uso y derechos deben verificarse antes de publicar.',
            'La titularidad y los permisos de cualquier material de terceros deben verificarse antes de publicar.',
          ],
        },
        {
          id: 'limites',
          title: 'Límites de la demostración',
          body: 'El contenido no constituye una oferta comercial, no representa obras ejecutadas y no confirma materiales disponibles, capacidad de fabricación, seguridad estructural ni cumplimiento técnico. No hay cálculos de ingeniería verificados, garantías, precios, contratos ni presupuestos económicos reales. Los ejemplos no deben utilizarse como especificaciones para construir.',
          points: [
            'Los resultados del configurador son simulados.',
            'Las ilustraciones son conceptuales y se identifican como tales.',
          ],
        },
        {
          id: 'revision',
          title: 'Revisión pendiente antes de publicar',
          body: 'Este texto es un borrador informativo ajustado al comportamiento observado en el código local. No afirma que el sitio esté exento de obligaciones legales ni que cumpla por completo una normativa. Antes de cualquier publicación deberán confirmarse la identidad del responsable cuando corresponda, el dominio, el proveedor de alojamiento y sus tratamientos, los derechos de autor y la revisión legal y lingüística humana.',
          points: [
            'No se publica aquí nombre, dirección, identificador fiscal ni contacto de una empresa o persona.',
            'Una integración futura de envío o almacenamiento necesitaría una revisión independiente de privacidad y seguridad.',
          ],
        },
      ],
      contactLink: 'Contacto de la demostración',
      quoteLink: 'Abrir el configurador',
      reviewNotice:
        'Documento informativo provisional · Revisión legal y lingüística pendiente',
    },
  },
  gl: {
    contact: {
      eyebrow: 'Un espazo para explorar unha idea',
      title: 'Todo gran proxecto comeza cunha idea.',
      lead: 'Esta experiencia permite explorar, paso a paso, como se podería definir un proxecto de deseño metálico. É unha demostración interactiva, non unha canle de atención comercial.',
      configuratorLabel: 'Configurador demostrativo · cinco pasos',
      configuratorTitle: 'Dálle forma a unha solicitude conceptual.',
      configuratorBody:
        'Escolle unha área, define materiais e características, describe o proxecto, revisa datos ficticios e consulta un resumo. Non se calcula un prezo nin se transmite a solicitude.',
      steps: [
        'Servizo',
        'Materiais e acabados',
        'Características do proxecto',
        'Datos ficticios de contacto',
        'Resumo e simulación',
      ],
      quoteCta: 'Explorar o configurador',
      simulationNote:
        'Utiliza datos ficticios. A aplicación non remite solicitudes a ningunha empresa.',
      transparencyTitle: 'Unha demostración, cos seus límites á vista.',
      transparencyItems: [
        'METÁLICAS JOBIE é unha identidade ficticia para mostrar unha evolución de deseño e desenvolvemento web.',
        'Os proxectos do portfolio son conceptos ilustrados; non representan obras realizadas.',
        'Non se xera un orzamento económico nin se inicia unha contratación.',
        'Non existe unha empresa receptora de solicitudes dentro desta aplicación.',
      ],
      exploreTitle: 'Continúa explorando',
      faqTitle: 'Preguntas sobre esta experiencia',
      faqs: [
        {
          question: 'Que podo facer co configurador?',
          answer:
            'Podes percorrer cinco pasos, escoller opcións conceptuais e revisar un resumo editable. É unha demostración da interface; non solicita nin confirma un servizo real.',
        },
        {
          question: 'Calcúlase un prezo real?',
          answer:
            'Non. A aplicación non calcula prezos, tarifas, prazos nin estimacións económicas.',
        },
        {
          question: 'Envíase a miña solicitude a unha empresa?',
          answer:
            'Non. O adaptador desta versión devolve un resultado simulado no navegador e non transmite a solicitude.',
        },
        {
          question: 'Os proxectos publicados son traballos reais?',
          answer:
            'Non. Están identificados como conceptos demostrativos e inclúen ilustracións orixinais.',
        },
        {
          question: 'Gárdanse os meus datos?',
          answer:
            'Os datos do configurador permanecen na memoria mentres percorres a páxina. Non se gardan no almacenamento do navegador. A preferencia visual do tema si se pode gardar localmente.',
        },
        {
          question: 'Podo modificar unha solicitude antes de rematar?',
          answer:
            'Si. Podes volver atrás e editar as respostas no resumo. Ao completar a simulación elimínase o borrador da interface.',
        },
      ],
      legalLink: 'Consulta privacidade, recursos e límites da demostración.',
      legalLinkLabel: 'Información legal e privacidade',
    },
    legal: {
      eyebrow: 'Transparencia do proxecto',
      title: 'Información legal e privacidade.',
      lead: 'Borrador informativo baseado no código da demostración actual. Non certifica o cumprimento normativo nin substitúe unha revisión legal antes da publicación.',
      contents: 'Nesta páxina',
      sections: [
        {
          id: 'natureza',
          title: 'Natureza e finalidade',
          body: 'METÁLICAS JOBIE 2.0 é un proxecto ficticio de demostración e portfolio. Ten a súa orixe nun proxecto académico colaborativo de Desenvolvemento de Aplicacións Web e continúa cunha evolución profesional individual. A identidade visual non acredita a existencia dunha empresa operativa nin dunha persoa responsable de atención comercial.',
          points: [
            'O sitio mostra unha experiencia de deseño e desenvolvemento web.',
            'Non ofrece bens nin servizos, non constitúe unha oferta e non permite formalizar contratos.',
          ],
        },
        {
          id: 'privacidade',
          title: 'Datos introducidos no configurador',
          body: 'O configurador pode pedir nome, correo electrónico e, opcionalmente, teléfono, ademais de respostas sobre un proxecto. Recomenda utilizar datos ficticios. No código actual estes valores mantéñense no estado en memoria da illa interactiva; o adaptador simulado non os envía a un servizo externo nin os escribe no almacenamento do navegador.',
          points: [
            'Ao reiniciar ou completar a simulación, a interface limpa o borrador.',
            'A aplicación non garda o borrador ao recargar ou navegar; algúns navegadores poderían restaurar temporalmente unha páxina anterior desde a súa caché de navegación.',
            'Non introduzas datos persoais reais: a experiencia non ofrece unha canle de contacto nin seguimento.',
          ],
        },
        {
          id: 'navegador',
          title: 'Almacenamento e preferencias do navegador',
          body: 'A aplicación garda exclusivamente a preferencia visual elixida (sistema, claro ou escuro) baixo a clave `jobie-theme-preference` de `localStorage`. Non utiliza cookies, `sessionStorage` nin IndexedDB no seu código. Se o almacenamento está bloqueado, o tema recorre á preferencia do sistema; o configurador continúa sendo temporal.',
          points: [
            'As rutas poden levar identificadores públicos de servizo ou proxecto para preseleccionar contexto; non inclúen campos persoais.',
            'O navegador e o sistema operativo poden manter datos técnicos propios fóra do control desta aplicación.',
          ],
        },
        {
          id: 'rede',
          title: 'Solicitudes de rede e aloxamento',
          body: 'Na aplicación auditada, as fontes tipográficas e os recursos gráficos sérvense desde ficheiros locais do proxecto. Non se atoparon integracións de analítica, rastrexadores, mapas, WhatsApp, Formspree nin un transporte de formulario por rede. O sitio non declara aquí as prácticas dun aloxamento futuro: o provedor, os seus rexistros e as súas condicións aínda non están aprobados nin verificados.',
          points: [
            'A navegación normal require cargar páxinas e recursos desde o servidor que aloxe o sitio.',
            'Antes de publicar deberán revisarse o provedor, os rexistros técnicos, a configuración, os tratamentos adicionais e a información aplicable.',
          ],
        },
        {
          id: 'propiedade',
          title: 'Autoría, propiedade intelectual e recursos',
          body: 'A versión académica orixinal desenvolveuse de forma colaborativa; esta evolución profesional posterior documéntase por separado e conserva o seu historial. Esta versión non atribúe dereitos exclusivos sobre achegas académicas compartidas. As ilustracións do portfolio son conceptos creados para a demostración, non fotografías nin probas de traballos executados. As licenzas das fontes locais inclúense no repositorio.',
          points: [
            'Non se deben reutilizar recursos académicos na V2 sen confirmar os seus permisos.',
            'As novas imaxes xeráronse con ChatGPT Image Generation o 6 de decembro de 2026 e preséntanse como visualizacións conceptuais. As súas condicións de uso e dereitos deben verificarse antes da publicación.',
            'A titularidade e os permisos de calquera material de terceiros deben verificarse antes de publicar.',
          ],
        },
        {
          id: 'limites',
          title: 'Límites da demostración',
          body: 'O contido non constitúe unha oferta comercial, non representa obras executadas e non confirma materiais dispoñibles, capacidade de fabricación, seguridade estrutural nin cumprimento técnico. Non hai cálculos de enxeñaría verificados, garantías, prezos, contratos nin orzamentos económicos reais. Os exemplos non se deben utilizar como especificacións para construír.',
          points: [
            'Os resultados do configurador son simulados.',
            'As ilustracións son conceptuais e identifícanse como tales.',
          ],
        },
        {
          id: 'revision',
          title: 'Revisión pendente antes de publicar',
          body: 'Este texto é un borrador informativo axustado ao comportamento observado no código local. Non afirma que o sitio estea exento de obrigas legais nin que cumpra por completo unha normativa. Antes de publicar deberán confirmarse a identidade da persoa responsable cando corresponda, o dominio, o provedor de aloxamento e os seus tratamentos, os dereitos de autor e a revisión legal e lingüística humana.',
          points: [
            'Non se publica aquí nome, enderezo, identificador fiscal nin contacto dunha empresa ou persoa.',
            'Unha futura integración de envío ou almacenamento necesitaría unha revisión independente de privacidade e seguridade.',
          ],
        },
      ],
      contactLink: 'Contacto da demostración',
      quoteLink: 'Abrir o configurador',
      reviewNotice:
        'Documento informativo provisional · Revisión legal e lingüística pendente',
    },
  },
  en: {
    contact: {
      eyebrow: 'A space to explore an idea',
      title: 'Every great project starts with an idea.',
      lead: 'This experience lets you explore, step by step, how a metal design project might be defined. It is an interactive demonstration, not a commercial support channel.',
      configuratorLabel: 'Demonstration configurator · five steps',
      configuratorTitle: 'Shape a conceptual request.',
      configuratorBody:
        'Choose an area, define materials and features, describe the project, review fictional contact details, and see a summary. It does not calculate a price or transmit the request.',
      steps: [
        'Service',
        'Materials and finishes',
        'Project details',
        'Fictional contact details',
        'Review and simulation',
      ],
      quoteCta: 'Explore the configurator',
      simulationNote:
        'Use fictional details. The application does not send requests to a company.',
      transparencyTitle: 'A demonstration, with its limits in plain sight.',
      transparencyItems: [
        'METÁLICAS JOBIE is a fictional identity created to demonstrate an evolution in web design and development.',
        'Portfolio entries are illustrated concepts; they do not represent completed work.',
        'No real monetary quote is generated and no contract is started.',
        'There is no company receiving requests through this application.',
      ],
      exploreTitle: 'Keep exploring',
      faqTitle: 'Questions about this experience',
      faqs: [
        {
          question: 'What can I do with the configurator?',
          answer:
            'You can go through five steps, choose conceptual options, and review an editable summary. It demonstrates an interface; it does not request or confirm a real service.',
        },
        {
          question: 'Does it calculate a real price?',
          answer:
            'No. The application does not calculate prices, rates, timelines, or financial estimates.',
        },
        {
          question: 'Is my request sent to a company?',
          answer:
            'No. This version’s adapter returns a simulated result in the browser and does not transmit the request.',
        },
        {
          question: 'Are the published projects real work?',
          answer:
            'No. They are identified as demonstration concepts and use original illustrations.',
        },
        {
          question: 'Is my data stored?',
          answer:
            'Configurator entries stay in memory while you use the page. They are not saved to browser storage. The visual theme preference may be saved locally.',
        },
        {
          question: 'Can I change a request before finishing?',
          answer:
            'Yes. You can go back and edit answers from the summary. Completing the simulation clears the draft from the interface.',
        },
      ],
      legalLink: 'Read about privacy, resources, and the demonstration limits.',
      legalLinkLabel: 'Legal information and privacy',
    },
    legal: {
      eyebrow: 'Project transparency',
      title: 'Legal information and privacy.',
      lead: 'Informational draft based on the current demonstration code. It does not certify regulatory compliance or replace legal review before publication.',
      contents: 'On this page',
      sections: [
        {
          id: 'nature',
          title: 'Nature and purpose',
          body: 'METÁLICAS JOBIE 2.0 is a fictional demonstration and portfolio project. It began as a collaborative academic Web Application Development project and continues as an individual professional evolution. The visual identity does not establish that an operating company or commercial support contact exists.',
          points: [
            'The site demonstrates a web design and development experience.',
            'It does not offer goods or services, constitute an offer, or allow contracts to be made.',
          ],
        },
        {
          id: 'privacy',
          title: 'Information entered in the configurator',
          body: 'The configurator may ask for a name, email address, and optional phone number, along with project answers. It recommends using fictional details. In the current code, these values remain in the interactive island’s in-memory state; the simulated adapter does not send them to an external service or write them to browser storage.',
          points: [
            'Resetting or completing the simulation clears the draft in the interface.',
            'The application does not save the draft when you reload or navigate away; some browsers may temporarily restore a previous page from their navigation cache.',
            'Do not enter real personal information: this experience provides no contact or follow-up channel.',
          ],
        },
        {
          id: 'browser',
          title: 'Browser storage and preferences',
          body: 'The application saves only the chosen visual preference (system, light, or dark) under the `jobie-theme-preference` key in `localStorage`. Its code does not use cookies, `sessionStorage`, or IndexedDB. If storage is blocked, the theme falls back to the system preference; the configurator remains temporary.',
          points: [
            'URLs may carry public service or project identifiers to preselect context; they do not include personal fields.',
            'The browser and operating system may retain technical data of their own, outside this application’s control.',
          ],
        },
        {
          id: 'network',
          title: 'Network requests and hosting',
          body: 'In the audited application, fonts and graphics are served from local project files. No analytics, trackers, maps, WhatsApp, Formspree, or network-based form transport were found. This page does not describe the practices of a future host: the provider, its logs, and its terms have not been approved or verified.',
          points: [
            'Normal browsing requires pages and resources to be served by whichever host runs the site.',
            'Before publication, the provider, technical logs, configuration, additional processing, and applicable information must be reviewed.',
          ],
        },
        {
          id: 'ownership',
          title: 'Authorship, intellectual property, and resources',
          body: 'The original academic version was developed collaboratively; this later professional evolution is documented separately and preserves its history. This version does not claim exclusive rights over shared academic contributions. Portfolio illustrations are concepts made for the demonstration, not photographs or evidence of completed work. License files for local fonts are included in the repository.',
          points: [
            'Academic resources must not be reused in V2 without confirming permissions.',
            'New images were generated with ChatGPT Image Generation on December 6, 2026 and are presented as conceptual visualizations. Their usage terms and rights must be verified before publication.',
            'Ownership and permissions for any third-party material must be verified before publication.',
          ],
        },
        {
          id: 'limits',
          title: 'Limits of the demonstration',
          body: 'Content is not a commercial offer, does not depict completed work, and does not confirm material availability, manufacturing capacity, structural safety, or technical compliance. There are no verified engineering calculations, warranties, prices, contracts, or real monetary quotes. Examples must not be used as construction specifications.',
          points: [
            'Configurator results are simulated.',
            'Illustrations are conceptual and are identified as such.',
          ],
        },
        {
          id: 'review',
          title: 'Review required before publication',
          body: 'This is an informational draft aligned with behavior observed in the local code. It does not claim that the site is exempt from legal obligations or fully compliant with any regulation. Before publication, confirm the responsible party where applicable, domain, hosting provider and its processing, copyright permissions, and human legal and language review.',
          points: [
            'No company or person’s name, address, tax identifier, or contact details are published here.',
            'A future submission or storage integration would require a separate privacy and security review.',
          ],
        },
      ],
      contactLink: 'Demonstration contact',
      quoteLink: 'Open the configurator',
      reviewNotice:
        'Provisional information · Legal and language review pending',
    },
  },
} as const;

export function getContactLegal(locale: Locale) {
  return { contact: content[locale].contact, legal: getLegalCopy(locale) };
}

export function getContactLegalSource() {
  return { contact: content.es.contact, legal: getLegalCopy('es') };
}
