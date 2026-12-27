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
      home: 'Diseño y soluciones en metal para espacios contemporáneos. Puertas, ventanas, estructuras, escaleras y fabricación a medida.',
      about:
        'Una mirada al diseño metálico: materiales, proporciones y soluciones pensadas para cada espacio.',
      services:
        'Soluciones de carpintería metálica, estructuras, escaleras y fabricación personalizada.',
      portfolio:
        'Una selección de propuestas de diseño metálico, materiales y soluciones para distintos espacios.',
      quote:
        'Define las características de tu proyecto y revisa tu solicitud paso a paso.',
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
        'Composición geométrica de perfiles metálicos en una estructura angular.',
      conceptLabel: 'Diseño metálico',
      scrollLabel: 'Desplazarse para explorar',
      introEyebrow: 'Diseño con intención',
      introTitle: 'Precisión en cada detalle. Carácter en cada estructura.',
      introBody:
        'En METÁLICAS JOBIE, el metal se entiende como materia, estructura y lenguaje. Cada propuesta busca el equilibrio entre proporción, uso y presencia arquitectónica.',
      values: [
        { id: 'design', label: 'Diseño' },
        { id: 'resistance', label: 'Resistencia' },
        { id: 'function', label: 'Funcionalidad' },
        { id: 'precision', label: 'Precisión' },
        { id: 'custom', label: 'Personalización' },
      ],
      servicesEyebrow: 'Soluciones metálicas',
      servicesTitle: 'El metal, en todas sus formas.',
      servicesBody:
        'Ideas para definir cerramientos, recorridos y estructuras con una atención especial a la forma, los materiales y los acabados.',
      serviceLink: 'Explorar servicios',
      serviceVisualAlt: 'Solución de metal para',
      portfolioEyebrow: 'Portfolio',
      portfolioTitle: 'Cada proyecto empieza con una posibilidad.',
      portfolioBody:
        'Una selección de propuestas que exploran la relación entre geometría, material y espacio.',
      portfolioEmptyTitle: 'Un espacio para lo que viene.',
      portfolioEmptyBody: 'Estamos preparando nuevas propuestas de diseño.',
      portfolioStatus: 'Colección en preparación',
      portfolioVisualAlt: 'Composición gráfica de líneas y perfiles metálicos.',
      processEyebrow: 'Cómo dar forma a una idea',
      processTitle: 'De la idea al siguiente paso.',
      processBody:
        'Un recorrido claro para definir necesidades, ordenar decisiones y preparar una solicitud de presupuesto.',
      processSteps: [
        { number: '01', title: 'Cuéntanos tu idea.' },
        { number: '02', title: 'Define las necesidades.' },
        { number: '03', title: 'Revisa tu solicitud.' },
        { number: '04', title: 'Solicita presupuesto.' },
      ],
      ctaEyebrow: 'Tu próximo paso',
      ctaTitle: 'Tu idea. Nuestra materia prima.',
      ctaBody:
        'Cuéntanos qué necesitas y define las características principales de tu proyecto en unos sencillos pasos.',
      ctaButton: 'Comenzar mi proyecto',
      demoNotice:
        'Proyecto ficticio de demostración · No representa una empresa operativa.',
    },
    aboutPage: {
      eyebrow: 'Diseño, materia y propósito',
      title: 'Materia, forma y propósito.',
      lead: 'METÁLICAS JOBIE reúne una mirada contemporánea sobre el diseño metálico, donde la forma y la función se piensan como parte de un mismo conjunto.',
      heroAlt:
        'Muestras de perfiles metálicos y acabados en una composición editorial.',
      philosophyLabel: 'Nuestra filosofía',
      philosophyTitle: 'La precisión también se diseña.',
      philosophyBody:
        'Cada elemento parte de una necesidad y se desarrolla atendiendo a su relación con el espacio. El metal aporta carácter y estructura; el diseño ayuda a definir proporciones, encuentros y acabados con coherencia.',
      valuesLabel: 'Criterios de diseño',
      valuesTitle: 'Decisiones que dan forma al conjunto.',
      values: [
        {
          id: 'precision',
          title: 'Precisión',
          body: 'Proporciones y uniones pensadas con cuidado.',
        },
        {
          id: 'resistance',
          title: 'Resistencia',
          body: 'Material y forma, definidos desde el uso y la expresión buscada.',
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
          body: 'Soluciones que se ajustan a las necesidades de cada espacio.',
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
        'Acero, hierro, acero inoxidable y aluminio ofrecen distintas expresiones visuales y posibilidades de acabado. La elección depende del uso, el entorno y el resultado que se quiera conseguir.',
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
      processLabel: 'Del planteamiento al detalle',
      processTitle: 'De una idea a una solicitud clara.',
      processBody:
        'Definir una solución requiere comprender el espacio, concretar prioridades y valorar materiales, medidas y acabados antes de preparar una solicitud.',
      ctaTitle: 'Encuentra la solución adecuada para tu espacio.',
      ctaBody:
        'Explora las distintas soluciones metálicas y define las características de tu proyecto.',
      servicesLink: 'Explorar servicios',
      quoteLink: 'Explorar presupuesto',
    },
    servicePage: {
      eyebrow: 'Soluciones metálicas',
      summaryLabel: 'En pocas palabras',
      descriptionLabel: 'Enfoque',
      applicationsLabel: 'Aplicaciones',
      materialsLabel: 'Materiales posibles',
      customizationsLabel: 'Opciones de personalización',
      relatedLabel: 'También puede interesarte',
      breadcrumb: 'Ruta de navegación',
      demoNotice:
        'Los materiales, acabados y configuraciones se valoran según las necesidades de cada proyecto.',
      quoteAction: 'Cuéntanos qué necesitas',
      allServices: 'Volver a Servicios',
      aboutLink: 'Conocer el enfoque',
      indexTitle: 'Soluciones en metal',
      indexLead:
        'Cerramientos, elementos arquitectónicos y fabricación personalizada para proyectos que buscan combinar utilidad, diseño y una cuidada integración en el espacio.',
      indexCta: 'Descubrir la solución',
      indexHeroAlt:
        'Trabajo de soldadura sobre una pieza metálica, con equipo de protección.',
    },
    portfolioPage: {
      eyebrow: 'Proyectos y diseño',
      title: 'Metal, forma y posibilidad.',
      lead: 'Seis propuestas que exploran geometrías, materiales y formas de integrar el metal en distintos espacios.',
      notice:
        'Propuestas de diseño ilustradas con imágenes generadas mediante IA; no representan obras ejecutadas.',
      filters: 'Filtrar propuestas por categoría',
      all: 'Todos los proyectos',
      countOne: '{count} proyecto',
      countMany: '{count} proyectos',
      emptyTitle: 'No hay propuestas en esta categoría.',
      emptyBody: 'Prueba otra categoría o restablece el filtro.',
      reset: 'Ver todos los proyectos',
      catalogEmptyTitle: 'Nuevas propuestas, próximamente.',
      catalogEmptyBody: 'La colección se ampliará con nuevas ideas de diseño.',
      openProject: 'Descubrir propuesta',
      materials: 'Materiales considerados',
      concept: 'Propuesta de diseño',
      quoteTitle: '¿Tienes una idea que explorar?',
      quoteBody:
        'Cuéntanos qué solución estás buscando y define las características principales de tu proyecto.',
      quoteAction: 'Definir mi proyecto',
    },
    projectPage: {
      breadcrumb: 'Ruta de navegación',
      concept:
        'Propuesta de diseño · Visualización generada mediante IA; no representa una obra ejecutada',
      overview: 'Idea y composición',
      goals: 'Objetivos de diseño',
      applications: 'Aplicaciones posibles',
      materials: 'Materiales considerados',
      gallery: 'Detalles de la propuesta',
      openImage: 'Ampliar imagen',
      closeGallery: 'Cerrar galería',
      imagePosition: 'Imagen {current} de {total}',
      relatedService: 'Solución relacionada',
      relatedProjects: 'Otras propuestas',
      relatedEyebrow: 'Más ideas',
      back: 'Volver a proyectos',
      quote: 'Usar esta propuesta como referencia',
    },
    demoHeading: 'Proyecto demostrativo',
    footerLinks: 'Explorar',
    noContact: 'No se publican datos de contacto ni perfiles externos.',
    backToTop: 'Volver arriba',
    footerPrimary: 'Navegación',
    footerServices: 'Servicios',
    footerProject:
      'Proyecto académico y de portfolio · La identidad no representa una empresa operativa.',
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
      home: 'Deseño e solucións en metal para espazos contemporáneos. Portas, xanelas, estruturas, escaleiras e fabricación á medida.',
      about:
        'Unha mirada ao deseño metálico: materiais, proporcións e solucións pensadas para cada espazo.',
      services:
        'Solucións de carpintaría metálica, estruturas, escaleiras e fabricación personalizada.',
      portfolio:
        'Unha selección de propostas de deseño metálico, materiais e solucións para distintos espazos.',
      quote:
        'Define as características do teu proxecto e revisa a solicitude paso a paso.',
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
        'Composición xeométrica de perfís metálicos nunha estrutura angular.',
      conceptLabel: 'Deseño metálico',
      scrollLabel: 'Desprazarse para explorar',
      introEyebrow: 'Deseño con intención',
      introTitle: 'Precisión en cada detalle. Carácter en cada estrutura.',
      introBody:
        'En METÁLICAS JOBIE, o metal enténdese como materia, estrutura e linguaxe. Cada proposta busca o equilibrio entre proporción, uso e presenza arquitectónica.',
      values: [
        { id: 'design', label: 'Deseño' },
        { id: 'resistance', label: 'Resistencia' },
        { id: 'function', label: 'Funcionalidade' },
        { id: 'precision', label: 'Precisión' },
        { id: 'custom', label: 'Personalización' },
      ],
      servicesEyebrow: 'Solucións metálicas',
      servicesTitle: 'O metal, en todas as súas formas.',
      servicesBody:
        'Ideas para definir peches, percorridos e estruturas con atención á forma, aos materiais e aos acabados.',
      serviceLink: 'Explorar servizos',
      serviceVisualAlt: 'Solución metálica para',
      portfolioEyebrow: 'Portfolio',
      portfolioTitle: 'Cada proxecto comeza cunha posibilidade.',
      portfolioBody:
        'Unha selección de propostas que exploran a relación entre xeometría, material e espazo.',
      portfolioEmptyTitle: 'Un espazo para o que virá.',
      portfolioEmptyBody: 'Estamos a preparar novas propostas de deseño.',
      portfolioStatus: 'Colección en preparación',
      portfolioVisualAlt: 'Composición gráfica de liñas e perfís metálicos.',
      processEyebrow: 'Como dar forma a unha idea',
      processTitle: 'Da idea ao seguinte paso.',
      processBody:
        'Un percorrido claro para definir necesidades, ordenar decisións e preparar unha solicitude de orzamento.',
      processSteps: [
        { number: '01', title: 'Cóntanos a túa idea.' },
        { number: '02', title: 'Define as necesidades.' },
        { number: '03', title: 'Revisa a solicitude.' },
        { number: '04', title: 'Solicita orzamento.' },
      ],
      ctaEyebrow: 'O seguinte paso',
      ctaTitle: 'A túa idea. A nosa materia prima.',
      ctaBody:
        'Cóntanos que precisas e define as características principais do teu proxecto en poucos pasos.',
      ctaButton: 'Comezar o meu proxecto',
      demoNotice:
        'Proxecto ficticio de demostración · Non representa unha empresa operativa.',
    },
    aboutPage: {
      eyebrow: 'Deseño, materia e propósito',
      title: 'Materia, forma e propósito.',
      lead: 'METÁLICAS JOBIE reúne unha mirada contemporánea sobre o deseño metálico, onde a forma e a función se pensan como parte dun mesmo conxunto.',
      heroAlt:
        'Mostras de perfís metálicos e acabados nunha composición editorial.',
      philosophyLabel: 'A nosa filosofía',
      philosophyTitle: 'A precisión tamén se deseña.',
      philosophyBody:
        'Cada elemento parte dunha necesidade e desenvólvese atendendo á súa relación co espazo. O metal achega carácter e estrutura; o deseño axuda a definir proporcións, encontros e acabados con coherencia.',
      valuesLabel: 'Criterios de deseño',
      valuesTitle: 'Decisións que dan forma ao conxunto.',
      values: [
        {
          id: 'precision',
          title: 'Precisión',
          body: 'Proporcións e unións pensadas con coidado.',
        },
        {
          id: 'resistance',
          title: 'Resistencia',
          body: 'Material e forma definidos polo uso e pola expresión desexada.',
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
          body: 'Solucións que se axustan ás necesidades de cada espazo.',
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
        'O aceiro, o ferro, o aceiro inoxidable e o aluminio ofrecen distintas expresións visuais e posibilidades de acabado. A elección depende do uso, da contorna e do resultado que se queira acadar.',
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
      processLabel: 'Do plantexamento ao detalle',
      processTitle: 'Dunha idea a unha solicitude clara.',
      processBody:
        'Definir unha solución require comprender o espazo, concretar prioridades e valorar materiais, medidas e acabados antes de preparar unha solicitude.',
      ctaTitle: 'Atopa a solución axeitada para o teu espazo.',
      ctaBody:
        'Explora as distintas solucións metálicas e define as características do teu proxecto.',
      servicesLink: 'Explorar servizos',
      quoteLink: 'Explorar orzamento',
    },
    servicePage: {
      eyebrow: 'Solucións metálicas',
      summaryLabel: 'En poucas palabras',
      descriptionLabel: 'Enfoque',
      applicationsLabel: 'Aplicacións',
      materialsLabel: 'Materiais posibles',
      customizationsLabel: 'Opcións de personalización',
      relatedLabel: 'Tamén che pode interesar',
      breadcrumb: 'Ruta de navegación',
      demoNotice:
        'Os materiais, acabados e configuracións valóranse segundo as necesidades de cada proxecto.',
      quoteAction: 'Cóntanos que precisas',
      allServices: 'Volver a Servizos',
      aboutLink: 'Coñecer o enfoque',
      indexTitle: 'Solucións en metal',
      indexLead:
        'Peches, elementos arquitectónicos e fabricación personalizada para proxectos que buscan combinar utilidade, deseño e unha integración coidada no espazo.',
      indexCta: 'Descubrir a solución',
      indexHeroAlt:
        'Traballo de soldadura nunha peza metálica, con equipo de protección.',
    },
    portfolioPage: {
      eyebrow: 'Proxectos e deseño',
      title: 'Metal, forma e posibilidade.',
      lead: 'Seis propostas que exploran xeometrías, materiais e formas de integrar o metal en distintos espazos.',
      notice:
        'Propostas de deseño ilustradas con imaxes xeradas mediante IA; non representan obras executadas.',
      filters: 'Filtrar propostas por categoría',
      all: 'Todos os proxectos',
      countOne: '{count} proxecto',
      countMany: '{count} proxectos',
      emptyTitle: 'Non hai propostas nesta categoría.',
      emptyBody: 'Proba outra categoría ou restablece o filtro.',
      reset: 'Ver todos os proxectos',
      catalogEmptyTitle: 'Novas propostas, proximamente.',
      catalogEmptyBody: 'A colección medrará con novas ideas de deseño.',
      openProject: 'Descubrir proposta',
      materials: 'Materiais considerados',
      concept: 'Proposta de deseño',
      quoteTitle: 'Tes unha idea que explorar?',
      quoteBody:
        'Cóntanos que solución buscas e define as características principais do teu proxecto.',
      quoteAction: 'Definir o meu proxecto',
    },
    projectPage: {
      breadcrumb: 'Ruta de navegación',
      concept:
        'Proposta de deseño · Visualización xerada mediante IA; non representa unha obra executada',
      overview: 'Idea e composición',
      goals: 'Obxectivos de deseño',
      applications: 'Aplicacións posibles',
      materials: 'Materiais considerados',
      gallery: 'Detalles da proposta',
      openImage: 'Ampliar imaxe',
      closeGallery: 'Pechar galería',
      imagePosition: 'Imaxe {current} de {total}',
      relatedService: 'Solución relacionada',
      relatedProjects: 'Outras propostas',
      relatedEyebrow: 'Máis ideas',
      back: 'Volver aos proxectos',
      quote: 'Usar esta proposta como referencia',
    },
    demoHeading: 'Proxecto demostrativo',
    footerLinks: 'Explorar',
    noContact: 'Non se publican datos de contacto nin perfís externos.',
    backToTop: 'Volver arriba',
    footerPrimary: 'Navegación',
    footerServices: 'Servizos',
    footerProject:
      'Proxecto académico e de portfolio · A identidade non representa unha empresa operativa.',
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
      home: 'Metal design and solutions for contemporary spaces. Doors, windows, structures, staircases and custom fabrication.',
      about:
        'An approach to metal design: materials, proportions and solutions shaped around each space.',
      services:
        'Metalwork, architectural structures, staircases and custom fabrication solutions.',
      portfolio:
        'A selection of metal design proposals, materials and solutions for different spaces.',
      quote:
        'Define your project requirements and review your request step by step.',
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
        'Geometric composition of metal profiles forming an angular structure.',
      conceptLabel: 'Metal design',
      scrollLabel: 'Scroll to explore',
      introEyebrow: 'Design with intention',
      introTitle: 'Precision in every detail. Character in every structure.',
      introBody:
        'At METÁLICAS JOBIE, metal is considered as material, structure and language. Each proposal seeks a balance between proportion, use and architectural presence.',
      values: [
        { id: 'design', label: 'Design' },
        { id: 'resistance', label: 'Strength' },
        { id: 'function', label: 'Function' },
        { id: 'precision', label: 'Precision' },
        { id: 'custom', label: 'Customization' },
      ],
      servicesEyebrow: 'Metal solutions',
      servicesTitle: 'Metal, in every form.',
      servicesBody:
        'Ideas for shaping openings, circulation and structures, with careful attention to form, materials and finishes.',
      serviceLink: 'Explore services',
      serviceVisualAlt: 'Metal solution for',
      portfolioEyebrow: 'Portfolio',
      portfolioTitle: 'Every project begins with a possibility.',
      portfolioBody:
        'A selection of proposals exploring the relationship between geometry, material and space.',
      portfolioEmptyTitle: 'Space for what comes next.',
      portfolioEmptyBody: 'New design proposals are in preparation.',
      portfolioStatus: 'Collection in progress',
      portfolioVisualAlt: 'Graphic composition of lines and metal profiles.',
      processEyebrow: 'Giving an idea its shape',
      processTitle: 'From idea to next step.',
      processBody:
        'A clear process for defining needs, organising decisions and preparing a quote request.',
      processSteps: [
        { number: '01', title: 'Tell us about your idea.' },
        { number: '02', title: 'Define what you need.' },
        { number: '03', title: 'Review your request.' },
        { number: '04', title: 'Request a quote.' },
      ],
      ctaEyebrow: 'Your next step',
      ctaTitle: 'Your idea. Our raw material.',
      ctaBody:
        'Tell us what you have in mind and define the key details of your project in a few steps.',
      ctaButton: 'Start my project',
      demoNotice:
        'Fictional demonstration project · Not an operating business.',
    },
    aboutPage: {
      eyebrow: 'Design, material and purpose',
      title: 'Material, form, and purpose.',
      lead: 'METÁLICAS JOBIE brings a contemporary perspective to metal design, where form and function are considered as part of the same whole.',
      heroAlt:
        'Metal profiles and finish samples arranged in an editorial composition.',
      philosophyLabel: 'Our philosophy',
      philosophyTitle: 'Precision is designed, too.',
      philosophyBody:
        'Every element begins with a need and develops in relation to its setting. Metal brings structure and character; design helps define proportions, junctions and finishes with coherence.',
      valuesLabel: 'Design principles',
      valuesTitle: 'Decisions that shape the whole.',
      values: [
        {
          id: 'precision',
          title: 'Precision',
          body: 'Proportions and joints considered with care.',
        },
        {
          id: 'resistance',
          title: 'Strength',
          body: 'Material and form shaped by use and the intended expression.',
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
          body: 'Solutions shaped around the needs of each space.',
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
        'Steel, iron, stainless steel and aluminium offer distinct visual qualities and finish possibilities. The right choice depends on use, setting and the intended result.',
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
      processLabel: 'From brief to detail',
      processTitle: 'From an idea to a clear request.',
      processBody:
        'Defining a solution starts with understanding the space, setting priorities and considering materials, measurements and finishes before preparing a request.',
      ctaTitle: 'Find the right solution for your space.',
      ctaBody:
        'Explore metal solutions and define the key details of your project.',
      servicesLink: 'Explore services',
      quoteLink: 'Explore the quote flow',
    },
    servicePage: {
      eyebrow: 'Metal solutions',
      summaryLabel: 'At a glance',
      descriptionLabel: 'Approach',
      applicationsLabel: 'Applications',
      materialsLabel: 'Possible materials',
      customizationsLabel: 'Customization options',
      relatedLabel: 'You may also like',
      breadcrumb: 'Breadcrumb',
      demoNotice:
        'Materials, finishes and configurations are considered in response to each project’s needs.',
      quoteAction: 'Tell us what you need',
      allServices: 'Back to Services',
      aboutLink: 'Explore the approach',
      indexTitle: 'Solutions in metal',
      indexLead:
        'Openings, architectural elements and custom fabrication for projects that bring together utility, design and thoughtful integration with their surroundings.',
      indexCta: 'Explore this solution',
      indexHeroAlt: 'A metal component being welded with protective equipment.',
    },
    portfolioPage: {
      eyebrow: 'Projects and design',
      title: 'Metal, form, and possibility.',
      lead: 'Six proposals exploring geometry, materials and ways to integrate metal into different spaces.',
      notice:
        'Design proposals illustrated with AI-generated imagery; they do not represent completed work.',
      filters: 'Filter proposals by category',
      all: 'All projects',
      countOne: '{count} project',
      countMany: '{count} projects',
      emptyTitle: 'No proposals in this category.',
      emptyBody: 'Try another category or reset the filter.',
      reset: 'View all projects',
      catalogEmptyTitle: 'More proposals are on the way.',
      catalogEmptyBody: 'The collection will grow with new design ideas.',
      openProject: 'Explore proposal',
      materials: 'Materials considered',
      concept: 'Design proposal',
      quoteTitle: 'Have an idea to explore?',
      quoteBody:
        'Tell us what solution you are looking for and define the key details of your project.',
      quoteAction: 'Define my project',
    },
    projectPage: {
      breadcrumb: 'Breadcrumb',
      concept:
        'Design proposal · AI-generated visualization; not a completed project',
      overview: 'Design concept',
      goals: 'Design goals',
      applications: 'Possible applications',
      materials: 'Materials considered',
      gallery: 'Proposal details',
      openImage: 'Enlarge image',
      closeGallery: 'Close gallery',
      imagePosition: 'Image {current} of {total}',
      relatedService: 'Related solution',
      relatedProjects: 'More proposals',
      relatedEyebrow: 'More ideas',
      back: 'Back to projects',
      quote: 'Use this proposal as a reference',
    },
    demoHeading: 'Demonstration project',
    footerLinks: 'Explore',
    noContact: 'No contact details or external profiles are published.',
    backToTop: 'Back to top',
    footerPrimary: 'Navigation',
    footerServices: 'Services',
    footerProject:
      'Academic and portfolio project · The identity does not represent an operating business.',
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
