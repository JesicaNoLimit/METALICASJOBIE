export const locales = ['es', 'gl', 'en'] as const;
export type Locale = (typeof locales)[number];

export const dictionaries = {
  es: {
    brand: 'METÁLICAS JOBIE · proyecto demostrativo',
    name: 'METÁLICAS JOBIE',
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      services: 'Servicios',
      work: 'Proyectos',
      contact: 'Contacto',
      quote: 'Solicitar presupuesto',
      legal: 'Información legal',
    },
    menu: 'Menú',
    closeMenu: 'Cerrar menú',
    theme: {
      label: 'Tema',
      system: 'Sistema',
      light: 'Claro',
      dark: 'Oscuro',
      noScript: 'Se utiliza la preferencia de apariencia del sistema.',
    },
    language: 'Idioma',
    languageFallback: 'Navegación por locale sin JavaScript',
    mainNav: 'Navegación principal',
    skip: 'Saltar al contenido',
    demo: 'Proyecto ficticio de demostración. No representa una empresa operativa.',
    heading: 'Fundamentos de diseño',
    body: 'Una base editorial e industrial para una futura web de demostración.',
    action: 'Ver tokens de interfaz',
    footer: 'Proyecto individual en evolución; contenido demostrativo.',
    placeholder: 'Sección pendiente de desarrollo',
    placeholderBody:
      'Esta página forma parte de la estructura de METÁLICAS JOBIE 2.0. El contenido se incorporará en una fase posterior y no representa servicios, clientes o actividad empresarial real.',
    pending: 'Página en desarrollo',
    fallback:
      'No hay una página equivalente disponible en ese idioma. Se abrirá su página de inicio.',
    backHome: 'Volver al inicio',
    notFoundTitle: 'No encontramos esta página',
    notFoundBody:
      'La dirección puede haber cambiado o no existir. Puedes volver al inicio o visitar una sección principal.',
    pageTitles: {
      home: 'Inicio',
      about: 'Nosotros',
      services: 'Servicios',
      portfolio: 'Proyectos',
      quote: 'Presupuesto',
      contact: 'Contacto',
      legal: 'Información legal',
    },
    pageDescriptions: {
      home: 'Damos forma al metal: una identidad industrial contemporánea para un proyecto demostrativo.',
      about:
        'Página demostrativa de información sobre el proyecto METÁLICAS JOBIE.',
      services:
        'Estructura demostrativa de servicios, pendiente de contenido verificado.',
      portfolio:
        'Seis conceptos de diseño metálico claramente identificados como propuestas demostrativas.',
      quote:
        'Página demostrativa de solicitud de presupuesto. No se envían datos.',
      contact:
        'Información de contacto pendiente de aprobación; no hay canales empresariales publicados.',
      legal:
        'Información legal demostrativa pendiente de revisión profesional.',
    },
    home: {
      heroEyebrow: 'DISEÑO · PRECISIÓN · FABRICACIÓN',
      headline: 'Damos forma al',
      headlineAccent: 'metal.',
      heroBody:
        'Soluciones metálicas que unen funcionalidad, resistencia y diseño.',
      heroAlt:
        'Visualización conceptual de una unión geométrica de perfiles metálicos.',
      conceptLabel: 'Visualización conceptual',
      scrollLabel: 'Desplazarse para explorar',
      introEyebrow: 'Una idea en cada línea',
      introTitle: 'Precisión en cada detalle. Carácter en cada estructura.',
      introBody:
        'METÁLICAS JOBIE es un proyecto ficticio que explora cómo presentar el diseño y la fabricación metálica desde una mirada contemporánea. Este sitio muestra una dirección visual y una experiencia digital en desarrollo; no ofrece servicios reales.',
      values: [
        { id: 'design', label: 'Diseño' },
        { id: 'resistance', label: 'Resistencia' },
        { id: 'function', label: 'Funcionalidad' },
        { id: 'precision', label: 'Precisión' },
        { id: 'custom', label: 'Personalización' },
      ],
      servicesEyebrow: 'Áreas de exploración',
      servicesTitle: 'El metal, en todas sus formas.',
      servicesBody:
        'Categorías conceptuales inspiradas en las áreas del proyecto académico. Su presencia no implica actividad empresarial real.',
      serviceLink: 'Explorar servicios',
      serviceVisualAlt: 'Visualización conceptual para',
      portfolioEyebrow: 'Portfolio',
      portfolioTitle: 'Cada proyecto empieza con una posibilidad.',
      portfolioBody:
        'Una colección de visualizaciones conceptuales para explorar forma, material y espacio. No representa obras ni proyectos ejecutados.',
      portfolioEmptyTitle: 'Un espacio para lo que viene.',
      portfolioEmptyBody: 'No hay proyectos autorizados para publicar todavía.',
      portfolioStatus: 'Portfolio en preparación',
      portfolioVisualAlt:
        'Composición gráfica abstracta y conceptual, no representa una obra realizada.',
      processEyebrow: 'Un recorrido previsto',
      processTitle: 'De la idea al siguiente paso.',
      processBody:
        'Este es el recorrido previsto para la experiencia de solicitud demostrativa. No supone una prestación real de servicios.',
      processSteps: [
        { number: '01', title: 'Cuéntanos tu idea.' },
        { number: '02', title: 'Define las necesidades.' },
        { number: '03', title: 'Revisa tu solicitud.' },
        { number: '04', title: 'Solicita presupuesto.' },
      ],
      ctaEyebrow: 'Tu próximo paso',
      ctaTitle: 'Tu idea. Nuestra materia prima.',
      ctaBody:
        'Explora el asistente de presupuestos demostrativo para definir las características de un proyecto. La experiencia todavía no transmite datos.',
      ctaButton: 'Comenzar mi proyecto',
      demoNotice:
        'Proyecto ficticio de demostración · No representa una empresa operativa.',
    },
    aboutPage: {
      eyebrow: 'Una identidad en construcción',
      title: 'Materia, forma y propósito.',
      lead: 'METÁLICAS JOBIE es un proyecto ficticio que explora una manera contemporánea de contar el diseño y la fabricación metálica.',
      heroAlt:
        'Composición conceptual de muestras de perfiles y acabados metálicos.',
      philosophyLabel: 'Nuestra filosofía',
      philosophyTitle: 'La precisión también se diseña.',
      philosophyBody:
        'Imaginamos cada pieza desde la relación entre forma y uso. El metal aporta estructura y presencia; el diseño ayuda a ordenar las decisiones para que cada elemento tenga una razón dentro del conjunto. Esta página expresa una intención de proyecto, no una actividad empresarial en curso.',
      valuesLabel: 'Principios de diseño',
      valuesTitle: 'Seis ideas para pensar cada detalle.',
      values: [
        {
          id: 'precision',
          title: 'Precisión',
          body: 'Proporciones y uniones pensadas con cuidado.',
        },
        {
          id: 'resistance',
          title: 'Resistencia',
          body: 'Material y forma considerados desde su función conceptual.',
        },
        {
          id: 'design',
          title: 'Diseño',
          body: 'Geometría clara al servicio de una idea.',
        },
        {
          id: 'function',
          title: 'Funcionalidad',
          body: 'Cada decisión visual parte de un uso previsto.',
        },
        {
          id: 'customization',
          title: 'Personalización',
          body: 'Una propuesta conceptual que puede adaptarse a cada contexto.',
        },
        {
          id: 'detail',
          title: 'Atención al detalle',
          body: 'Encuentros, bordes y acabados forman parte del lenguaje.',
        },
      ],
      materialsLabel: 'Materia y posibilidades',
      materialsTitle: 'Materiales con carácter propio.',
      materialsBody:
        'Acero, hierro, acero inoxidable y aluminio ofrecen distintas cualidades visuales y posibilidades de diseño. Su mención es informativa y conceptual; no confirma disponibilidad, procesos, instalaciones ni capacidades productivas de una empresa.',
      materials: [
        {
          id: 'steel',
          title: 'Acero',
          body: 'Una presencia visual estructurada, con múltiples acabados posibles.',
        },
        {
          id: 'iron',
          title: 'Hierro',
          body: 'Un material asociado a líneas contundentes y expresivas.',
        },
        {
          id: 'stainless',
          title: 'Acero inoxidable',
          body: 'Una superficie de lectura limpia y contemporánea.',
        },
        {
          id: 'aluminium',
          title: 'Aluminio',
          body: 'Ligereza visual para composiciones de perfil definido.',
        },
      ],
      processLabel: 'Un proceso previsto',
      processTitle: 'De una idea a una solicitud clara.',
      processBody:
        'La experiencia de demostración propone escuchar una idea, concretar necesidades, revisar la solicitud y preparar un resumen. No supone fabricación ni prestación real de servicios.',
      ctaTitle: 'Explora las posibilidades del proyecto.',
      ctaBody:
        'Consulta las áreas conceptuales o recorre el asistente de presupuesto de demostración, que todavía no transmite datos.',
      servicesLink: 'Ver áreas de servicio',
      quoteLink: 'Explorar presupuesto',
    },
    servicePage: {
      eyebrow: 'Área conceptual',
      summaryLabel: 'En pocas palabras',
      descriptionLabel: 'Enfoque',
      applicationsLabel: 'Aplicaciones conceptuales',
      materialsLabel: 'Materiales posibles',
      customizationsLabel: 'Opciones de personalización',
      relatedLabel: 'Otras áreas',
      breadcrumb: 'Ruta de navegación',
      demoNotice:
        'Contenido conceptual de un proyecto ficticio. No constituye una oferta ni describe servicios reales disponibles.',
      quoteAction: 'Preparar una solicitud de demostración',
      allServices: 'Volver a Servicios',
      aboutLink: 'Conocer el enfoque',
      indexTitle: 'Áreas de exploración',
      indexLead:
        'Cuatro categorías conceptuales describen el alcance editorial de este proyecto. No representan un catálogo de servicios operativos.',
      indexCta: 'Explorar esta área',
      indexHeroAlt:
        'Muestras conceptuales de perfiles, placas y acabados metálicos.',
    },
    portfolioPage: {
      eyebrow: 'Colección conceptual',
      title: 'Metal, forma y posibilidad.',
      lead: 'Seis ejercicios de diseño para explorar geometrías, materiales y usos posibles. Ninguno representa una obra realizada.',
      notice:
        'Proyectos conceptuales · Ilustraciones demostrativas, no trabajos ejecutados.',
      filters: 'Filtrar conceptos por categoría',
      all: 'Todos',
      countOne: '{count} proyecto',
      countMany: '{count} proyectos',
      emptyTitle: 'No hay conceptos en esta categoría.',
      emptyBody: 'Prueba otra categoría o restablece el filtro.',
      reset: 'Ver todos los proyectos',
      catalogEmptyTitle: 'La colección está en preparación.',
      catalogEmptyBody: 'Todavía no hay conceptos publicados en este idioma.',
      openProject: 'Ver concepto',
      materials: 'Materiales considerados',
      concept: 'Concepto demostrativo',
      quoteTitle: '¿Tienes una idea que explorar?',
      quoteBody: 'Prepara una solicitud de demostración. No se enviarán datos.',
      quoteAction: 'Explorar presupuesto',
    },
    projectPage: {
      breadcrumb: 'Ruta de navegación',
      concept: 'Concepto de diseño · No representa una obra ejecutada',
      overview: 'La propuesta',
      goals: 'Objetivos de diseño',
      applications: 'Aplicaciones posibles',
      materials: 'Materiales considerados',
      gallery: 'Explorar ilustraciones',
      openImage: 'Ampliar ilustración',
      closeGallery: 'Cerrar galería',
      imagePosition: 'Ilustración {current} de {total}',
      relatedService: 'Área relacionada',
      relatedProjects: 'Otros conceptos',
      relatedEyebrow: 'Más ideas',
      back: 'Volver a proyectos',
      quote: 'Usar como referencia para una solicitud demostrativa',
    },
    demoHeading: 'Proyecto demostrativo',
    footerLinks: 'Explorar',
    noContact: 'No se publican datos de contacto ni perfiles externos.',
    backToTop: 'Volver arriba',
    footerPrimary: 'Navegación',
    footerServices: 'Áreas conceptuales',
    footerProject:
      'Un proyecto de demostración. No representa una empresa operativa.',
  },
  gl: {
    brand: 'METÁLICAS JOBIE · proxecto demostrativo',
    name: 'METÁLICAS JOBIE',
    nav: {
      home: 'Inicio',
      about: 'Sobre nós',
      services: 'Servizos',
      work: 'Proxectos',
      contact: 'Contacto',
      quote: 'Solicitar orzamento',
      legal: 'Información legal',
    },
    menu: 'Menú',
    closeMenu: 'Pechar menú',
    theme: {
      label: 'Tema',
      system: 'Sistema',
      light: 'Claro',
      dark: 'Escuro',
      noScript: 'Utilízase a preferencia de aparencia do sistema.',
    },
    language: 'Lingua',
    languageFallback: 'Navegación por locale sen JavaScript',
    mainNav: 'Navegación principal',
    skip: 'Ir ao contido',
    demo: 'Proxecto ficticio de demostración. Non representa unha empresa operativa.',
    heading: 'Fundamentos de deseño',
    body: 'Unha base editorial e industrial para unha futura web de demostración.',
    action: 'Ver tokens da interface',
    footer: 'Proxecto individual en evolución; contido demostrativo.',
    placeholder: 'Sección pendente de desenvolvemento',
    placeholderBody:
      'Esta páxina forma parte da estrutura de METÁLICAS JOBIE 2.0. O contido incorporarase nunha fase posterior e non representa servizos, clientes ou actividade empresarial real.',
    pending: 'Páxina en desenvolvemento',
    fallback:
      'Non hai unha páxina equivalente dispoñible nese idioma. Abrirase a súa páxina de inicio.',
    backHome: 'Volver ao inicio',
    notFoundTitle: 'Non atopamos esta páxina',
    notFoundBody:
      'O enderezo pode cambiar ou non existir. Podes volver ao inicio ou visitar unha sección principal.',
    pageTitles: {
      home: 'Inicio',
      about: 'Sobre nós',
      services: 'Servizos',
      portfolio: 'Proxectos',
      quote: 'Orzamento',
      contact: 'Contacto',
      legal: 'Información legal',
    },
    pageDescriptions: {
      home: 'Dámoslle forma ao metal: unha identidade industrial contemporánea para un proxecto demostrativo.',
      about:
        'Páxina demostrativa de información sobre o proxecto METÁLICAS JOBIE.',
      services:
        'Estrutura demostrativa de servizos, pendente de contido verificado.',
      portfolio:
        'Seis conceptos de deseño metálico identificados como propostas demostrativas.',
      quote:
        'Páxina demostrativa para solicitar orzamento. Non se envían datos.',
      contact:
        'Información de contacto pendente de aprobación; non hai canles empresariais publicados.',
      legal: 'Información legal demostrativa pendente de revisión profesional.',
    },
    home: {
      heroEyebrow: 'DESEÑO · PRECISIÓN · FABRICACIÓN',
      headline: 'Dámoslle forma ao',
      headlineAccent: 'metal.',
      heroBody:
        'Solucións metálicas que unen funcionalidade, resistencia e deseño.',
      heroAlt:
        'Visualización conceptual dunha unión xeométrica de perfís metálicos.',
      conceptLabel: 'Visualización conceptual',
      scrollLabel: 'Desprazarse para explorar',
      introEyebrow: 'Unha idea en cada liña',
      introTitle: 'Precisión en cada detalle. Carácter en cada estrutura.',
      introBody:
        'METÁLICAS JOBIE é un proxecto ficticio que explora como presentar o deseño e a fabricación metálica cunha mirada contemporánea. Este sitio mostra unha dirección visual e unha experiencia dixital en desenvolvemento; non ofrece servizos reais.',
      values: [
        { id: 'design', label: 'Deseño' },
        { id: 'resistance', label: 'Resistencia' },
        { id: 'function', label: 'Funcionalidade' },
        { id: 'precision', label: 'Precisión' },
        { id: 'custom', label: 'Personalización' },
      ],
      servicesEyebrow: 'Áreas de exploración',
      servicesTitle: 'O metal, en todas as súas formas.',
      servicesBody:
        'Categorías conceptuais inspiradas nas áreas do proxecto académico. A súa presenza non implica actividade empresarial real.',
      serviceLink: 'Explorar servizos',
      serviceVisualAlt: 'Visualización conceptual para',
      portfolioEyebrow: 'Portfolio',
      portfolioTitle: 'Cada proxecto comeza cunha posibilidade.',
      portfolioBody:
        'Unha colección de visualizacións conceptuais para explorar forma, material e espazo. Non representa obras nin proxectos executados.',
      portfolioEmptyTitle: 'Un espazo para o que virá.',
      portfolioEmptyBody: 'Aínda non hai proxectos autorizados para publicar.',
      portfolioStatus: 'Portfolio en preparación',
      portfolioVisualAlt:
        'Composición gráfica abstracta e conceptual, non representa unha obra realizada.',
      processEyebrow: 'Un percorrido previsto',
      processTitle: 'Da idea ao seguinte paso.',
      processBody:
        'Este é o percorrido previsto para a experiencia de solicitude demostrativa. Non supón a prestación real de servizos.',
      processSteps: [
        { number: '01', title: 'Cóntanos a túa idea.' },
        { number: '02', title: 'Define as necesidades.' },
        { number: '03', title: 'Revisa a solicitude.' },
        { number: '04', title: 'Solicita orzamento.' },
      ],
      ctaEyebrow: 'O seguinte paso',
      ctaTitle: 'A túa idea. A nosa materia prima.',
      ctaBody:
        'Explora o asistente de orzamentos demostrativo para definir as características dun proxecto. A experiencia aínda non transmite datos.',
      ctaButton: 'Comezar o meu proxecto',
      demoNotice:
        'Proxecto ficticio de demostración · Non representa unha empresa operativa.',
    },
    aboutPage: {
      eyebrow: 'Unha identidade en construción',
      title: 'Materia, forma e propósito.',
      lead: 'METÁLICAS JOBIE é un proxecto ficticio que explora unha maneira contemporánea de contar o deseño e a fabricación metálica.',
      heroAlt:
        'Composición conceptual de mostras de perfís e acabados metálicos.',
      philosophyLabel: 'A nosa filosofía',
      philosophyTitle: 'A precisión tamén se deseña.',
      philosophyBody:
        'Imaxinamos cada peza desde a relación entre forma e uso. O metal achega estrutura e presenza; o deseño axuda a ordenar as decisións para que cada elemento teña unha razón dentro do conxunto. Esta páxina expresa unha intención de proxecto, non unha actividade empresarial en curso.',
      valuesLabel: 'Principios de deseño',
      valuesTitle: 'Seis ideas para pensar cada detalle.',
      values: [
        {
          id: 'precision',
          title: 'Precisión',
          body: 'Proporcións e unións pensadas con coidado.',
        },
        {
          id: 'resistance',
          title: 'Resistencia',
          body: 'Material e forma considerados desde a súa función conceptual.',
        },
        {
          id: 'design',
          title: 'Deseño',
          body: 'Xeometría clara ao servizo dunha idea.',
        },
        {
          id: 'function',
          title: 'Funcionalidade',
          body: 'Cada decisión visual parte dun uso previsto.',
        },
        {
          id: 'customization',
          title: 'Personalización',
          body: 'Unha proposta conceptual que pode adaptarse a cada contexto.',
        },
        {
          id: 'detail',
          title: 'Atención ao detalle',
          body: 'Encontros, bordos e acabados forman parte da linguaxe.',
        },
      ],
      materialsLabel: 'Materia e posibilidades',
      materialsTitle: 'Materiais con carácter propio.',
      materialsBody:
        'O aceiro, o ferro, o aceiro inoxidable e o aluminio ofrecen distintas calidades visuais e posibilidades de deseño. A súa mención é informativa e conceptual; non confirma dispoñibilidade, procesos, instalacións nin capacidades produtivas dunha empresa.',
      materials: [
        {
          id: 'steel',
          title: 'Aceiro',
          body: 'Unha presenza visual estruturada, con múltiples acabados posibles.',
        },
        {
          id: 'iron',
          title: 'Ferro',
          body: 'Un material asociado a liñas contundentes e expresivas.',
        },
        {
          id: 'stainless',
          title: 'Aceiro inoxidable',
          body: 'Unha superficie de lectura limpa e contemporánea.',
        },
        {
          id: 'aluminium',
          title: 'Aluminio',
          body: 'Lixeireza visual para composicións de perfil definido.',
        },
      ],
      processLabel: 'Un proceso previsto',
      processTitle: 'Dunha idea a unha solicitude clara.',
      processBody:
        'A experiencia de demostración propón escoitar unha idea, concretar necesidades, revisar a solicitude e preparar un resumo. Non supón fabricación nin prestación real de servizos.',
      ctaTitle: 'Explora as posibilidades do proxecto.',
      ctaBody:
        'Consulta as áreas conceptuais ou percorre o asistente de orzamento de demostración, que aínda non transmite datos.',
      servicesLink: 'Ver áreas de servizo',
      quoteLink: 'Explorar orzamento',
    },
    servicePage: {
      eyebrow: 'Área conceptual',
      summaryLabel: 'En poucas palabras',
      descriptionLabel: 'Enfoque',
      applicationsLabel: 'Aplicacións conceptuais',
      materialsLabel: 'Materiais posibles',
      customizationsLabel: 'Opcións de personalización',
      relatedLabel: 'Outras áreas',
      breadcrumb: 'Ruta de navegación',
      demoNotice:
        'Contido conceptual dun proxecto ficticio. Non constitúe unha oferta nin describe servizos reais dispoñibles.',
      quoteAction: 'Preparar unha solicitude de demostración',
      allServices: 'Volver a Servizos',
      aboutLink: 'Coñecer o enfoque',
      indexTitle: 'Áreas de exploración',
      indexLead:
        'Catro categorías conceptuais describen o alcance editorial deste proxecto. Non representan un catálogo de servizos operativos.',
      indexCta: 'Explorar esta área',
      indexHeroAlt:
        'Mostras conceptuais de perfís, placas e acabados metálicos.',
    },
    portfolioPage: {
      eyebrow: 'Colección conceptual',
      title: 'Metal, forma e posibilidade.',
      lead: 'Seis exercicios de deseño para explorar xeometrías, materiais e usos posibles. Ningún representa unha obra realizada.',
      notice:
        'Proxectos conceptuais · Ilustracións demostrativas, non traballos executados.',
      filters: 'Filtrar conceptos por categoría',
      all: 'Todos',
      countOne: '{count} proxecto',
      countMany: '{count} proxectos',
      emptyTitle: 'Non hai conceptos nesta categoría.',
      emptyBody: 'Proba outra categoría ou restablece o filtro.',
      reset: 'Ver todos os proxectos',
      catalogEmptyTitle: 'A colección está en preparación.',
      catalogEmptyBody: 'Aínda non hai conceptos publicados neste idioma.',
      openProject: 'Ver concepto',
      materials: 'Materiais considerados',
      concept: 'Concepto demostrativo',
      quoteTitle: 'Tes unha idea que explorar?',
      quoteBody:
        'Prepara unha solicitude de demostración. Non se enviarán datos.',
      quoteAction: 'Explorar orzamento',
    },
    projectPage: {
      breadcrumb: 'Ruta de navegación',
      concept: 'Concepto de deseño · Non representa unha obra executada',
      overview: 'A proposta',
      goals: 'Obxectivos de deseño',
      applications: 'Aplicacións posibles',
      materials: 'Materiais considerados',
      gallery: 'Explorar ilustracións',
      openImage: 'Ampliar ilustración',
      closeGallery: 'Pechar galería',
      imagePosition: 'Ilustración {current} de {total}',
      relatedService: 'Área relacionada',
      relatedProjects: 'Outros conceptos',
      relatedEyebrow: 'Máis ideas',
      back: 'Volver aos proxectos',
      quote: 'Usar como referencia para unha solicitude demostrativa',
    },
    demoHeading: 'Proxecto demostrativo',
    footerLinks: 'Explorar',
    noContact: 'Non se publican datos de contacto nin perfís externos.',
    backToTop: 'Volver arriba',
    footerPrimary: 'Navegación',
    footerServices: 'Áreas conceptuais',
    footerProject:
      'Un proxecto de demostración. Non representa unha empresa operativa.',
  },
  en: {
    brand: 'METÁLICAS JOBIE · demonstration project',
    name: 'METÁLICAS JOBIE',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      work: 'Projects',
      contact: 'Contact',
      quote: 'Request a quote',
      legal: 'Legal information',
    },
    menu: 'Menu',
    closeMenu: 'Close menu',
    theme: {
      label: 'Theme',
      system: 'System',
      light: 'Light',
      dark: 'Dark',
      noScript: 'The system appearance preference is used.',
    },
    language: 'Language',
    languageFallback: 'Locale navigation without JavaScript',
    mainNav: 'Main navigation',
    skip: 'Skip to content',
    demo: 'Fictional demonstration project. It does not represent an operating business.',
    heading: 'Design foundations',
    body: 'An editorial and industrial foundation for a future demonstration website.',
    action: 'View interface tokens',
    footer: 'Individual project in progress; demonstration content.',
    placeholder: 'Section pending development',
    placeholderBody:
      'This page is part of the METÁLICAS JOBIE 2.0 structure. Content will be added in a later phase and does not represent real services, clients, or business activity.',
    pending: 'Page in development',
    fallback:
      'There is no equivalent page in that language. Its home page will open instead.',
    backHome: 'Back to home',
    notFoundTitle: 'We could not find this page',
    notFoundBody:
      'The address may have changed or may not exist. You can return home or visit a main section.',
    pageTitles: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Projects',
      quote: 'Quote',
      contact: 'Contact',
      legal: 'Legal information',
    },
    pageDescriptions: {
      home: 'We shape metal: a contemporary industrial identity for a fictional demonstration project.',
      about: 'Demonstration information page for the METÁLICAS JOBIE project.',
      services: 'Demonstration services structure, pending verified content.',
      portfolio:
        'Six metal design concepts clearly identified as demonstration proposals.',
      quote: 'Demonstration quote request page. No data is sent.',
      contact:
        'Contact information pending approval; no business channels are published.',
      legal: 'Demonstration legal information pending professional review.',
    },
    home: {
      heroEyebrow: 'DESIGN · PRECISION · FABRICATION',
      headline: 'We shape',
      headlineAccent: 'metal.',
      heroBody:
        'Metal solutions that bring together function, strength, and design.',
      heroAlt:
        'Conceptual visualization of an architectural intersection of metal profiles.',
      conceptLabel: 'Conceptual visualization',
      scrollLabel: 'Scroll to explore',
      introEyebrow: 'An idea in every line',
      introTitle: 'Precision in every detail. Character in every structure.',
      introBody:
        'METÁLICAS JOBIE is a fictional project exploring how metal design and fabrication can be presented through a contemporary lens. This site shows a visual direction and a digital experience in progress; it does not offer real services.',
      values: [
        { id: 'design', label: 'Design' },
        { id: 'resistance', label: 'Strength' },
        { id: 'function', label: 'Function' },
        { id: 'precision', label: 'Precision' },
        { id: 'custom', label: 'Customization' },
      ],
      servicesEyebrow: 'Areas of exploration',
      servicesTitle: 'Metal, in every form.',
      servicesBody:
        'Concept categories inspired by the academic project. Their presence does not imply real business activity.',
      serviceLink: 'Explore services',
      serviceVisualAlt: 'Conceptual visualization for',
      portfolioEyebrow: 'Portfolio',
      portfolioTitle: 'Every project begins with a possibility.',
      portfolioBody:
        'A collection of conceptual visualizations exploring form, material, and space. None depict completed work or executed projects.',
      portfolioEmptyTitle: 'Space for what comes next.',
      portfolioEmptyBody: 'There are no projects approved for publication yet.',
      portfolioStatus: 'Portfolio in preparation',
      portfolioVisualAlt:
        'Abstract conceptual graphic composition; it does not depict completed work.',
      processEyebrow: 'A proposed journey',
      processTitle: 'From idea to next step.',
      processBody:
        'This is the planned flow for the demonstration request experience. It does not represent real service delivery.',
      processSteps: [
        { number: '01', title: 'Tell us about your idea.' },
        { number: '02', title: 'Define what you need.' },
        { number: '03', title: 'Review your request.' },
        { number: '04', title: 'Request a quote.' },
      ],
      ctaEyebrow: 'Your next step',
      ctaTitle: 'Your idea. Our raw material.',
      ctaBody:
        'Explore the demonstration quote assistant to define a project’s characteristics. This experience does not transmit data yet.',
      ctaButton: 'Start my project',
      demoNotice:
        'Fictional demonstration project · Not an operating business.',
    },
    aboutPage: {
      eyebrow: 'An identity in progress',
      title: 'Material, form, and purpose.',
      lead: 'METÁLICAS JOBIE is a fictional project exploring a contemporary way to present metal design and fabrication.',
      heroAlt: 'Conceptual arrangement of metal-profile and finish samples.',
      philosophyLabel: 'Our philosophy',
      philosophyTitle: 'Precision is designed, too.',
      philosophyBody:
        'We imagine each piece through the relationship between form and use. Metal brings structure and presence; design helps organize decisions so every element has a reason within the whole. This page expresses a project intention, not an operating business.',
      valuesLabel: 'Design principles',
      valuesTitle: 'Six ideas for considering every detail.',
      values: [
        {
          id: 'precision',
          title: 'Precision',
          body: 'Proportions and joints considered with care.',
        },
        {
          id: 'resistance',
          title: 'Strength',
          body: 'Material and form considered for a conceptual purpose.',
        },
        {
          id: 'design',
          title: 'Design',
          body: 'Clear geometry in service of an idea.',
        },
        {
          id: 'function',
          title: 'Function',
          body: 'Each visual choice starts with an intended use.',
        },
        {
          id: 'customization',
          title: 'Customization',
          body: 'A conceptual proposal that can adapt to its context.',
        },
        {
          id: 'detail',
          title: 'Attention to detail',
          body: 'Joints, edges, and finishes shape the visual language.',
        },
      ],
      materialsLabel: 'Material and possibility',
      materialsTitle: 'Materials with a character of their own.',
      materialsBody:
        'Steel, iron, stainless steel, and aluminium offer different visual qualities and design possibilities. This is conceptual information; it does not confirm availability, processes, facilities, or production capacity for any business.',
      materials: [
        {
          id: 'steel',
          title: 'Steel',
          body: 'A structured visual presence with varied finish possibilities.',
        },
        {
          id: 'iron',
          title: 'Iron',
          body: 'A material associated with bold, expressive lines.',
        },
        {
          id: 'stainless',
          title: 'Stainless steel',
          body: 'A clean, contemporary surface quality.',
        },
        {
          id: 'aluminium',
          title: 'Aluminium',
          body: 'Visual lightness for clearly profiled compositions.',
        },
      ],
      processLabel: 'A proposed process',
      processTitle: 'From an idea to a clear request.',
      processBody:
        'The demonstration experience proposes hearing an idea, defining needs, reviewing the request, and preparing a summary. It does not imply real fabrication or service delivery.',
      ctaTitle: 'Explore the project’s possibilities.',
      ctaBody:
        'Browse the conceptual areas or try the demonstration quote assistant, which does not transmit data yet.',
      servicesLink: 'View service areas',
      quoteLink: 'Explore the quote flow',
    },
    servicePage: {
      eyebrow: 'Concept area',
      summaryLabel: 'At a glance',
      descriptionLabel: 'Approach',
      applicationsLabel: 'Conceptual applications',
      materialsLabel: 'Possible materials',
      customizationsLabel: 'Customization options',
      relatedLabel: 'Other areas',
      breadcrumb: 'Breadcrumb',
      demoNotice:
        'Conceptual content for a fictional project. It is not an offer and does not describe real services available.',
      quoteAction: 'Prepare a demonstration request',
      allServices: 'Back to Services',
      aboutLink: 'Explore the approach',
      indexTitle: 'Areas of exploration',
      indexLead:
        'Four conceptual categories describe this project’s editorial scope. They are not an operational service catalogue.',
      indexCta: 'Explore this area',
      indexHeroAlt:
        'Conceptual samples of metal profiles, plates, and finishes.',
    },
    portfolioPage: {
      eyebrow: 'Concept collection',
      title: 'Metal, form, and possibility.',
      lead: 'Six design studies exploring geometry, materials, and possible uses. None depicts completed work.',
      notice:
        'Concept projects · Demonstration illustrations, not executed work.',
      filters: 'Filter concepts by category',
      all: 'All',
      countOne: '{count} project',
      countMany: '{count} projects',
      emptyTitle: 'No concepts in this category.',
      emptyBody: 'Try another category or reset the filter.',
      reset: 'View all projects',
      catalogEmptyTitle: 'The collection is being prepared.',
      catalogEmptyBody: 'There are no concepts published in this language yet.',
      openProject: 'View concept',
      materials: 'Materials considered',
      concept: 'Demonstration concept',
      quoteTitle: 'Have an idea to explore?',
      quoteBody: 'Prepare a demonstration request. No data will be sent.',
      quoteAction: 'Explore quote flow',
    },
    projectPage: {
      breadcrumb: 'Breadcrumb',
      concept: 'Design concept · Does not depict completed work',
      overview: 'The proposal',
      goals: 'Design goals',
      applications: 'Possible applications',
      materials: 'Materials considered',
      gallery: 'Explore illustrations',
      openImage: 'Enlarge illustration',
      closeGallery: 'Close gallery',
      imagePosition: 'Illustration {current} of {total}',
      relatedService: 'Related area',
      relatedProjects: 'Other concepts',
      relatedEyebrow: 'More ideas',
      back: 'Back to projects',
      quote: 'Use as a reference for a demonstration request',
    },
    demoHeading: 'Demonstration project',
    footerLinks: 'Explore',
    noContact: 'No contact details or external profiles are published.',
    backToTop: 'Back to top',
    footerPrimary: 'Navigation',
    footerServices: 'Concept areas',
    footerProject:
      'A demonstration project. It does not represent an operating business.',
  },
} as const;

