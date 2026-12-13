// Presentation only. No analytics scripts, cookies, scientific execution or remote API.
document.documentElement.classList.add("js");

const spanish = {
  restart: "Volver al inicio",
  skip: "Saltar al contenido",
  menu: "Menú",
  navWorkbench: "Recorrido",
  navFeatures: "Funciones",
  navEngines: "Motores",
  navScience: "Ciencia",
  navGuide: "Recursos",
  download: "Descargar",
  tag: "Software de código abierto",
  heroFirst: "Docking molecular.",
  heroSecond: "En tus manos.",
  heroCopy: "Prepara tu proteína, evalúa compuestos y explora en 3D cómo se unen. Todo en una sola aplicación, en tu computadora.",
  requestAccess: "Descargar Ankora",
  watch: "Ver en acción",
  available: "Gratis",
  linSourcesLink: "Fuentes de terceros para Linux (.zip, 391 MiB)",
  dragTip: "Arrastra para girar",
  origin: "Modelo de portada · PDB 7AQF, cadena A y RV2 cristalográfico",
  dragLabel: "Modelo 3D de 7AQF, cadena A con RV2. Arrástralo o usa las flechas para girarlo.",
  chain: "Cadena A",
  rotateLabel: "Giro automático",
  tourTitle: "De la estructura a los resultados",
  walkthrough: "Manual ilustrado (PDF)",
  inspect: "Estructura",
  prepare: "Preparación",
  define: "Sitio de unión",
  screen: "Docking",
  redock: "Redocking",
  review: "Interacciones",
  methods: "Métodos",
  plateModeGroup: "Tipo de vista",
  modeMotion: "Video",
  modeStill: "Captura",
  enlarge: "Ampliar vista",
  stageCaption: "Interfaz real · 7AQF · Inspección de la estructura",
  inspectTitle: "Explora tu proteína",
  inspectDescription: "Abre un archivo PDB o mmCIF, o busca una estructura por su identificador. Revisa si faltan átomos y observa el ligando unido en 3D.",
  prev: "Paso anterior",
  next: "Siguiente paso",
  featuresTitle: "Un espacio para cada etapa",
  feature0: "Una sola instalación",
  benefit0: "Las herramientas vienen incluidas. Puedes empezar sin configurar Python ni Java.",
  feature1: "Prepara a tu medida",
  benefit1: "Elige las cadenas y aguas que quieres conservar. Revisa los átomos faltantes antes del docking.",
  feature2: "Evalúa una biblioteca",
  benefit2: "Filtra compuestos, sigue cada cálculo y detecta qué moléculas requieren atención.",
  feature3: "Explora interacciones",
  benefit3: "Selecciona un contacto en el diagrama 2D para ubicar el residuo en la estructura 3D.",
  feature4: "Valida con redocking",
  benefit4: "Compara las poses con la referencia cristalográfica y consulta el lugar que obtuvo la más cercana.",
  feature5: "Documenta tu trabajo",
  benefit5: "Exporta figuras, el complejo proteína-ligando y un borrador de métodos basado en tu cálculo.",
  enginesTitle: "Elige tu motor",
  enginesNote: "Cada motor conserva su escala de puntuación. Úsala para explorar poses. La afinidad de unión requiere medición experimental.",
  scienceLink: "Ver métodos y validación",
  engine0: "Evalúa un ligando o toda una biblioteca con varios núcleos del procesador.",
  engine1: "Reutiliza mapas de energía entre ligandos y revisa grupos de poses similares.",
  engine2: "Ejecuta búsquedas de AutoDock con una tarjeta gráfica compatible.",
  engine3: "Explora puntuaciones de redes neuronales con el paquete opcional para Linux.",
  betaTitle: "Descargar Ankora",
  winNote: "El instalador de Windows no tiene firma digital. Verifica el archivo antes de abrirlo. Si SmartScreen muestra un aviso, sigue la política de seguridad de tu institución.",
  winDownload: "Descargar .exe",
  linuxNote: "Versión candidata para Ubuntu 24.04 LTS. Probada en Linux bajo WSL. Falta la verificación en una estación Linux nativa.",
  debDownload: "Descargar .deb",
  instructions: "Guía de instalación",
  checksumsLink: "Verificar descargas",
  noMac: "No hay versión para macOS.",
  linuxOptions: "Linux portátil y paquete opcional de GNINA",
  portable: "Versión portátil para Linux (.tar.zst, 314 MiB)",
  gninaExtra: "Para usar GNINA 1.3.3 en Linux, guarda ambos archivos en la misma carpeta y selecciona part01 en Tools → Scientific tools → Import offline GNINA pack. CUDA 12.8 requiere un controlador NVIDIA compatible.",
  partOne: "Parte 1",
  partTwo: "Parte 2",
  link0: "Manual ilustrado",
  detail0: "PDF · 34 páginas",
  link1: "Ejemplo de 7AQF",
  detail1: "ZIP · 393 KiB",
  link2: "Citar Ankora",
  detail2: "Datos de la cita",
  link3: "Código fuente",
  detail3: "GitHub · MIT",
  faqTitle: "Preguntas frecuentes",
  faq1: "¿Necesito instalar Python o Java?",
  answer1: "No. Los instaladores incluyen ambos y las herramientas de preparación y docking. GNINA se descarga por separado en Linux.",
  faq2: "¿Mis datos salen de mi computadora?",
  answer2: "La preparación y el docking se ejecutan en tu equipo, sin telemetría ni cargas automáticas. Buscar una estructura en RCSB o AlphaFold DB requiere conexión a internet.",
  faq3: "¿Necesito una tarjeta gráfica dedicada?",
  answer3: "Vina y AutoDock4 calculan con el procesador. Para usar la GPU necesitas el controlador de tu tarjeta. AutoDock-GPU utiliza OpenCL en Windows y CUDA en Linux.",
  faq4: "¿Ankora es gratis?",
  answer4: "Sí. El código de Ankora tiene licencia MIT. Las herramientas de terceros conservan sus propias licencias. Cita la versión y las herramientas que uses en tu investigación.",
  footerCopy: "Docking molecular, con el científico al mando.",
  orcid: "ORCID 0009-0008-5522-7938",
  license: "Licencia MIT",
  reportIssue: "Reportar un problema",
  contact: "Contacto",
  visitorsTitle: "Visitas a la web",
  visitorSummary: "Flag Counter estima las visitas por país. Al cargar el mapa, el proveedor recibe tu dirección IP y datos del navegador.",
  visitorPrivacyTitle: "Acerca de la privacidad de las visitas",
  visitorsCopy: "El mapa estima visitas por país desde el 13 de octubre de 2026. No incluye las anteriores. El proveedor cuenta las cargas de la imagen y descuenta repeticiones diarias. Incluye verificaciones de la página y no mide descargas ni usuarios de Ankora.",
  visitorPrivacyCopy: "Cargar esta imagen envía tu IP e información del navegador a Flag Counter (Boardhost) para estimar el país sin GPS. Su política describe ausencia de cookies en el widget, sin registro de IP originales y un hash temporal derivado de la IP para deduplicación diaria; sus páginas externas de estadísticas pueden contener publicidad y cookies. Las VPN, bloqueadores y cachés afectan los conteos, y el contador no recibe datos científicos de Ankora.",
  visitorPrivacyLink: "Leer política de privacidad del proveedor ↗",
  visitorUnavailable: "No se pudo cargar el mapa de visitas. Tu navegador puede bloquearlo o el proveedor puede no estar disponible. Aún puedes abrir sus estadísticas abajo.",
  visitorStatistics: "Abrir estadísticas completas de visitas ↗",
  actualScreenshot: "Interfaz real de Ankora",
  close: "Cerrar · Esc",
  back: "Volver a Ankora",
  scienceHead: "La ciencia de Ankora",
  scienceLede: "Consulta cómo funciona el docking en la beta y qué miden las pruebas. Los resultados de la versión en desarrollo se presentan por separado para que sepas qué incluye el instalador.",
  controlTitle: "Método y ejecución",
  scienceTitle: "Evidencia y límites",
  sourcesTitle: "Fuentes",
  controlIntro: "Consulta cómo registra la beta tus decisiones, datos de entrada y resultados.",
  table1Caption: "Tabla 1 · Preparación y análisis",
  colPrinciple: "Principio",
  colContract: "Comportamiento en v0.1.0-beta.2",
  ctrl1Title: "Integridad de los archivos",
  ctrl1Keep: "Ankora registra la huella SHA-256 de cada archivo. Al cambiar el receptor, el estado químico o la caja, marca los resultados afectados como desactualizados y conserva los originales.",
  ctrl2Title: "Química selectiva",
  ctrl2Keep: "Revisa las reparaciones y exclusiones por residuo, las estimaciones de pKa de PROPKA, los estados de protonación de Dimorphite-DL y la elección de estereocentros.",
  ctrl3Title: "Escalas separadas",
  ctrl3Keep: "Vina, AutoDock4/GPU y GNINA conservan sus unidades. Las campañas pareadas de CPU se comparan con la correlación de Spearman. La beta no combina puntuaciones.",
  ctrl4Title: "RMSD cristalográfico in-place",
  ctrl4Keep: "El RMSD de átomos pesados considera la simetría y se calcula en el marco cristalográfico sin superponer las poses. Se evalúan por separado la pose más cercana y la mejor puntuada.",
  ctrl5Title: "Métodos de la campaña",
  ctrl5Keep: "La campaña conserva los compuestos fallidos y sin puntuación. Ankora redacta los métodos a partir de los registros y señala los datos ausentes.",
  filtersAlt: "Esquema del filtrado, selección explícita y preparación independiente de confórmeros; no es un resultado calculado",
  filtersCaption: "Esquema ilustrativo del flujo de trabajo",
  filterTitle: "(a) Filtrado.",
  filterCopy: "Reglas Lipinski, Veber, Ghose, Muegge, QED y alertas PAINS/Brenk definen un manifiesto registrado sin alterar la biblioteca original.",
  chemistryTitle: "(b) Confórmero.",
  chemistryCopy: "Revisa la carga y la estereoquímica. Genera estructuras 3D con ETKDGv3, minimiza con MMFF y escribe el PDBQT con Meeko.",
  parallelTitle: "(c) Presupuesto paralelo.",
  parallelCopy: "Preparación multinúcleo acotada y seguimiento por molécula mantienen cada fallo visible en el registro de la campaña.",
  table2Caption: "Tabla 2 · Motores locales de docking",
  colEngine: "Motor",
  colVersion: "Versión",
  colPlatform: "Plataformas y ejecución",
  colScale: "Escala nativa",
  vinaCopy: "Windows 11 x64 y Linux · docking y screening multinúcleo acotado en CPU",
  vinaScale: "Vina kcal/mol",
  cpuCopy: "Windows 11 x64 y Linux · CPU · mapas AutoGrid4 reutilizables y comparación Spearman",
  ad4Scale: "AD4 kcal/mol · clústeres",
  gpuCopy: "OpenCL compatible en Windows y CUDA 12 en Linux (sm_75–sm_120)",
  adgpuScale: "Familia AD4 · ejecuciones",
  gninaCopy: "Linux x86_64 RC · CPU y CUDA 12.8 · refinamiento CUDA y ensambles CNN",
  gninaScale: "CNNscore · CNNaffinity · CNN_VS",
  engineNote: "GNINA 1.3.3 solo está disponible en Linux con el paquete opcional. Las puntuaciones de Vina, las energías de AutoDock4 y las métricas de GNINA no son intercambiables. En GPU los resultados pueden variar entre ejecuciones.",
  scienceIntro: "Los informes públicos incluyen los protocolos, los resultados cercanos al umbral y los fallos de muestreo y clasificación.",
  table3Caption: "Tabla 3 · Alcance de la evidencia",
  colRecord: "Registro",
  colScope: "Alcance y limitaciones declaradas",
  colStatus: "Estado",
  colSource: "Fuente",
  sciGroup: "Registros de validación científica",
  case1Copy: "Los estados químicos de los ligandos no son directamente comparables. Hay datos incompletos del RMSD histórico de Vina.",
  case1Status: "Congelado, con límites conocidos",
  openRecord: "Registro",
  case2Copy: "El mejor RMSD de Vina fue 2.0596 Å. AutoDock4 en CPU encontró una pose de 1.2274 Å en quinto lugar. Ninguna de las seis corridas en GPU recuperó una pose por debajo de 2 Å.",
  case2Status: "Protocolo completado",
  case3Copy: "Señal retrospectiva modesta con Vina en tres blancos. ROC-AUC macro de 0.6645 (IC 95 % de 0.6211 a 0.7065). Los 165 compuestos sin puntuación eran inactivos y empataron al final, lo que puede favorecer el ranking.",
  case3Status: "Cohorte retrospectiva",
  engGroup: "Verificación de ingeniería de plataforma",
  platformRow: "Windows y Linux",
  case4Copy: "Matriz de capacidades y pruebas automatizadas en Windows 11 x64 y Linux WSL2/WSLg; la estación Linux física sin WSL (Gate D6) sigue pendiente.",
  case4Status: "Linux RC · Gate D6 pendiente",
  openMatrix: "Matriz",
  devBench: "Evaluación de v0.2",
  case5Copy: "Las comparaciones con DockM8 v1.1.1 y AMDockVS v0.14.1 cubren un subconjunto distinto de LIT-PCBA y casos de ajuste inducido. La versión en desarrollo incluye cadenas laterales flexibles, controles de poses y consenso de rankings. Estas funciones aún no están en los instaladores v0.1.0-beta.2.",
  case5Status: "En desarrollo",
  scienceBoundary: "Las puntuaciones y los diagramas de contactos no demuestran afinidad ni actividad biológica. Estos ensayos retrospectivos no permiten generalizar los resultados a otros blancos o compuestos nuevos.",
  allEvidence: "Validación científica ↗",
  platformStatusLink: "Sistemas compatibles ↗",
  devSource: "Historial de desarrollo de v0.2 (PR #2)",
  indexLink: "Todos los informes de validación",
  howToCite: "Cita la versión que usaste y cada motor en la sección de métodos",
  provenanceLink: "Huellas digitales de archivos y datos de versión",
  winSourcesLink: "Fuentes de terceros para Windows (.zip, 232 MiB)",
};

