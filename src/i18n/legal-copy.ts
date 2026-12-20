import type { Locale } from './dictionaries';

const legalCopy = {
  es: {
    eyebrow: 'Información y condiciones',
    title: 'Información legal y privacidad',
    lead: 'Consulta las condiciones de uso y la información sobre privacidad, almacenamiento y recursos de este sitio.',
    notice:
      'Los textos legales de este sitio tienen carácter ilustrativo. Para su utilización en una actividad empresarial real, deberán adaptarse a las circunstancias de la empresa y contar con la correspondiente revisión jurídica profesional.',
    contents: 'Contenido de esta página',
    contactLink: 'Contacto',
    quoteLink: 'Solicitar presupuesto',
    sections: [
      {
        id: 'legal-notice',
        title: 'Aviso legal',
        blocks: [
          {
            id: 'scope',
            title: 'Objeto y ámbito de aplicación',
            body: 'Estas condiciones describen el acceso y uso del sitio web, sus contenidos y sus funcionalidades. El acceso implica utilizarlo de forma responsable y conforme a la normativa aplicable.',
            points: [
              'Una empresa deberá identificar aquí la actividad y el alcance de los contenidos o servicios que realmente ofrece.',
            ],
          },
          {
            id: 'owner',
            title: 'Identificación del titular',
            body: 'La información identificativa que exige la normativa deberá figurar en este apartado cuando el sitio se utilice en una actividad empresarial.',
            points: [
              'La adaptación deberá incorporar la identidad y los datos de contacto del titular, domicilio, datos registrales y fiscales cuando resulten exigibles. Este sitio no publica esos datos porque no se han verificado.',
            ],
          },
          {
            id: 'use',
            title: 'Acceso y utilización',
            body: 'La persona usuaria se compromete a utilizar el sitio de forma lícita, respetuosa y compatible con su funcionamiento.',
            points: [
              'No se debe interferir en la seguridad, disponibilidad o integridad del sitio.',
              'Los textos, imágenes y ejemplos no son instrucciones técnicas ni sustituyen la evaluación de un proyecto por profesionales competentes.',
            ],
          },
          {
            id: 'intellectual-property',
            title: 'Propiedad intelectual e industrial',
            body: 'Los contenidos están sujetos a los derechos de autor y demás derechos que correspondan a sus titulares. La presencia de un recurso en el sitio no concede por sí misma una licencia de reutilización.',
            points: [
              'La versión académica original fue desarrollada de forma colaborativa; sus créditos y autoría se preservan en el repositorio.',
              'Las imágenes identificadas como visualizaciones generadas mediante inteligencia artificial son ilustraciones conceptuales, no fotografías de trabajos ejecutados. No se atribuyen derechos exclusivos ni licencias no verificadas.',
            ],
          },
          {
            id: 'content-liability',
            title: 'Contenidos y responsabilidad',
            body: 'La información se ofrece con finalidad orientativa. No acredita disponibilidad de materiales, capacidad de fabricación, seguridad estructural, cumplimiento técnico ni resultados de obra.',
            points: [
              'Una empresa deberá adaptar este apartado a sus contenidos, actividad y responsabilidades efectivas.',
            ],
          },
          {
            id: 'third-party-links',
            title: 'Enlaces a terceros',
            body: 'Los enlaces externos, si se incorporan, conducen a sitios gestionados por terceros. El titular deberá identificar y revisar los enlaces que publique; su presencia no implica control sobre los contenidos ajenos.',
            points: [
              'Actualmente no se integran servicios externos de contacto, mapas o analítica en la aplicación auditada.',
            ],
          },
          {
            id: 'changes',
            title: 'Modificaciones de las condiciones',
            body: 'Las condiciones pueden actualizarse para reflejar cambios en el sitio o en las obligaciones aplicables. La versión vigente deberá estar accesible e indicar, cuando proceda, su fecha de actualización.',
            points: [],
          },
          {
            id: 'governing-law',
            title: 'Legislación aplicable',
            body: 'La normativa y jurisdicción aplicables deben determinarse según la identidad del titular, la actividad y las personas a quienes se dirige el sitio.',
            points: [
              'No se selecciona una jurisdicción ni se formula una cláusula específica en este texto ilustrativo.',
            ],
          },
        ],
      },
      {
        id: 'privacy',
        title: 'Política de privacidad',
        blocks: [
          {
            id: 'controller',
            title: 'Responsable del tratamiento',
            body: 'En el código actual no se ha identificado una entidad empresarial que reciba solicitudes. En una web operativa, este apartado debe identificar al responsable del tratamiento y facilitar la información de contacto exigible.',
            points: [
              'No se atribuye aquí esa función a una persona o empresa no verificada.',
            ],
          },
          {
            id: 'principles',
            title: 'Principios de protección de datos',
            body: 'Una política aplicable debe explicar cómo se aplican los principios de licitud, transparencia, finalidad, minimización, exactitud, conservación limitada, seguridad y responsabilidad proactiva a los tratamientos reales.',
            points: [
              'La inclusión de estos principios como estructura no acredita por sí sola el cumplimiento de una organización.',
            ],
          },
          {
            id: 'purposes',
            title: 'Finalidades y bases jurídicas',
            body: 'La aplicación permite introducir respuestas y datos de contacto ficticios en un configurador interactivo. Permanecen temporalmente en la memoria de la página y el adaptador local devuelve un resultado simulado: no transmite ni registra la solicitud. No se ha identificado en esta aplicación un tratamiento empresarial de esos datos.',
            points: [
              'En una actividad real, cada finalidad, categoría de datos y base jurídica tendría que describirse según el tratamiento efectivamente configurado; no se presuponen bases jurídicas en este texto.',
            ],
          },
          {
            id: 'retention',
            title: 'Conservación',
            body: 'Los datos del configurador no se guardan en almacenamiento persistente de la aplicación y se eliminan al reiniciar o completar el flujo. Al cambiar de página, la isla interactiva se desmonta; algunos navegadores pueden restaurar temporalmente el estado de una página desde su caché de navegación.',
            points: [
              'Los plazos de conservación de una empresa real dependerían de cada finalidad y deberán determinarse antes de publicar una política aplicable.',
            ],
          },
          {
            id: 'recipients',
            title: 'Destinatarios y comunicaciones',
            body: 'El adaptador del configurador no comunica los datos a terceros. La navegación sí solicita al servidor que aloja el sitio los documentos y recursos necesarios.',
            points: [
              'El proveedor futuro, sus registros técnicos, ubicación y posibles subencargados no se han verificado; no se hacen afirmaciones sobre esos tratamientos.',
            ],
          },
          {
            id: 'user-rights',
            title: 'Derechos de las personas usuarias',
            body: 'La información sobre derechos y cómo ejercerlos debe adaptarse a los tratamientos y a la identidad del responsable reales.',
            points: [
              'Esta aplicación no ofrece un canal empresarial para recibir solicitudes de derechos. Una versión operativa deberá publicar un contacto adecuado y explicar los mecanismos aplicables.',
            ],
          },
          {
            id: 'security',
            title: 'Seguridad de la información',
            body: 'La aplicación mantiene las respuestas del configurador en memoria y no incorpora un backend de solicitudes. Las medidas de seguridad de una actividad real deben describirse de forma proporcionada y verificable, sin revelar detalles que comprometan sistemas.',
            points: [
              'La infraestructura y configuración del alojamiento futuro quedan fuera de esta comprobación local.',
            ],
          },
          {
            id: 'policy-updates',
            title: 'Actualización de la política',
            body: 'La política deberá revisarse cuando cambien los tratamientos, funcionalidades, proveedores o requisitos aplicables. La fecha y el contenido de cada versión deberán mantenerse actualizados por el titular.',
            points: [],
          },
        ],
      },
      {
        id: 'storage',
        title: 'Cookies y almacenamiento local',
        blocks: [
          {
            id: 'theme-preference',
            title: 'Preferencia visual',
            body: 'La aplicación guarda en localStorage únicamente la preferencia visual del tema (sistema, claro u oscuro), bajo la clave `jobie-theme-preference`. Si el almacenamiento no está disponible, utiliza la preferencia del sistema.',
            points: [
              'El código auditado no utiliza cookies, sessionStorage ni IndexedDB.',
            ],
          },
          {
            id: 'analytics',
            title: 'Analítica y publicidad',
            body: 'En el código auditado no se encontraron rastreadores publicitarios ni herramientas de analítica no autorizadas. Las fuentes y recursos gráficos de la aplicación se sirven localmente.',
            points: [
              'Este alcance describe el código revisado; no permite anticipar prácticas del navegador, sistema operativo o alojamiento futuro.',
            ],
          },
          {
            id: 'configurator',
            title: 'Configurador de presupuestos',
            body: 'Las respuestas del configurador se mantienen en memoria durante la navegación por sus pasos. El adaptador de prueba no realiza peticiones de red, no calcula precios y no envía solicitudes reales. Se recomienda no introducir datos personales reales.',
            points: [
              'La preferencia del tema es el único dato que la aplicación guarda de forma persistente en el navegador.',
            ],
          },
        ],
      },
      {
        id: 'resources',
        title: 'Contenidos y recursos gráficos',
        blocks: [
          {
            id: 'ai-visualisations',
            title: 'Visualizaciones generadas mediante inteligencia artificial',
            body: 'Algunas imágenes del portfolio son visualizaciones conceptuales generadas mediante ChatGPT Image Generation para ilustrar propuestas de diseño. No representan obras ejecutadas ni evidencias de proyectos reales.',
            points: [
              'Su procedencia está documentada en el repositorio. Las condiciones de uso y los derechos aplicables deben verificarse antes de una publicación empresarial.',
            ],
          },
          {
            id: 'authorship',
            title: 'Autoría y atribuciones',
            body: 'La evolución profesional conserva la historia y los créditos de la versión académica colaborativa. Los derechos y permisos de cada recurso deben determinarse conforme a su procedencia; este texto no atribuye titularidad exclusiva ni inventa licencias.',
            points: [
              'Las licencias de las tipografías locales se conservan junto a los recursos correspondientes.',
            ],
          },
        ],
      },
    ],
  },
  gl: {
    eyebrow: 'Información e condicións',
    title: 'Información legal e privacidade',
    lead: 'Consulta as condicións de uso e a información sobre privacidade, almacenamento e recursos deste sitio.',
    notice:
      'Os textos legais deste sitio teñen carácter ilustrativo. Para o seu uso nunha actividade empresarial real, deberán adaptarse ás circunstancias da empresa e contar coa correspondente revisión xurídica profesional.',
    contents: 'Contido desta páxina',
    contactLink: 'Contacto',
    quoteLink: 'Solicitar orzamento',
    sections: [
      {
        id: 'legal-notice',
        title: 'Aviso legal',
        blocks: [
          {
            id: 'scope',
            title: 'Obxecto e ámbito de aplicación',
            body: 'Estas condicións describen o acceso e uso do sitio web, os seus contidos e funcionalidades. O acceso implica utilizalo de forma responsable e conforme á normativa aplicable.',
            points: [
              'Unha empresa deberá identificar aquí a actividade e o alcance dos contidos ou servizos que realmente ofrece.',
            ],
          },
          {
            id: 'owner',
            title: 'Identificación da persoa titular',
            body: 'A información identificativa esixida pola normativa deberá figurar neste apartado cando o sitio se utilice nunha actividade empresarial.',
            points: [
              'A adaptación deberá incluír a identidade e os datos de contacto da persoa titular, domicilio e datos rexistrais e fiscais cando sexan esixibles. Este sitio non publica eses datos porque non se verificaron.',
            ],
          },
          {
            id: 'use',
            title: 'Acceso e utilización',
            body: 'A persoa usuaria comprométese a utilizar o sitio de xeito lícito, respectuoso e compatible co seu funcionamento.',
            points: [
              'Non se debe interferir na seguridade, dispoñibilidade ou integridade do sitio.',
              'Os textos, imaxes e exemplos non son instrucións técnicas nin substitúen a avaliación dun proxecto por profesionais competentes.',
            ],
          },
          {
            id: 'intellectual-property',
            title: 'Propiedade intelectual e industrial',
            body: 'Os contidos están suxeitos aos dereitos de autor e demais dereitos que correspondan ás súas persoas titulares. A presenza dun recurso no sitio non concede por si soa unha licenza de reutilización.',
            points: [
              'A versión académica orixinal desenvolveuse de forma colaborativa; os seus créditos e autoría consérvanse no repositorio.',
              'As imaxes identificadas como visualizacións xeradas mediante intelixencia artificial son ilustracións conceptuais, non fotografías de traballos executados. Non se atribúen dereitos exclusivos nin licenzas non verificadas.',
            ],
          },
          {
            id: 'content-liability',
            title: 'Contidos e responsabilidade',
            body: 'A información ofrécese con finalidade orientativa. Non acredita dispoñibilidade de materiais, capacidade de fabricación, seguridade estrutural, cumprimento técnico nin resultados de obra.',
            points: [
              'Unha empresa deberá adaptar este apartado aos seus contidos, actividade e responsabilidades efectivas.',
            ],
          },
          {
            id: 'third-party-links',
            title: 'Ligazóns a terceiros',
            body: 'As ligazóns externas, se se incorporan, conducen a sitios xestionados por terceiros. A persoa titular deberá identificar e revisar as ligazóns que publique; a súa presenza non implica control sobre contidos alleos.',
            points: [
              'Actualmente non se integran servizos externos de contacto, mapas ou analítica na aplicación auditada.',
            ],
          },
          {
            id: 'changes',
            title: 'Modificación das condicións',
            body: 'As condicións poden actualizarse para reflectir cambios no sitio ou nas obrigas aplicables. A versión vixente deberá estar accesible e indicar, cando proceda, a súa data de actualización.',
            points: [],
          },
          {
            id: 'governing-law',
            title: 'Lexislación aplicable',
            body: 'A normativa e xurisdición aplicables deben determinarse segundo a identidade da persoa titular, a actividade e as persoas ás que se dirixe o sitio.',
            points: [
              'Este texto ilustrativo non selecciona unha xurisdición nin formula unha cláusula específica.',
            ],
          },
        ],
      },
      {
        id: 'privacy',
        title: 'Política de privacidade',
        blocks: [
          {
            id: 'controller',
            title: 'Responsable do tratamento',
            body: 'No código actual non se identificou unha entidade empresarial que reciba solicitudes. Nun sitio operativo, este apartado debe identificar a persoa responsable do tratamento e facilitar a información de contacto esixible.',
            points: [
              'Non se atribúe aquí esa función a unha persoa ou empresa non verificada.',
            ],
          },
          {
            id: 'principles',
            title: 'Principios de protección de datos',
            body: 'Unha política aplicable debe explicar como se aplican os principios de licitude, transparencia, finalidade, minimización, exactitude, conservación limitada, seguridade e responsabilidade proactiva aos tratamentos reais.',
            points: [
              'Incluír estes principios como estrutura non acredita por si só o cumprimento dunha organización.',
            ],
          },
          {
            id: 'purposes',
            title: 'Finalidades e bases xurídicas',
            body: 'A aplicación permite introducir respostas e datos de contacto ficticios nun configurador interactivo. Permanecen temporalmente na memoria da páxina e o adaptador local devolve un resultado simulado: non transmite nin rexistra a solicitude. Non se identificou nesta aplicación un tratamento empresarial deses datos.',
            points: [
              'Nunha actividade real, cada finalidade, categoría de datos e base xurídica describiríase segundo o tratamento configurado; aquí non se presupoñen bases xurídicas.',
            ],
          },
          {
            id: 'retention',
            title: 'Conservación',
            body: 'Os datos do configurador non se gardan no almacenamento persistente da aplicación e elimínanse ao reiniciar ou completar o fluxo. Ao cambiar de páxina, a illa interactiva desmóntase; algúns navegadores poden restaurar temporalmente o estado dunha páxina desde a súa caché de navegación.',
            points: [
              'Os prazos de conservación dunha empresa dependerían de cada finalidade e deberán determinarse antes de publicar unha política aplicable.',
            ],
          },
          {
            id: 'recipients',
            title: 'Destinatarios e comunicacións',
            body: 'O adaptador do configurador non comunica os datos a terceiros. A navegación si solicita ao servidor que aloxa o sitio os documentos e recursos necesarios.',
            points: [
              'O futuro provedor, os seus rexistros técnicos, localización e posibles subencargados non se verificaron; non se fan afirmacións sobre eses tratamentos.',
            ],
          },
          {
            id: 'user-rights',
            title: 'Dereitos das persoas usuarias',
            body: 'A información sobre dereitos e como exercelos debe adaptarse aos tratamentos e á identidade da persoa responsable reais.',
            points: [
              'Esta aplicación non ofrece unha canle empresarial para recibir solicitudes de dereitos. Unha versión operativa deberá publicar un contacto axeitado e explicar os mecanismos aplicables.',
            ],
          },
          {
            id: 'security',
            title: 'Seguridade da información',
            body: 'A aplicación mantén as respostas do configurador en memoria e non incorpora un backend de solicitudes. As medidas de seguridade dunha actividade real deben describirse de forma proporcionada e verificable.',
            points: [
              'A infraestrutura e configuración do futuro aloxamento quedan fóra desta comprobación local.',
            ],
          },
          {
            id: 'policy-updates',
            title: 'Actualización da política',
            body: 'A política deberá revisarse cando cambien os tratamentos, funcionalidades, provedores ou requisitos aplicables. A persoa titular deberá manter actualizadas a data e cada versión.',
            points: [],
          },
        ],
      },
      {
        id: 'storage',
        title: 'Cookies e almacenamento local',
        blocks: [
          {
            id: 'theme-preference',
            title: 'Preferencia visual',
            body: 'A aplicación garda en localStorage unicamente a preferencia visual do tema (sistema, claro ou escuro), baixo a clave `jobie-theme-preference`. Se o almacenamento non está dispoñible, utiliza a preferencia do sistema.',
            points: [
              'O código auditado non utiliza cookies, sessionStorage nin IndexedDB.',
            ],
          },
          {
            id: 'analytics',
            title: 'Analítica e publicidade',
            body: 'No código auditado non se atoparon rastrexadores publicitarios nin ferramentas de analítica non autorizadas. As fontes e recursos gráficos sérvense localmente.',
            points: [
              'Este alcance describe o código revisado; non permite anticipar prácticas do navegador, sistema operativo ou futuro aloxamento.',
            ],
          },
          {
            id: 'configurator',
            title: 'Configurador de orzamentos',
            body: 'As respostas mantéñense en memoria durante a navegación polos pasos. O adaptador de proba non realiza peticións de rede, non calcula prezos nin envía solicitudes reais. Recoméndase non introducir datos persoais reais.',
            points: [
              'A preferencia do tema é o único dato que a aplicación garda de forma persistente no navegador.',
            ],
          },
        ],
      },
      {
        id: 'resources',
        title: 'Contidos e recursos gráficos',
        blocks: [
          {
            id: 'ai-visualisations',
            title: 'Visualizacións xeradas mediante intelixencia artificial',
            body: 'Algunhas imaxes do portfolio son visualizacións conceptuais xeradas mediante ChatGPT Image Generation para ilustrar propostas de deseño. Non representan obras executadas nin evidencias de proxectos reais.',
            points: [
              'A súa procedencia está documentada no repositorio. As condicións de uso e os dereitos aplicables deben verificarse antes dunha publicación empresarial.',
            ],
          },
          {
            id: 'authorship',
            title: 'Autoría e atribucións',
            body: 'A evolución profesional conserva a historia e os créditos da versión académica colaborativa. Os dereitos e permisos de cada recurso deben determinarse segundo a súa procedencia; este texto non atribúe titularidade exclusiva nin inventa licenzas.',
            points: [
              'As licenzas das tipografías locais consérvanse xunto aos recursos correspondentes.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Information and terms',
    title: 'Legal information and privacy',
    lead: 'Review the terms of use and information about privacy, storage, and the resources used on this website.',
    notice:
      'The legal texts on this website are illustrative. Before use in a real business activity, they must be adapted to the company’s circumstances and receive an appropriate professional legal review.',
    contents: 'On this page',
    contactLink: 'Contact',
    quoteLink: 'Request a quote',
    sections: [
      {
        id: 'legal-notice',
        title: 'Legal notice',
        blocks: [
          {
            id: 'scope',
            title: 'Purpose and scope',
            body: 'These terms describe access to and use of the website, its content, and its features. Visitors are expected to use it responsibly and in accordance with applicable law.',
            points: [
              'A business should identify here the activity and scope of the content or services it actually provides.',
            ],
          },
          {
            id: 'owner',
            title: 'Website owner identification',
            body: 'Information required by law to identify the owner should appear here when the website is used for a business activity.',
            points: [
              'The tailored version should include the owner’s identity and contact details, registered address, and registration or tax details where required. This site does not publish unverified details.',
            ],
          },
          {
            id: 'use',
            title: 'Access and use',
            body: 'Visitors agree to use the website lawfully, respectfully, and in a way that does not interfere with its operation.',
            points: [
              'Do not interfere with the website’s security, availability, or integrity.',
              'Texts, images, and examples are not technical instructions and do not replace assessment by qualified professionals.',
            ],
          },
          {
            id: 'intellectual-property',
            title: 'Intellectual and industrial property',
            body: 'Content is subject to copyright and other rights held by its respective owners. The presence of an asset on this website does not, by itself, grant a licence to reuse it.',
            points: [
              'The original academic version was developed collaboratively; its credits and authorship are preserved in the repository.',
              'Images identified as AI-generated visualisations are conceptual illustrations, not photographs of completed work. No unverified exclusive rights or licences are claimed.',
            ],
          },
          {
            id: 'content-liability',
            title: 'Content and liability',
            body: 'Information is provided for general guidance. It does not confirm material availability, manufacturing capacity, structural safety, technical compliance, or completed work.',
            points: [
              'A business must tailor this section to its actual content, activity, and responsibilities.',
            ],
          },
          {
            id: 'third-party-links',
            title: 'Third-party links',
            body: 'External links, if added, lead to websites operated by third parties. The owner should identify and review published links; their presence does not imply control over external content.',
            points: [
              'The audited application currently has no external contact, mapping, or analytics integrations.',
            ],
          },
          {
            id: 'changes',
            title: 'Changes to these terms',
            body: 'Terms may be updated to reflect changes to the website or applicable requirements. The current version should remain accessible and, where appropriate, show its revision date.',
            points: [],
          },
          {
            id: 'governing-law',
            title: 'Applicable law',
            body: 'Applicable law and jurisdiction must be determined based on the owner’s identity, activity, and intended audience.',
            points: [
              'This illustrative text does not select a jurisdiction or provide a specific governing-law clause.',
            ],
          },
        ],
      },
      {
        id: 'privacy',
        title: 'Privacy policy',
        blocks: [
          {
            id: 'controller',
            title: 'Data controller',
            body: 'The current code does not identify a business entity receiving requests. An operating website should identify its data controller and provide the required contact information here.',
            points: [
              'No unverified person or company is assigned that role in this text.',
            ],
          },
          {
            id: 'principles',
            title: 'Data protection principles',
            body: 'An applicable policy should explain how lawfulness, transparency, purpose limitation, data minimisation, accuracy, storage limitation, security, and accountability apply to actual processing.',
            points: [
              'Including these principles as a structure does not, by itself, establish an organisation’s compliance.',
            ],
          },
          {
            id: 'purposes',
            title: 'Purposes and legal bases',
            body: 'The application lets visitors enter answers and fictional contact details in an interactive configurator. They remain temporarily in page memory, and the local adapter returns a simulated result: it neither transmits nor records the request. No business processing of those entries was identified in this application.',
            points: [
              'For a real business, each purpose, data category, and legal basis must reflect the processing actually configured; none is assumed here.',
            ],
          },
          {
            id: 'retention',
            title: 'Retention',
            body: 'Configurator entries are not saved to persistent application storage and are cleared when the flow is reset or completed. Navigating away unmounts the interactive island; some browsers may temporarily restore a previous page state from their navigation cache.',
            points: [
              'Retention periods for a real business depend on each purpose and must be determined before an applicable policy is published.',
            ],
          },
          {
            id: 'recipients',
            title: 'Recipients and disclosures',
            body: 'The configurator adapter does not disclose entries to third parties. Browsing does request the documents and assets needed from the server hosting the site.',
            points: [
              'The future provider, its technical logs, location, and potential subprocessors have not been verified; no claims are made about that processing.',
            ],
          },
          {
            id: 'user-rights',
            title: 'User rights',
            body: 'Information about rights and how to exercise them must be tailored to the actual processing and identity of the responsible controller.',
            points: [
              'This application provides no business channel for rights requests. An operating version should publish an appropriate contact and explain the applicable process.',
            ],
          },
          {
            id: 'security',
            title: 'Information security',
            body: 'The application keeps configurator answers in memory and has no request backend. Security measures for a real business should be described proportionately and in a verifiable way, without exposing details that could compromise systems.',
            points: [
              'The future hosting infrastructure and configuration are outside this local review.',
            ],
          },
          {
            id: 'policy-updates',
            title: 'Policy updates',
            body: 'The policy should be reviewed when processing, features, providers, or applicable requirements change. The owner should keep the date and each version current.',
            points: [],
          },
        ],
      },
      {
        id: 'storage',
        title: 'Cookies and local storage',
        blocks: [
          {
            id: 'theme-preference',
            title: 'Visual preference',
            body: 'The application stores only the visual theme preference (system, light, or dark) in localStorage under the `jobie-theme-preference` key. If storage is unavailable, it follows the system preference.',
            points: [
              'The audited code does not use cookies, sessionStorage, or IndexedDB.',
            ],
          },
          {
            id: 'analytics',
            title: 'Analytics and advertising',
            body: 'No advertising trackers or unauthorised analytics tools were found in the audited code. Fonts and visual assets are served locally.',
            points: [
              'This describes the reviewed code and does not predict practices of the browser, operating system, or future host.',
            ],
          },
          {
            id: 'configurator',
            title: 'Quote configurator',
            body: 'Answers remain in memory while visitors move through the steps. The test adapter makes no network requests, calculates no prices, and sends no real requests. Visitors are advised not to enter real personal information.',
            points: [
              'The theme preference is the only information the application persistently stores in the browser.',
            ],
          },
        ],
      },
      {
        id: 'resources',
        title: 'Content and visual resources',
        blocks: [
          {
            id: 'ai-visualisations',
            title: 'AI-generated visualisations',
            body: 'Some portfolio images are conceptual visualisations generated with ChatGPT Image Generation to illustrate design proposals. They do not depict completed work or provide evidence of real projects.',
            points: [
              'Their provenance is documented in the repository. Applicable usage terms and rights must be verified before business publication.',
            ],
          },
          {
            id: 'authorship',
            title: 'Authorship and credits',
            body: 'The professional evolution preserves the history and credits of the collaborative academic version. Rights and permissions for each resource must be established from its provenance; this text claims no exclusive ownership or unverified licence.',
            points: [
              'Licences for local typefaces are kept with the corresponding assets.',
            ],
          },
        ],
      },
    ],
  },
} as const;

export function getLegalCopy(locale: Locale) {
  return legalCopy[locale];
}

export function getLegalCopySource() {
  return legalCopy.es;
}