export type TranslationKey = keyof typeof dictionaries.es;
export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
export function resolveLocale(pathname: string): Locale {
  const firstSegment = pathname.replace(/^\//, '').split('/')[0];
  return locales.includes(firstSegment as Locale)
    ? (firstSegment as Locale)
    : 'es';
}
export function translationKeyDifferences(
  source: object,
  target: object,
  prefix = '',
): string[] {
  const sourceRecord = source as Record<string, unknown>;
  const targetRecord = target as Record<string, unknown>;
  const missing: string[] = [];
  for (const [key, value] of Object.entries(sourceRecord)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (!(key in targetRecord)) missing.push(path);
    else if (
      value &&
      targetRecord[key] &&
      typeof value === 'object' &&
      typeof targetRecord[key] === 'object'
    )
      missing.push(
        ...translationKeyDifferences(value, targetRecord[key] as object, path),
      );
  }
  return missing;
}
export function localizedPath(locale: Locale, pagePath = ''): string {
  const cleanPath = pagePath.replace(/^\/+|\/+$/g, '');
  const prefix = locale === 'es' ? '' : `/${locale}`;
  return cleanPath ? `${prefix}/${cleanPath}/` : `${prefix}/` || '/';
}
export function localePathMap(pagePaths: Partial<Record<Locale, string>>) {
  return Object.fromEntries(
    locales.map((locale) => [
      locale,
      pagePaths[locale] ? localizedPath(locale, pagePaths[locale]) : undefined,
    ]),
  ) as Record<Locale, string | undefined>;
}
