import type { Locale } from './dictionaries';

const messages = {
  es: {
    title: 'Configura una solicitud de presupuesto',
    intro:
      'Define el proyecto paso a paso. Esta demostración no calcula precios ni envía datos.',
    noScript:
      'El configurador interactivo necesita JavaScript. Esta página sigue siendo solo informativa y no transmite datos.',
    demo: 'Demostración: utiliza datos ficticios. No representa una empresa operativa.',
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
    chooseService: '¿Qué tipo de proyecto quieres explorar?',
    serviceOptions: 'Selecciona un área de servicio',
    chooseMaterial: 'Materiales y acabados orientativos',
    chooseMaterialHelp:
      'Las opciones son conceptuales y no confirman disponibilidad ni idoneidad técnica.',
    serviceReference: 'Proyecto conceptual de referencia',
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
    contactTitle: 'Datos ficticios de contacto',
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
      'Entiendo que esta es una demostración y que no se enviarán mis datos a ninguna empresa.',
    reviewTitle: 'Revisa la solicitud',
    edit: 'Editar',
    noProject: 'Sin proyecto de referencia',
    submit: 'Completar simulación',
    submitting: 'Preparando simulación…',
    success:
      'La simulación se ha completado. No se han enviado datos a ninguna empresa.',
    error:
      'No se pudo completar la simulación. Tus respuestas siguen disponibles para reintentar.',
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
    acknowledgementRequired: 'Confirma que comprendes el carácter simulado.',
    descriptionShort: 'Escribe al menos 10 caracteres.',
    invalidRequest: 'Algunos datos no son válidos. Revisa los pasos indicados.',
    status: 'Estado de la solicitud',
    fieldError: 'Hay campos que requieren atención.',
    languageWarning:
      'Hay una solicitud en curso. Si cambias de idioma, sus datos temporales se borrarán. ¿Quieres continuar?',
    privacyNote:
      'No guardamos datos personales en el navegador ni hacemos peticiones de red.',
    contextual:
      'Solicitud preparada con una referencia conceptual; puedes cambiar el servicio o quitarla.',
    serviceSummary: 'Servicio',
    projectSummary: 'Referencia',
    characteristics: 'Características',
    contactSummary: 'Contacto',
  },
  gl: {
    title: 'Configura unha solicitude de orzamento',
    intro:
      'Define o proxecto paso a paso. Esta demostración non calcula prezos nin envía datos.',
    noScript:
      'O configurador interactivo precisa JavaScript. Esta páxina segue sendo só informativa e non transmite datos.',
    demo: 'Demostración: utiliza datos ficticios. Non representa unha empresa operativa.',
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
    chooseService: 'Que tipo de proxecto queres explorar?',
    serviceOptions: 'Escolle unha área de servizo',
    chooseMaterial: 'Materiais e acabados orientativos',
    chooseMaterialHelp:
      'As opcións son conceptuais e non confirman dispoñibilidade nin idoneidade técnica.',
    serviceReference: 'Proxecto conceptual de referencia',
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
    contactTitle: 'Datos ficticios de contacto',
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
      'Entendo que esta é unha demostración e que non se enviarán os meus datos a ningunha empresa.',
    reviewTitle: 'Revisa a solicitude',
    edit: 'Editar',
    noProject: 'Sen proxecto de referencia',
    submit: 'Completar simulación',
    submitting: 'Preparando a simulación…',
    success:
      'A simulación completouse. Non se enviaron datos a ningunha empresa.',
    error:
      'Non se puido completar a simulación. As respostas seguen dispoñibles para reintentar.',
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
    acknowledgementRequired: 'Confirma que comprendes o carácter simulado.',
    descriptionShort: 'Escribe polo menos 10 caracteres.',
    invalidRequest: 'Algúns datos non son válidos. Revisa os pasos indicados.',
    status: 'Estado da solicitude',
    fieldError: 'Hai campos que requiren atención.',
    languageWarning:
      'Hai unha solicitude en curso. Se cambias de idioma, os datos temporais borraranse. Queres continuar?',
    privacyNote:
      'Non gardamos datos persoais no navegador nin facemos peticións de rede.',
    contextual:
      'Solicitude preparada cunha referencia conceptual; podes cambiar o servizo ou retirala.',
    serviceSummary: 'Servizo',
    projectSummary: 'Referencia',
    characteristics: 'Características',
    contactSummary: 'Contacto',
  },
  en: {
    title: 'Configure a quote request',
    intro:
      'Define the project step by step. This demonstration does not calculate prices or send data.',
    noScript:
      'The interactive configurator requires JavaScript. This page remains informational and does not transmit data.',
    demo: 'Demonstration: use fictional details. This is not an operating business.',
    stepNames: ['Service', 'Materials', 'Features', 'Contact', 'Review'],
    stepLabel: 'Step {current} of {total}',
    continue: 'Continue',
    previous: 'Previous',
    reset: 'Start over',
    chooseService: 'What kind of project would you like to explore?',
    serviceOptions: 'Select a service area',
    chooseMaterial: 'Indicative materials and finishes',
    chooseMaterialHelp:
      'These options are conceptual and do not confirm availability or technical suitability.',
    serviceReference: 'Conceptual project reference',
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
    contactTitle: 'Fictional contact details',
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
      'I understand this is a demonstration and my data will not be sent to any company.',
    reviewTitle: 'Review your request',
    edit: 'Edit',
    noProject: 'No project reference',
    submit: 'Complete simulation',
    submitting: 'Preparing simulation…',
    success:
      'The simulation is complete. No data has been sent to any company.',
    error:
      'The simulation could not be completed. Your answers are still available to retry.',
    retry: 'Try again',
    required: 'Complete this field.',
    invalid: 'Check the format of this field.',
    positiveInteger: 'Enter a positive whole number.',
    positiveNumber: 'Enter a positive number.',
    incompatible: 'This material is not available for the selected service.',
    widthHeight: 'Add width and height, or mark them as undecided.',
    lengthRequired: 'Add a length or mark it as undecided.',
    dimensionRequired: 'Add at least one dimension or mark them as undecided.',
    acknowledgementRequired: 'Confirm that you understand this is simulated.',
    descriptionShort: 'Enter at least 10 characters.',
    invalidRequest: 'Some details are invalid. Review the indicated steps.',
    status: 'Request status',
    fieldError: 'Some fields need attention.',
    languageWarning:
      'A request is in progress. Changing language will clear its temporary data. Continue?',
    privacyNote:
      'Personal data is not saved in browser storage and no network request is made.',
    contextual:
      'Request opened with a conceptual reference; you can change the service or remove it.',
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