function originalText(node) {
  // Closed disclosures have no rendered innerText. Read the source, retaining
  // intentional line breaks, before switching languages without changing it.
  const copy = node.cloneNode(true);
  for (const br of copy.querySelectorAll("br")) br.replaceWith("\n");
  return copy.textContent;
}

const english = Object.fromEntries([...document.querySelectorAll("[data-i18n]")].map(node => [node.dataset.i18n, originalText(node)]));
english.restart = "First step";
for (const node of document.querySelectorAll("[data-alt-i18n]")) english[node.dataset.altI18n] = node.alt;
for (const node of document.querySelectorAll("[data-label-i18n]")) english[node.dataset.labelI18n] ??= node.getAttribute("aria-label");

const stages = {
  inspect: {
    image: "structure.jpg",
    size: [1920, 1200],
    number: "01",
    sha256: "d61219bb0bbbe51c8842e3e0bdbcb67687e61a2a2a43798f0d73ae6314de8f6a",
    context: { en: "Windows 11 x64", es: "Windows 11 x64" },
    video: "walkthrough-01-inspect.mp4",
    videoSize: [1280, 720],
    videoSha256: "d8c544a2889b23a1c8e7bef504fd44363e07b07f33aab95783b018e2b129f5ba",
    videoContext: { en: "Windows 11 x64 · 7AQF walkthrough", es: "Windows 11 x64 · tutorial 7AQF" },
    videoCaption: {
      en: "Walkthrough · 7AQF · 3D structure & RV2 A:401 inspection",
      es: "Tutorial real · 7AQF · Inspección 3D de la estructura y RV2 A:401",
    },
    videoAlt: {
      en: "Recorded Ankora Structure workspace walkthrough orbiting 7AQF and focusing co-crystallized ligand RV2 A:401",
      es: "Grabación real del espacio Structure en Ankora orbitando 7AQF y enfocando el ligando cocristalizado RV2 A:401",
    },
    en: {
      title: "Explore your protein",
      description: "Open a PDB or mmCIF file, or find a structure by ID. Check for missing atoms and inspect the bound ligand in 3D.",
      caption: "Actual interface · 7AQF · Structure inspection",
      alt: "Actual Ankora Structure workspace inspecting the deposited 7AQF structure",
    },
    es: {
      title: "Explora tu proteína",
      description: "Abre un archivo PDB o mmCIF, o busca una estructura por su identificador. Revisa si faltan átomos y observa el ligando unido en 3D.",
      caption: spanish.stageCaption,
      alt: "Interfaz real de Ankora: inspección de la estructura depositada 7AQF",
    },
  },
  prepare: {
    image: "receptor.jpg",
    size: [1920, 1200],
    number: "02",
    sha256: "b684821fe48b0ec11c778417caa4aa772c689a9f6327a840514496dabdf23b08",
    context: { en: "Windows 11 x64", es: "Windows 11 x64" },
    video: "walkthrough-02-prepare.mp4",
    videoSize: [1280, 720],
    videoSha256: "b94f3aa492b26eab4f56fc6a47da54d0ba117e456caeb44e5ab432f3ab0e328e",
    videoContext: { en: "Windows 11 x64 · 7AQF walkthrough", es: "Windows 11 x64 · tutorial 7AQF" },
    videoCaption: {
      en: "Walkthrough · 7AQF · Explicit receptor decisions & 3D overlay",
      es: "Tutorial real · 7AQF · Decisiones del receptor y superposición 3D",
    },
    videoAlt: {
      en: "Recorded Ankora Receptor workspace walkthrough showing structural observations, PROPKA states and prepared/original 3D overlay",
      es: "Grabación real del espacio Receptor en Ankora mostrando observaciones estructurales, estados PROPKA y superposición 3D",
    },
    en: {
      title: "Prepare the receptor",
      description: "Select chains, keep or remove water molecules and review suggested repairs. Compare the prepared receptor with the original.",
      caption: "Actual interface · 7AQF · Explicit receptor preparation",
      alt: "Actual Ankora receptor workspace with structural observations and preparation decisions",
    },
    es: {
      title: "Prepara el receptor",
      description: "Elige las cadenas, decide qué moléculas de agua conservar y revisa las reparaciones sugeridas. Compara el receptor preparado con el original.",
      caption: "Interfaz real · 7AQF · Preparación explícita del receptor",
      alt: "Interfaz real de Ankora: observaciones estructurales y decisiones de preparación del receptor",
    },
  },
  define: {
    image: "binding-site.jpg",
    size: [1920, 1200],
    number: "03",
    sha256: "0014f046adab8d677c486c96242f0d5f220a11078afabf9b4e965e774dcc3706",
    context: { en: "Windows 11 x64", es: "Windows 11 x64" },
    video: "walkthrough-03-define.mp4",
    videoSize: [1280, 720],
    videoSha256: "b7928144913bd8af40993664c85f25e09252964a6e8d3fecba036a6c63270639",
    videoContext: { en: "Windows 11 x64 · 7AQF walkthrough", es: "Windows 11 x64 · tutorial 7AQF" },
    videoCaption: {
      en: "Walkthrough · 7AQF · Binding-site box from RV2 A:401 (5 Å)",
      es: "Tutorial real · 7AQF · Caja de búsqueda desde RV2 A:401 (5 Å)",
    },
    videoAlt: {
      en: "Recorded Ankora Binding site walkthrough generating and orbiting an 8,289.6 cubic angstrom search box around RV2 A:401",
      es: "Grabación real del espacio Binding site en Ankora generando y orbitando la caja de búsqueda alrededor de RV2 A:401",
    },
    en: {
      title: "Choose where to dock",
      description: "Start with a known ligand or select residues. Move and resize the search box directly on the 3D structure.",
      caption: "Actual interface · 7AQF · Editable binding-site box",
      alt: "Actual Ankora binding-site workspace with a visible orange search box and explicit coordinates",
    },
    es: {
      title: "Define el sitio de unión",
      description: "Parte de un ligando conocido o selecciona residuos. Mueve y ajusta la caja de búsqueda sobre la estructura 3D.",
      caption: "Interfaz real · 7AQF · Caja de búsqueda editable",
      alt: "Interfaz real de Ankora: caja de búsqueda naranja y coordenadas explícitas del sitio de unión",
    },
  },
  screen: {
    image: "gnina-screening.png",
    size: [1280, 800],
    number: "04",
    sha256: "ae45c1cdf7633d0cb6d551f319775b0104ae783d0b8f7d7c95e2ecece84842e6",
    context: { en: "Linux x86_64 WSLg · GNINA 1.3.3 CUDA", es: "Linux x86_64 WSLg · GNINA 1.3.3 CUDA" },
    video: "walkthrough-04-docking.mp4",
    videoSize: [1280, 720],
    videoSha256: "00b539a2e5165bb1726ec429ba35dc701454198e5ce888efa1361b396b6b829f",
    videoContext: { en: "Windows 11 x64 · AutoDock Vina 1.2.7", es: "Windows 11 x64 · AutoDock Vina 1.2.7" },
    videoCaption: {
      en: "Walkthrough · 7AQF · Vina 1.2.7 execution, poses & CLI (Still shows Linux GNINA screening)",
      es: "Tutorial real · 7AQF · Ejecución Vina 1.2.7, poses y CLI (Captura muestra GNINA en Linux)",
    },
    videoAlt: {
      en: "Recorded Ankora Docking walkthrough running AutoDock Vina 1.2.7 on 7AQF/RV2, toggling poses in 3D and inspecting the reproducible CLI command",
      es: "Grabación real del espacio Docking en Ankora ejecutando AutoDock Vina 1.2.7 sobre 7AQF/RV2, alternando poses en 3D y mostrando el comando CLI",
    },
    en: {
      title: "Run a docking experiment",
      description: "Choose a single ligand or a library. Follow the calculation, check individual scores and inspect the poses each engine returns.",
      caption: "Actual Linux WSLg interface · GNINA 1.3.3 CUDA screening on 1HSG",
      alt: "Actual Ankora Linux WSLg interface showing an 11-compound GNINA 1.3.3 CUDA screening campaign on 1HSG with separate CNN and energy columns",
    },
    es: {
      title: "Ejecuta el docking",
      description: "Elige un ligando o una biblioteca. Sigue el cálculo, consulta las puntuaciones y examina las poses que devuelve cada motor.",
      caption: "Interfaz real en Linux WSLg · Screening CUDA con GNINA 1.3.3 sobre 1HSG",
      alt: "Interfaz real de Ankora en Linux WSLg mostrando una campaña CUDA de 11 compuestos con GNINA 1.3.3 sobre 1HSG y columnas CNN y de energía separadas",
    },
  },
  redock: {
    image: "redocking.jpg",
    size: [1297, 656],
    number: "05",
    sha256: "e2d039f96ff5a7b9822ecddcf908bc87d8064f137426f81366e4002f4006224d",
    context: { en: "Windows 11 x64", es: "Windows 11 x64" },
    video: "walkthrough-05-redock.mp4",
    videoSize: [1280, 720],
    videoSha256: "9f99e809b30729de249877d55fde23d16e6f3568b0cd54c795e208bada45f475",
    videoContext: { en: "Windows 11 x64 · 7AQF walkthrough", es: "Windows 11 x64 · tutorial 7AQF" },
    videoCaption: {
      en: "Walkthrough · 7AQF · Separate Sampling vs Ranking RMSD verdicts",
      es: "Tutorial real · 7AQF · Veredictos separados de Sampling y Ranking RMSD",
    },
    videoAlt: {
      en: "Recorded Ankora Validation walkthrough inspecting separate Sampling and Ranking verdicts and in-place heavy-atom RMSD per pose",
      es: "Grabación real del espacio Validation en Ankora inspeccionando veredictos separados de Sampling y Ranking y RMSD in-place por pose",
    },
    en: {
      title: "Compare with the crystal",
      description: "Did the engine find a pose close to the crystal structure? Did it rank that pose first? Redocking lets you check both.",
      caption: "Actual interface · 7AQF · Redocking (Sampling passed, Ranking failed)",
      alt: "Actual Ankora Validation workspace reopening SERPINE1 7AQF/RV2 AutoDock 4.2.6 redocking with Sampling Passed at 0.454 Å and Ranking Failed at 3.139 Å",
    },
    es: {
      title: "Compara con el cristal",
      description: "¿Encontró el motor una pose cercana a la cristalográfica? ¿La colocó en primer lugar? El redocking te permite comprobar ambas cosas.",
      caption: "Interfaz real · 7AQF · Redocking (Sampling aprobado, Ranking fallido)",
      alt: "Interfaz real de Ankora mostrando la validación por redocking de SERPINE1 7AQF/RV2 en AutoDock 4.2.6 con Sampling aprobado a 0.454 Å y Ranking fallido a 3.139 Å",
    },
  },
  review: {
    image: "pose-review.jpg",
    size: [1672, 1303],
    number: "06",
    sha256: "83a18ac0ff45fa70817013302269512c82e5569ad1bf08493cea8883fc167317",
    context: { en: "Windows 11 x64", es: "Windows 11 x64" },
    video: "walkthrough-06-review.mp4",
    videoSize: [1280, 720],
    videoSha256: "cf4e16642f343a515162941a428f6d5db05ec76dab809870df8e2d591cf24d45",
    videoContext: { en: "Windows 11 x64 · ProLIF 2.2.1", es: "Windows 11 x64 · ProLIF 2.2.1" },
    videoCaption: {
      en: "Walkthrough · 7AQF · Coupled 3D pose & 2D ProLIF 2.2.1 contacts",
      es: "Tutorial real · 7AQF · Pose 3D y contactos 2D ProLIF 2.2.1 vinculados",
    },
    videoAlt: {
      en: "Recorded Ankora Results walkthrough linking the 3D pocket pose with the 2D ProLIF 2.2.1 skeletal interaction diagram and residue focus",
      es: "Grabación real del espacio Results en Ankora vinculando la pose 3D del bolsillo con el diagrama 2D de interacciones ProLIF 2.2.1",
    },
    en: {
      title: "Explore a binding pose",
      description: "Select a contact in the 2D diagram to find the residue in 3D. Save the figure or export the complex as a PDB file.",
      caption: "Actual interface · 7AQF · Exact-pose interaction review",
      alt: "Actual Ankora exact-pose review with linked 3D view and skeletal 2D interaction diagram",
    },
    es: {
      title: "Examina una pose",
      description: "Selecciona un contacto del diagrama 2D para ver el residuo en 3D. Guarda la figura o exporta el complejo en formato PDB.",
      caption: "Interfaz real · 7AQF · Revisión de interacciones de una pose exacta",
      alt: "Interfaz real de Ankora: revisión de una pose con visor 3D y diagrama de interacciones 2D vinculados",
    },
  },
  methods: {
    image: "methods.jpg",
    size: [560, 702],
    number: "07",
    sha256: "4c21d9cd7d82d8455bcba3523c814628fa3a1ebd9ac10a5535111694a4b03026",
    context: { en: "Windows 11 x64", es: "Windows 11 x64" },
    video: "walkthrough-07-methods.mp4",
    videoSize: [1280, 720],
    videoSha256: "f63e56c09063246c1eff482c7de6e403b2f72246b2467953344829185b000e5f",
    videoContext: { en: "Windows 11 x64 · Export v4 & Methods", es: "Windows 11 x64 · Export v4 y Methods" },
    videoCaption: {
      en: "Walkthrough · 7AQF · Export v4 bundle & record-derived Methods",
      es: "Tutorial real · 7AQF · Paquete Export v4 y sección Methods",
    },
    videoAlt: {
      en: "Recorded Ankora Export walkthrough reviewing Export v4 bundle options and scrolling the zero-gap record-derived Methods section",
      es: "Grabación real del espacio Export en Ankora revisando opciones de Export v4 y la sección Methods derivada de registros",
    },
    en: {
      title: "Draft your Methods section",
      description: "Review the settings, versions and references recorded for this run. Copy a draft for your paper or export the campaign for a colleague.",
      caption: "Actual interface · 7AQF · Record-derived Methods section",
      alt: "Actual Ankora Results inspector rendering the record-derived 7AQF AutoDock Vina 1.2.7 Methods section with 8 cited tools",
    },
    es: {
      title: "Redacta tus métodos",
      description: "Consulta los parámetros, versiones y referencias de esta ejecución. Copia un borrador para tu artículo o exporta la campaña para compartirla.",
      caption: "Interfaz real · 7AQF · Sección Methods derivada de registros",
      alt: "Interfaz real de Ankora mostrando la sección Methods derivada de registros de AutoDock Vina 1.2.7 en 7AQF con 8 herramientas citadas",
    },
  },
};

