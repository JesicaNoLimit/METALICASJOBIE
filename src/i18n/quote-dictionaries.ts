import type { Locale } from './dictionaries';

const messages = {
  es: {
    title: 'Configura tu proyecto',
    intro:
      'Cuéntanos qué necesitas y define las características de tu proyecto paso a paso.',
    noScript:
      'Para continuar, habilita JavaScript en el navegador. Esta página no enviará información.',
    demo: 'Antes de empezar: este configurador es una experiencia de muestra. No calcula precios ni envía solicitudes. Utiliza datos ficticios.',
    stepNames: [
      'Servicio',
      'Materiales',
      'Características',
      'Contacto',
      'Resumen',
    ],
    stepLabel: 'Paso {current} de {total}',
    continue: 'Continuar',
    previous: 'Anterior',
    reset: 'Empezar de nuevo',
    chooseService: '¿Qué solución estás buscando?',
    serviceOptions: 'Selecciona un servicio',
    chooseMaterial: 'Elige materiales y acabados',
    chooseMaterialHelp:
      'La elección final dependerá del uso, el entorno y las características de cada proyecto.',
    serviceReference: 'Propuesta relacionada',
    removeReference: 'Quitar referencia',
    selected: 'Seleccionado',
    material: 'Material',
    finish: 'Acabado',
    materialOptions: {
      steel: 'Acero',
      'stainless-steel': 'Acero inoxidable',
      iron: 'Hierro',
      aluminium: 'Aluminio',
      undecided: 'Por definir',
      advice: 'Necesito asesoramiento',
    },
    finishOptions: {
      matte: 'Mate',
      satin: 'Satinado',
      polished: 'Pulido',
      painted: 'Pintado',
      undecided: 'Por definir',
    },
    itemType: 'Tipo de elemento',
    elementOptions: {
      door: 'Puerta',
      window: 'Ventana',
      partition: 'División interior',
      railing: 'Barandilla',
      staircase: 'Escalera',
      other: 'Otro elemento',
      pergola: 'Pérgola',
      frame: 'Estructura modular',
      repair: 'Reparación',
      customPart: 'Pieza personalizada',
    },
    intervention: 'Tipo de intervención',
    interventionOptions: {
      repair: 'Reparación',
      fabrication: 'Fabricación',
      adaptation: 'Adaptación de una pieza',
    },
    quantity: 'Cantidad aproximada',
    flights: 'Número aproximado de tramos',
    dimensions: 'Dimensiones orientativas',
    dimensionsUndecided: 'Las dimensiones todavía están por definir',
    width: 'Anchura',
    height: 'Altura',
    length: 'Longitud',
    unit: 'Unidad',
    units: { mm: 'mm', cm: 'cm', m: 'm' },
    environment: 'Ubicación prevista',
    environmentOptions: {
      interior: 'Interior',
      exterior: 'Exterior',
      undecided: 'Por definir',
    },
    intendedUse: 'Uso previsto',
    useHint:
      'Describe el uso de forma general; no es una especificación de ingeniería.',
    elementDescription: 'Describe el elemento que necesita intervención',
    description: 'Cuéntanos la idea',
    descriptionHelp:
      'No incluyas información sensible. Máximo 2.000 caracteres.',
    preferences: 'Preferencias o detalles por definir',
    contactTitle: 'Tus datos de contacto',
    contactHelp:
      'Se usan solo en esta sesión del navegador y se eliminan al terminar o reiniciar.',
    name: 'Nombre',
    email: 'Correo electrónico',
    phone: 'Teléfono (opcional)',
    contactPreference: 'Preferencia de contacto (opcional)',
    preferenceOptions: {
      email: 'Correo electrónico',
      phone: 'Teléfono',
      'no-preference': 'Sin preferencia',
    },
    acknowledgement:
      'Entiendo que esta solicitud no se enviará ni será recibida por una empresa. Utilizaré datos ficticios.',
    reviewTitle: 'Revisa la solicitud',
    edit: 'Editar',
    noProject: 'Sin proyecto de referencia',
    submit: 'Revisar solicitud',
    submitting: 'Preparando el resumen…',
    success:
      'La revisión ha terminado. No se ha enviado ni recibido ninguna solicitud.',
    error:
      'No se pudo preparar el resumen. Tus respuestas siguen disponibles para intentarlo de nuevo.',
    retry: 'Reintentar',
    required: 'Completa este campo.',
    invalid: 'Revisa el formato de este campo.',
    positiveInteger: 'Introduce un número entero positivo.',
    positiveNumber: 'Introduce un número positivo.',
    incompatible: 'Este material no está disponible para el servicio elegido.',
    widthHeight: 'Añade anchura y altura, o indica que están por definir.',
    lengthRequired: 'Añade una longitud o indica que está por definir.',
    dimensionRequired:
      'Añade al menos una dimensión o indica que están por definir.',
    acknowledgementRequired:
      'Confirma que comprendes que la solicitud no se enviará.',
    descriptionShort: 'Escribe al menos 10 caracteres.',
    invalidRequest: 'Algunos datos no son válidos. Revisa los pasos indicados.',
    status: 'Estado de la solicitud',
    fieldError: 'Hay campos que requieren atención.',
    languageWarning:
      'Hay una solicitud en curso. Si cambias de idioma, sus datos temporales se borrarán. ¿Quieres continuar?',
    privacyNote:
      'Los datos se mantienen solo en memoria durante esta sesión y no se envían a ningún servicio.',
    contextual:
      'Has llegado desde una propuesta relacionada. Puedes cambiar el servicio o quitar la referencia.',
    serviceSummary: 'Servicio',
    projectSummary: 'Referencia',
    characteristics: 'Características',
    contactSummary: 'Contacto',
  },
  gl: {
    title: 'Configura o teu proxecto',
    intro:
      'Cóntanos que precisas e define paso a paso as características do teu proxecto.',
    noScript:
      'Para continuar, activa JavaScript no navegador. Esta páxina non enviará información.',
    demo: 'Antes de comezar: este configurador é unha experiencia de mostra. Non calcula prezos nin envía solicitudes. Utiliza datos ficticios.',
    stepNames: [
      'Servizo',
      'Materiais',
      'Características',
      'Contacto',
      'Resumo',
    ],
    stepLabel: 'Paso {current} de {total}',
    continue: 'Continuar',
    previous: 'Anterior',
    reset: 'Comezar de novo',
    chooseService: 'Que solución buscas?',
    serviceOptions: 'Escolle un servizo',
    chooseMaterial: 'Escolle materiais e acabados',
    chooseMaterialHelp:
      'A elección final dependerá do uso, da contorna e das características de cada proxecto.',
    serviceReference: 'Proposta relacionada',
    removeReference: 'Retirar referencia',
    selected: 'Seleccionado',
    material: 'Material',
    finish: 'Acabado',
    materialOptions: {
      steel: 'Aceiro',
      'stainless-steel': 'Aceiro inoxidable',
      iron: 'Ferro',
      aluminium: 'Aluminio',
      undecided: 'Por definir',
      advice: 'Preciso asesoramento',
    },
    finishOptions: {
      matte: 'Mate',
      satin: 'Satinado',
      polished: 'Pulido',
      painted: 'Pintado',
      undecided: 'Por definir',
    },
    itemType: 'Tipo de elemento',
    elementOptions: {
      door: 'Porta',
      window: 'Xanela',
      partition: 'División interior',
      railing: 'Varanda',
      staircase: 'Escaleira',
      other: 'Outro elemento',
      pergola: 'Pérgola',
      frame: 'Estrutura modular',
      repair: 'Reparación',
      customPart: 'Peza personalizada',
    },
    intervention: 'Tipo de intervención',
    interventionOptions: {
      repair: 'Reparación',
      fabrication: 'Fabricación',
      adaptation: 'Adaptación dunha peza',
    },
    quantity: 'Cantidade aproximada',
    flights: 'Número aproximado de tramos',
    dimensions: 'Dimensións orientativas',
    dimensionsUndecided: 'As dimensións aínda están por definir',
    width: 'Largura',
    height: 'Altura',
    length: 'Lonxitude',
    unit: 'Unidade',
    units: { mm: 'mm', cm: 'cm', m: 'm' },
    environment: 'Localización prevista',
    environmentOptions: {
      interior: 'Interior',
      exterior: 'Exterior',
      undecided: 'Por definir',
    },
    intendedUse: 'Uso previsto',
    useHint:
      'Describe o uso de xeito xeral; non é unha especificación de enxeñaría.',
    elementDescription: 'Describe o elemento que precisa intervención',
    description: 'Cóntanos a idea',
    descriptionHelp:
      'Non inclúas información sensible. Máximo 2.000 caracteres.',
    preferences: 'Preferencias ou detalles por definir',
    contactTitle: 'Os teus datos de contacto',
    contactHelp:
      'Úsanse só nesta sesión do navegador e elimínanse ao rematar ou reiniciar.',
    name: 'Nome',
    email: 'Correo electrónico',
    phone: 'Teléfono (opcional)',
    contactPreference: 'Preferencia de contacto (opcional)',
    preferenceOptions: {
      email: 'Correo electrónico',
      phone: 'Teléfono',
      'no-preference': 'Sen preferencia',
    },
    acknowledgement:
      'Entendo que esta solicitude non se enviará nin será recibida por ningunha empresa. Utilizarei datos ficticios.',
    reviewTitle: 'Revisa a solicitude',
    edit: 'Editar',
    noProject: 'Sen proxecto de referencia',
    submit: 'Revisar solicitude',
    submitting: 'Preparando o resumo…',
    success:
      'A revisión rematou. Non se enviou nin recibiu ningunha solicitude.',
    error:
      'Non se puido preparar o resumo. As respostas seguen dispoñibles para tentalo de novo.',
    retry: 'Reintentar',
    required: 'Completa este campo.',
    invalid: 'Revisa o formato deste campo.',
    positiveInteger: 'Introduce un número enteiro positivo.',
    positiveNumber: 'Introduce un número positivo.',
    incompatible: 'Este material non está dispoñible para o servizo elixido.',
    widthHeight: 'Engade largura e altura, ou indica que están por definir.',
    lengthRequired: 'Engade unha lonxitude ou indica que está por definir.',
    dimensionRequired:
      'Engade polo menos unha dimensión ou indica que están por definir.',
    acknowledgementRequired:
      'Confirma que entendes que a solicitude non se enviará.',
    descriptionShort: 'Escribe polo menos 10 caracteres.',
    invalidRequest: 'Algúns datos non son válidos. Revisa os pasos indicados.',
    status: 'Estado da solicitude',
    fieldError: 'Hai campos que requiren atención.',
    languageWarning:
      'Hai unha solicitude en curso. Se cambias de idioma, os datos temporais borraranse. Queres continuar?',
    privacyNote:
      'Os datos mantéñense só en memoria durante esta sesión e non se envían a ningún servizo.',
    contextual:
      'Chegaches desde unha proposta relacionada. Podes cambiar o servizo ou retirar a referencia.',
    serviceSummary: 'Servizo',
    projectSummary: 'Referencia',
    characteristics: 'Características',
    contactSummary: 'Contacto',
  },
  en: {
    title: 'Configure your project',
    intro:
      'Tell us what you need and define your project requirements step by step.',
    noScript:
      'Enable JavaScript in your browser to continue. This page will not send any information.',
    demo: 'Before you begin: this configurator is a sample experience. It does not calculate prices or send requests. Please use fictional details.',
    stepNames: ['Service', 'Materials', 'Features', 'Contact', 'Review'],
    stepLabel: 'Step {current} of {total}',
    continue: 'Continue',
    previous: 'Previous',
    reset: 'Start over',
    chooseService: 'What kind of solution are you looking for?',
    serviceOptions: 'Choose a service',
    chooseMaterial: 'Choose materials and finishes',
    chooseMaterialHelp:
      'The final choice depends on the use, setting and requirements of each project.',
    serviceReference: 'Related proposal',
    removeReference: 'Remove reference',
    selected: 'Selected',
    material: 'Material',
    finish: 'Finish',
    materialOptions: {
      steel: 'Steel',
      'stainless-steel': 'Stainless steel',
      iron: 'Iron',
      aluminium: 'Aluminium',
      undecided: 'To be decided',
      advice: 'I need guidance',
    },
    finishOptions: {
      matte: 'Matte',
      satin: 'Satin',
      polished: 'Polished',
      painted: 'Painted',
      undecided: 'To be decided',
    },
    itemType: 'Element type',
    elementOptions: {
      door: 'Door',
      window: 'Window',
      partition: 'Interior partition',
      railing: 'Railing',
      staircase: 'Staircase',
      other: 'Other element',
      pergola: 'Pergola',
      frame: 'Modular frame',
      repair: 'Repair',
      customPart: 'Custom part',
    },
    intervention: 'Type of intervention',
    interventionOptions: {
      repair: 'Repair',
      fabrication: 'Fabrication',
      adaptation: 'Part adaptation',
    },
    quantity: 'Approximate quantity',
    flights: 'Approximate number of flights',
    dimensions: 'Indicative dimensions',
    dimensionsUndecided: 'Dimensions are still to be decided',
    width: 'Width',
    height: 'Height',
    length: 'Length',
    unit: 'Unit',
    units: { mm: 'mm', cm: 'cm', m: 'm' },
    environment: 'Intended setting',
    environmentOptions: {
      interior: 'Interior',
      exterior: 'Exterior',
      undecided: 'To be decided',
    },
    intendedUse: 'Intended use',
    useHint:
      'Describe the use generally; this is not an engineering specification.',
    elementDescription: 'Describe the element that needs attention',
    description: 'Tell us about the idea',
    descriptionHelp:
      'Do not include sensitive information. Maximum 2,000 characters.',
    preferences: 'Preferences or details still to be decided',
    contactTitle: 'Your contact details',
    contactHelp:
      'Used only in this browser session and cleared when completed or reset.',
    name: 'Name',
    email: 'Email address',
    phone: 'Phone (optional)',
    contactPreference: 'Contact preference (optional)',
    preferenceOptions: {
      email: 'Email',
      phone: 'Phone',
      'no-preference': 'No preference',
    },
    acknowledgement:
      'I understand that this request will not be sent or received by a business. I will use fictional details.',
    reviewTitle: 'Review your request',
    edit: 'Edit',
    noProject: 'No project reference',
    submit: 'Review request',
    submitting: 'Preparing your summary…',
    success: 'Review complete. No request has been sent or received.',
    error:
      'The summary could not be prepared. Your answers are still available to try again.',
    retry: 'Try again',
    required: 'Complete this field.',
    invalid: 'Check the format of this field.',
    positiveInteger: 'Enter a positive whole number.',
    positiveNumber: 'Enter a positive number.',
    incompatible: 'This material is not available for the selected service.',
    widthHeight: 'Add width and height, or mark them as undecided.',
    lengthRequired: 'Add a length or mark it as undecided.',
    dimensionRequired: 'Add at least one dimension or mark them as undecided.',
    acknowledgementRequired:
      'Confirm that you understand the request will not be sent.',
    descriptionShort: 'Enter at least 10 characters.',
    invalidRequest: 'Some details are invalid. Review the indicated steps.',
    status: 'Request status',
    fieldError: 'Some fields need attention.',
    languageWarning:
      'A request is in progress. Changing language will clear its temporary data. Continue?',
    privacyNote:
      'Details remain in memory for this session and are not sent to any service.',
    contextual:
      'You arrived from a related proposal. You can change the service or remove the reference.',
    serviceSummary: 'Service',
    projectSummary: 'Reference',
    characteristics: 'Features',
    contactSummary: 'Contact',
  },
} as const;

export type QuoteMessages = (typeof messages)['es'];
export function getQuoteMessages(locale: Locale): QuoteMessages {
  return messages[locale] as QuoteMessages;
}
export function quoteMessageDifferences(): string[] {
  const flatten = (value: object, prefix = ''): string[] =>
    Object.entries(value).flatMap(([key, child]) => {
      const path = prefix ? `${prefix}.${key}` : key;
      return child && typeof child === 'object' && !Array.isArray(child)
        ? flatten(child, path)
        : [path];
    });
  const expected = flatten(messages.es).sort();
  return (['gl', 'en'] as const).flatMap((locale) => {
    const actual = flatten(messages[locale]).sort();
    return expected
      .filter((key) => !actual.includes(key))
      .map((key) => `${locale}:${key}`);
  });
}