const onHome = !!document.querySelector("#workbench");
const crossLinks = [...document.querySelectorAll('a[href^="./"], a[href^="science.html"]')];
const stageNames = Object.keys(stages);
const reducedMotionQuery = matchMedia("(prefers-reduced-motion: reduce)");
let language = new URL(location.href).searchParams.get("lang") === "es" ? "es" : "en";
let currentStage = "inspect";
let plateMode = reducedMotionQuery.matches ? "still" : "motion";
// Keep previously shared links to research sections useful after the split.
function forwardScienceAnchor() {
  if (onHome && ["#science", "#screening", "#control"].includes(location.hash)) {
    location.replace("science.html" + location.search + location.hash);
  }
}
window.addEventListener("hashchange", forwardScienceAnchor);
forwardScienceAnchor();
const translate = key => (language === "es" ? spanish[key] : english[key]) ?? english[key] ?? key;
const dialog = document.querySelector("#screenshot-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogVideo = document.querySelector("#dialog-video");
const tablist = document.querySelector(".workflow-tabs");
let dialogCaptionKey = "stageCaption";
let dialogMode = plateMode;

function shortProvenance(stage, mode = plateMode) {
  const hash = mode === "motion" ? stage.videoSha256 : stage.sha256;
  const file = mode === "motion" ? stage.video : stage.image;
  const ctx = mode === "motion" ? stage.videoContext[language] : stage.context[language];
  const shortHash = `${hash.slice(0, 8)}…${hash.slice(-4)}`;
  return `${file} · ${ctx} · content id sha256:${shortHash}`;
}

function fullProvenance(stage, mode = plateMode) {
  const note = language === "es"
    ? "identifica los bytes del archivo; no acredita validez química"
    : "identifies file bytes; does not establish chemical validity";
  const file = mode === "motion" ? stage.video : stage.image;
  const dims = mode === "motion" ? stage.videoSize : stage.size;
  const hash = mode === "motion" ? stage.videoSha256 : stage.sha256;
  return `${file} (${dims[0]}×${dims[1]}) · sha256:${hash} — ${note}`;
}

function caption(key, mode = plateMode) {
  if (key === "stageCaption") {
    return mode === "motion" ? stages[currentStage].videoCaption[language] : stages[currentStage][language].caption;
  }
  return translate(key);
}

function syncPlateModeButtons() {
  for (const btn of document.querySelectorAll("[data-plate-mode]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.plateMode === plateMode));
  }
}

const preview = document.querySelector("#workflow-video");
let videoVisible = false;
function playVideo(video) {
  video.play().catch(error => {
    if (error.name !== "AbortError" && video === preview && !video.hidden) setPlateMode("still");
  });
}
if (preview) {
  preview.addEventListener("error", () => setPlateMode("still"));
  new IntersectionObserver(([entry]) => {
    videoVisible = entry.isIntersecting;
    if (videoVisible && !preview.hidden && !dialog.open) playVideo(preview);
    else preview.pause();
  }).observe(document.querySelector(".plate-viewport"));
}

function showStage(name, focus = false) {
  currentStage = name;
  const stage = stages[name];
  const content = stage[language];
  const stageIdx = stageNames.indexOf(name);
  document.querySelector("#next-stage span").textContent = stageIdx === stageNames.length-1 ? translate("restart") : translate("next");

  for (const tab of document.querySelectorAll("[data-stage]")) {
    const selected = tab.dataset.stage === name;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focus) tab.focus();
    if (selected && tablist.scrollWidth > tablist.clientWidth) {
      tablist.scrollLeft += tab.getBoundingClientRect().left - tablist.getBoundingClientRect().left
        + (tab.clientWidth - tablist.clientWidth)/2;
    }
  }

  document.querySelector("#workflow-panel").setAttribute("aria-labelledby", `tab-${name}`);
  document.querySelector(".stage-index").textContent = `${stage.number} / 07`;
  document.querySelector("#stage-title").textContent = content.title;
  document.querySelector("#stage-description").textContent = content.description;

  const image = document.querySelector("#workflow-image");
  const video = document.querySelector("#workflow-video");
  image.src = `assets/${stage.image}`;
  image.alt = content.alt;
  [image.width, image.height] = stage.size;
  video.setAttribute("aria-label", stage.videoAlt[language]);
  [video.width, video.height] = stage.videoSize;

  syncPlateModeButtons();
  if (plateMode === "motion") {
    image.hidden = true;
    video.hidden = false;
    const nextVideoSrc = `assets/${stage.video}`;
    if (video.dataset.activeSrc !== nextVideoSrc) {
      video.src = nextVideoSrc;
      video.dataset.activeSrc = nextVideoSrc;
      video.load();
    }
    // Stage four deliberately pairs a Windows Vina video with a Linux GNINA still.
    video.poster = name === "screen" ? "" : image.src;
    if (videoVisible) playVideo(video);
  } else {
    video.pause();
    video.hidden = true;
    image.hidden = false;
  }

  document.querySelector("#stage-caption").textContent = caption("stageCaption", plateMode);
  document.querySelector("#stage-provenance").textContent = shortProvenance(stage, plateMode);
}

function setPlateMode(next) {
  plateMode = next === "still" ? "still" : "motion";
  if (onHome) showStage(currentStage);
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = translate(node.dataset.i18n);
  for (const node of document.querySelectorAll("[data-alt-i18n]")) node.alt = translate(node.dataset.altI18n);
  for (const node of document.querySelectorAll("[data-label-i18n]")) node.setAttribute("aria-label", translate(node.dataset.labelI18n));
  for (const button of document.querySelectorAll("[data-lang]")) button.setAttribute("aria-pressed", String(button.dataset.lang === next));
  document.querySelector("#site-nav").setAttribute("aria-label", next === "es" ? "Navegación principal" : "Main navigation");
  tablist?.setAttribute("aria-label", next === "es" ? "Explorar el flujo de Ankora" : "Explore the Ankora workflow");
  document.querySelector(".language-switch").setAttribute("aria-label", next === "es" ? "Idioma" : "Language");
  document.querySelector(".brand").setAttribute("aria-label", next === "es" ? "Inicio de Ankora" : "Ankora home");
  document.title = onHome
    ? (next === "es" ? "Ankora — Docking molecular y cribado virtual" : "Ankora — Molecular docking and virtual screening")
    : (next === "es" ? "Ankora — Ciencia y validación" : "Ankora — Science and validation");
  for (const link of crossLinks) {
    const target = new URL(link.href);
    if (next === "es") target.searchParams.set("lang", "es");
    else target.searchParams.delete("lang");
    link.href = target.href;
  }
  if (!onHome) return;
  showStage(currentStage);
  if (dialog.open) {
    const stage = stages[currentStage];
    dialogVideo.setAttribute("aria-label", stage.videoAlt[language]);
    dialogImage.alt = stage[language].alt;
    document.querySelector("#dialog-caption").textContent = caption(dialogCaptionKey, dialogMode);
    document.querySelector("#dialog-provenance").textContent = fullProvenance(stage, dialogMode);
  }
}

for (const button of document.querySelectorAll("[data-lang]")) button.addEventListener("click", () => {
  setLanguage(button.dataset.lang);
  const url = new URL(location.href);
  if (language === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", "es");
  history.replaceState(null, "", url);
});

function moveStage(delta) {
  const index = stageNames.indexOf(currentStage);
  showStage(stageNames[(index + delta + stageNames.length) % stageNames.length]);
}
document.querySelector("#prev-stage")?.addEventListener("click", () => moveStage(-1));
document.querySelector("#next-stage")?.addEventListener("click", () => moveStage(1));

for (const tab of document.querySelectorAll("[data-stage]")) {
  tab.addEventListener("click", () => showStage(tab.dataset.stage));
  tab.addEventListener("keydown", event => {
    const index = stageNames.indexOf(currentStage);
    const destination = event.key === "ArrowRight"
      ? (index + 1) % stageNames.length
      : event.key === "ArrowLeft"
        ? (index + stageNames.length - 1) % stageNames.length
        : event.key === "Home"
          ? 0
          : event.key === "End"
            ? stageNames.length - 1
            : null;
    if (destination !== null) {
      event.preventDefault();
      showStage(stageNames[destination], true);
    }
  });
}

for (const button of document.querySelectorAll("[data-plate-mode]")) {
  button.addEventListener("click", () => setPlateMode(button.dataset.plateMode));
}
reducedMotionQuery.addEventListener("change", event => setPlateMode(event.matches ? "still" : "motion"));

const menu = document.querySelector("[data-js-menu]");
const header = document.querySelector(".site-header");
function closeMenu() {
  header.classList.remove("nav-open");
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  menu.setAttribute("aria-expanded", String(open));
});
for (const link of document.querySelectorAll("#site-nav a")) link.addEventListener("click", closeMenu);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && header.classList.contains("nav-open")) {
    closeMenu();
    menu.focus();
  }
});
matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

for (const button of document.querySelectorAll("[data-lightbox-target]")) button.addEventListener("click", () => {
  const stage = stages[currentStage];
  dialogMode = plateMode;
  dialogCaptionKey = button.dataset.caption;
  if (dialogMode === "motion") {
    dialogImage.hidden = true;
    dialogVideo.hidden = false;
    const nextVideoSrc = `assets/${stage.video}`;
    if (dialogVideo.dataset.activeSrc !== nextVideoSrc) {
      dialogVideo.src = nextVideoSrc;
      dialogVideo.dataset.activeSrc = nextVideoSrc;
      dialogVideo.load();
    }
    dialogVideo.setAttribute("aria-label", stage.videoAlt[language]);
    const playAttempt = dialogVideo.play();
    if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(() => {});
  } else {
    dialogVideo.pause();
    dialogVideo.hidden = true;
    dialogImage.hidden = false;
    const source = document.getElementById(button.dataset.lightboxTarget);
    dialogImage.src = source.src;
    dialogImage.alt = source.alt;
  }
  document.querySelector("#dialog-caption").textContent = caption(dialogCaptionKey, dialogMode);
  document.querySelector("#dialog-provenance").textContent = fullProvenance(stage, dialogMode);
  preview.pause();
  dialog.showModal();
});

dialog?.addEventListener("close", () => {
  dialogVideo.pause();
  if (videoVisible && !preview.hidden) playVideo(preview);
});
document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

for (const node of document.querySelectorAll("[data-js-menu], [data-js-languages], [data-js-plate-modes]")) node.hidden = false;

const visitorImage = document.querySelector("#visitor-widget img");
function visitorUnavailable() {
  document.querySelector("#visitor-widget").hidden = true;
  document.querySelector("#visitor-unavailable").hidden = false;
}
if (visitorImage) {
  visitorImage.addEventListener("error", visitorUnavailable);
  if (visitorImage.complete && visitorImage.naturalWidth === 0) visitorUnavailable();
}

setLanguage(language);
