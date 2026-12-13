/* ==========================================================================
   Alessandro Altamirano — Portfolio Interactive Script
   CLI Engine, View Toggling, i18n Translation, Theme Switcher & Contact Handler
   ========================================================================== */
if (typeof window !== 'undefined') {
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
}

// --- Translation Dictionary (i18n) ---
const T = {
  es: {
    profile: '// perfil profesional',
    starLabels: {
      close: 'Cerrar caso de estudio',
      role: 'Mi aporte',
      scope: 'Alcance',
      caseType: 'Tipo de proyecto',
      deliverable: 'Entregable clave',
      evidence: 'Evidencia y alcance de los resultados',
      repository: 'Explorar repositorio',
      linkedinPost: 'Publicación técnica en LinkedIn',
      launchDemo: 'Abrir simulador 3D en vivo',
      stack: 'Herramientas del proyecto',
      navigation: 'Explorar el caso',
      summary: 'El proyecto en breve',
      metrics: 'Indicadores y evidencia',
      codeNote: 'Fragmento ilustrativo de la lógica técnica. Revisa el repositorio público cuando esté disponible para inspeccionar la implementación completa.',
      switcherLabel: 'Cambiar caso de estudio',
      prevCase: 'Caso anterior',
      nextCase: 'Siguiente caso',
      beforeAfterTitle: 'Comparativa operativa: Antes vs. Después (AS-IS → TO-BE)',
      colDimension: 'Dimensión',
      colBefore: 'Antes (AS-IS)',
      colAfter: 'Después (TO-BE)',
      colImpact: 'Impacto / Evidencia',
      copyCode: 'Copiar código',
      copiedCode: '✓ Código copiado al portapapeles',
      codeTakeaways: 'Decisiones técnicas clave',
      phasePrefix: 'FASE',
      lessonInsight: 'Aprendizaje clave',
      lessonChallenge: 'Desafío y trade-off',
      lessonNext: 'Siguiente iteración (V2)',
      badgeMeasured: 'Medido',
      badgeVerified: 'Verificado',
      badgeReported: 'Reportado',
      badgeEstimated: 'Estimado',
      badgeArchitecture: 'Arquitectura'
    },
    available: 'Abierto a prácticas y posiciones junior',
    role: 'Industrial Engineering<br><span>Data · Automation · Operations<br>Supply Chain · Logística · Planeamiento</span>',
    aboutNav: 'acerca de mí',
    casesNav: 'casos de estudio',
    recruiterNav: 'vista reclutador',
    credentialsNav: 'formación & herramientas',
    contactNav: 'contacto',
    catNav: 'gatito 3D',
    recruiterMode: 'modo reclutador',
    hero: 'Convierto procesos<br><em class="accent">en sistemas más claros.</em>',
    lead: 'Estudiante de Ingeniería Industrial (10.º ciclo) en Lima. Busco prácticas preprofesionales o posiciones junior en operaciones, logística, Supply Chain y analítica de datos.',
    invoices: 'facturas gestionadas<br>por semana',
    costs: 'costos por<br>desabastecimiento',
    time: 'tiempo de descarga<br>optimizado',
    explore: 'explorar casos',
    download: 'ver CV',
    downloadCv: 'descargar',
    viewStar: 'ver desglose técnico STAR',
    simEyebrow: '// process_simulator',
    simTitle: 'Calculadora de Impacto Operativo',
    simIntro: 'Simula el impacto de automatizar flujos y digitalizar procesos en tu operación.',
    simVolLabel: 'Volumen semanal de registros / facturas',
    simTimeLabel: 'Tiempo promedio por tarea manual',
    simAutoLabel: 'Nivel de automatización objetivo',
    simPresetLabel: 'Escenarios rápidos:',
    simStatHours: 'Horas hombre ahorradas al mes',
    simSubHours: '≈ 12 jornadas laborales recuperadas',
    simStatSpeed: 'Velocidad de procesamiento',
    simSubSpeed: 'Reducción del 75% en tiempo de ciclo',
    simStatSavings: 'Ahorro operativo estimado',
    simSubSavings: 'Basado en costo estándar de $10/hora',
    cases: 'Casos de estudio',
    caseIntro: 'Resultados aplicados en datos, automatización, analítica y operaciones.',
    primaxKicker: 'INTELIGENCIA TERRITORIAL & CONTROL B2B · PRIMAX ECUADOR',
    primaxTitle: 'Dashboard de Ubicación de Clientes y Asignación de Asesores por Región',
    primaxText: 'Dashboard interactivo en Power BI para que los asesores comerciales ubiquen a sus clientes por región en el mapa, verificando asesores en Primax Solutions y auditando 100–200 facturas en SAP.',
    primaxResult: 'Geolocalización ágil de clientes para la fuerza de ventas y 100% de cumplimiento en SLA operativo.',
    primaxScope: 'Proyecto de impacto interno · PRIMAX Ecuador',
    etlKicker: 'ETL & DATA PIPELINE · PYTHON',
    etlTitle: 'Automatización de reportes logísticos (ETL)',
    etlText: 'Pipeline ETL en Python para extraer, limpiar, clasificar y consolidar registros logísticos, generar reportes ejecutivos en Excel y automatizar su envío por correo. El conjunto procesado incluía más de $323M USD en balances operativos.',
    etlDocsLabel: 'registros logísticos procesados',
    etlAmountLabel: 'USD en balances operativos',
    machineTitle: 'Análisis predictivo de fallas en máquinas',
    machineText: 'Modelo de Machine Learning e Inteligencia Artificial (regresión logística) para predecir fallas industriales.',
    mlKpiLabel: 'clasificación multivariable',
    mlCodeLabel: 'código modular',
    repository: 'ver repositorio',
    vasmadKicker: 'LOGÍSTICA · PROYECTO APLICADO',
    vasmadTitle: 'Optimización logística y automatización',
    vasmadText: 'Mapeo de procesos en Bizagi, eliminación de cuellos de botella, flujos automatizados para órdenes de compra y 5S.',
    costLabel: 'costos por desabastecimiento',
    timeLabel: 'tiempo de descarga',
    cosmosKicker: '3D WEBGL & ASTROFÍSICA · THREE.JS',
    cosmosTitle: 'Cosmic Atlas — Sistema Solar Interactivo 3D',
    cosmosText: 'Simulación orbital interactiva con texturas de alta resolución, cálculo de órbitas, shaders de atmósfera y controles cinemáticos en WebGL.',
    cosmosFpsLabel: 'renderizado fluido',
    cosmosBodiesLabel: 'física & órbitas',
    launchCosmos: 'explorar en 3D',
    cosmosLoading: 'CARGANDO MOTOR 3D COSMIC ATLAS...',
    cosmosLoadError: 'No se pudo cargar el motor 3D de Cosmic Atlas en este momento. Intenta nuevamente.',
    recruiterTitle: 'Perfil en 60 segundos',
    recruiterCta: 'perfil para reclutadores · 60 s',
    back: 'volver a terminal',
    focus: 'Enfoque',
    focusText: '<strong>Operaciones · Logística · Supply Chain · Analítica</strong><br>Estudiante de Ingeniería Industrial, 10.º ciclo, en Lima. Busco prácticas preprofesionales o posiciones junior; manejo Power BI, SQL, Python, Excel y mejora de procesos.',
    experience: 'Experiencia',
    experienceText: '<strong>PX Servicios Generales · PRIMAX Ecuador</strong><br>Practicante Preprofesional de Gestión Documental · nov. 2025 — abr. 2026<br><br><strong>PMO · Comunidad Estudiantil PMI</strong><br>Dirección de Proyectos · nov. 2025 — ago. 2026',
    contactMe: 'contactarme',
    terminalTitle: 'Explora el perfil',
    terminalIntro: 'Usa la terminal para conocer más o escribe un comando.',
    clear: 'limpiar',
    welcome: 'Bienvenido.',
    welcomeText: 'Este es mi espacio de trabajo digital.',
    helpStart: 'Escribe <button class="quick-run" type="button" data-run="help">help</button> para ver los comandos disponibles.',
    quick: 'Comandos rápidos',
    credentials: 'Formación y herramientas',
    credIntro: 'Base técnica con foco en la mejora continua y certificaciones verificables.',
    education: 'EDUCACIÓN & GESTIÓN',
    degree: 'Ingeniería Industrial',
    university: 'Universidad Continental · 2022 — presente<br>Décimo ciclo',
    pmoDesc: '<strong>Miembro del Equipo PMO</strong><br>Comunidad Estudiantil PMI · nov. 2025 — ago. 2026<br><small class="muted">Planificación, control de cronogramas y metodología PMBOK.</small>',
    languages: 'Español nativo · Inglés intermedio',
    certPyTitle: 'Python para Análisis de Datos',
    certPySkills: 'Pandas · NumPy · Automatización · Scripting',
    certBiTitle: 'Power BI para Business Intelligence',
    certBiSkills: 'DAX · Power Query · Modelado Dimensional · Dashboards KPI',
    certExcelTitle: 'Excel Avanzado & Automatización',
    certExcelSkills: 'Tablas dinámicas · Fórmulas avanzadas · Macros/VBA · Análisis',
    certSqlTitle: 'SQL Associate',
    certSqlSkills: 'SQL · PostgreSQL · Análisis de datos',
    certSqlMeta: 'Expedida: ago. 2026 · Vence: ago. 2028 · ID: SQA0016606348599',
    contactTitle: '¿Tienes un reto?<br><em class="accent">Conversemos.</em>',
    contactIntro: 'Si buscas mejorar la visibilidad de datos, automatizar una tarea operativa o estructurar un proceso, escríbeme.',
    name: 'Nombre',
    email: 'Correo',
    message: 'Mensaje',
    send: 'enviar mensaje',
    note: 'Tu mensaje se valida contra bots con Cloudflare Turnstile y se guarda de forma segura en mi base de datos; solo yo puedo leerlo y no se comparte con terceros.',
    orEmail: '¿Prefieres el correo? Escríbeme directo ↗',
    formSending: 'enviando…',
    formSent: '✓ Mensaje enviado. Te responderé lo antes posible.',
    formError: 'No se pudo enviar. Escríbeme directo a alessandro.altamirano23@gmail.com.',
    formCaptchaRequired: 'Completa la verificación de seguridad (Cloudflare Turnstile) antes de enviar.',
    formCaptchaFailed: 'La verificación anti-bots falló o expiró. Inténtalo de nuevo o escríbeme a alessandro.altamirano23@gmail.com.',
    formCaptchaUnavailable: 'No se pudo cargar la verificación anti-bots (puede estar bloqueada por tu navegador). Escríbeme directo a alessandro.altamirano23@gmail.com.',
    formRateLimited: 'Demasiados envíos en poco tiempo. Espera unos minutos o escríbeme directo a alessandro.altamirano23@gmail.com.',
    footer: 'Diseñado con intención, datos y café.',
    termsNav: 'términos & privacidad',
    copiedToast: '✓ Copiado al portapapeles',
    lanyardRole: 'Ingeniería Industrial · Data & Ops',
    lanyardQr: 'ESCANEAR LINKEDIN ↗',
    lanyardHint: '✦ ARRASTRA / SUELTA LA TARJETA',
    lanyardStageAria: 'Tarjeta de perfil interactiva 3D de Alessandro Altamirano',
    lanyardCardAria: 'Tarjeta de perfil física 3D de Alessandro Altamirano. Arrastra o gira la tarjeta.',
    lanyardFlipAria: 'Girar tarjeta para ver el reverso',
    lanyardBackAria: 'Volver al frente de la tarjeta',
    terminalAiTitle: 'Alternar Bitácora Técnica',
    terminalInputPh: 'escribe un comando...',
    inProgressBadge: '● En curso (10° Ciclo)',
    lanyardFlipBtn: 'VER REVERSO · GIRAR 3D',
    lanyardBackFlipBtn: 'VOLVER AL FRENTE',
    lanyardPosterTag: 'AA · PERFIL / 2026',
    lanyardPosterPlace: 'LIMA / PERÚ',
    lanyardEduLabel: 'UNIVERSIDAD:',
    lanyardSpecLabel: 'ENFOQUE:',
    lanyardCoreLabel: 'CORE:',
    lanyardStatusLabel: 'ESTADO:',
    lanyardStatusVal: 'Disponible para retos',
    terminalModeLog: 'BITÁCORA',
    logPromptsTitle: '// BITÁCORAS & NOTAS DE CAMPO:',
    logChipPrimax: 'cat primax_log.md',
    logChipEtl: 'cat etl_pipeline.py',
    logChipVasmad: 'cat vasmad_mrp.md',
    logChipBizagi: 'cat bizagi_bpmn.md',
    logChipMl: 'cat ml_telemetry.py',
    credVerify: 'ver credencial',
    credTabPreview: 'Certificado',
    credModalClose: 'Cerrar visor de credenciales',
    credPrevAria: 'Credencial anterior',
    credNextAria: 'Siguiente credencial',
    credSwitchAria: 'Cambiar credencial',
    credCopyId: 'Copiar ID',
    credCopyUrl: 'Copiar enlace de verificación',
    credZoomIn: '+ Ampliar',
    credZoomOut: '− Ajustar',
    credIssuedLabel: 'Expedida',
    credExpiresLabel: 'Vence',
    credIdLabel: 'ID Credencial',
    credDurationLabel: 'Detalle',
    credRecipientLabel: 'Otorgado a',
    credVerifiedBadge: '● CREDENCIAL VERIFICADA',
    credNativeKicker: 'CERTIFICACIÓN OFICIAL VERIFICADA',
    credNativeNote: 'DataCamp restringe la incrustación externa en iframes; esta ficha muestra los datos oficiales verificados aquí mismo sin salir del portafolio.',
    certNasaTitle: 'Galactic Problem Solver',
    certNasaSkills: 'NASA Space Apps Challenge 2025 · Hackathon Internacional',
    certClaudeTitle: 'Claude Code in Action',
    certClaudeSkills: 'Ingeniería de contexto · Automatización con IA · Developer Workflow',
    crtPhosphorTag: 'FÓSFORO:',
    cosmosDiamLabel: 'DIÁMETRO',
    cosmosTempLabel: 'TEMP. SUPERFICIE',
    cosmosOrbitLabel: 'ESTADO ORBITAL',
    cosmosRealtime: 'TIEMPO REAL',
    cosmosDaySec: '1 DÍA / SEG',
    cosmosYear10s: '1 AÑO / 10S',
    cosmosPause: 'PAUSA',
    cosmosNow: 'AHORA',
    catCustTitle: 'Personalizar Gatito 3D',
    catCustActions: 'Acciones & Movimiento',
    catCustRoamOn: 'Paseando 🐾',
    catCustRoamOff: 'Pasear 🐾',
    catCustPet: 'Acariciar ♥',
    catCustYarn: 'Ovillo 🧶',
    catCustSleep: 'Siesta Zzz',
    catCustWake: 'Despertar ☀',
    catCustRender: 'Estilo visual',
    catCustHybrid: 'Híbrido',
    catCustDensity: 'Densidad ASCII',
    catCustFur: 'Pelaje',
    catCustEyes: 'Ojos',
    catCustCollar: 'Collar',
    catCustAccessories: 'Accesorios 3D',
    catAccNone: 'Ninguno',
    catAccVisor: 'Visor Cyber',
    catAccCrown: 'Corona 👑',
    catAccWizard: 'Mago 🎩',
    catAccGlasses: 'Lentes 🕶',
    catAccBowtie: 'Moño 🎀',
    catAccHalo: 'Halo ✨',
    catCustTweaks: 'Ajustes',
    catCustSize: 'Tamaño',
    catCustSpeed: 'Velocidad',
    catCustBase: 'Pedestal neón',
    catCustFollow: 'Seguir mouse',
    catCustSound: 'Sonido',
    catCustName: 'Nombre',
    catCustOpenLab: 'Lab 3D completo',
    catCustHide: 'Ocultar gato',
    catCustShow: 'Mostrar gato',
    catRestoreShow: 'Sacar gatito'
  },
  en: {
    profile: '// professional profile',
    starLabels: {
      close: 'Close case study',
      role: 'My contribution',
      scope: 'Scope',
      caseType: 'Project type',
      deliverable: 'Key deliverable',
      evidence: 'Evidence and result scope',
      repository: 'Explore repository',
      linkedinPost: 'Technical post on LinkedIn',
      launchDemo: 'Launch live 3D simulator',
      stack: 'Project tools',
      navigation: 'Explore this case',
      summary: 'Project at a glance',
      metrics: 'Metrics & evidence',
      codeNote: 'Illustrative technical snippet. Where available, inspect the public repository for the complete implementation.',
      switcherLabel: 'Switch case study',
      prevCase: 'Previous case',
      nextCase: 'Next case',
      beforeAfterTitle: 'Operational comparison: Before vs. After (AS-IS → TO-BE)',
      colDimension: 'Dimension',
      colBefore: 'Before (AS-IS)',
      colAfter: 'After (TO-BE)',
      colImpact: 'Impact / Evidence',
      copyCode: 'Copy code',
      copiedCode: '✓ Code copied to clipboard',
      codeTakeaways: 'Key technical decisions',
      phasePrefix: 'PHASE',
      lessonInsight: 'Key insight',
      lessonChallenge: 'Challenge & trade-off',
      lessonNext: 'Next iteration (V2)',
      badgeMeasured: 'Measured',
      badgeVerified: 'Verified',
      badgeReported: 'Reported',
      badgeEstimated: 'Estimated',
      badgeArchitecture: 'Architecture'
    },
    available: 'Open to internships and junior roles',
    role: 'Industrial Engineering<br><span>Data · Automation · Operations<br>Supply Chain · Logistics · Planning</span>',
    aboutNav: 'about me',
    casesNav: 'case studies',
    recruiterNav: 'recruiter view',
    credentialsNav: 'education & tools',
    contactNav: 'contact',
    catNav: '3D cat',
    recruiterMode: 'recruiter mode',
    hero: 'I turn processes<br><em class="accent">into clearer systems.</em>',
    lead: '10th-cycle Industrial Engineering student in Lima, seeking pre-professional internships or junior roles in Operations, Logistics, Supply Chain, and Data Analytics.',
    invoices: 'invoices handled<br>per week',
    costs: 'stockout costs<br>reduced',
    time: 'unloading time<br>optimized',
    explore: 'explore cases',
    download: 'view CV',
    downloadCv: 'download',
    viewStar: 'view technical STAR breakdown',
    simEyebrow: '// process_simulator',
    simTitle: 'Operational Impact Calculator',
    simIntro: 'Simulate the impact of workflow automation and digitizing processes in your operation.',
    simVolLabel: 'Weekly volume of invoices / records',
    simTimeLabel: 'Average time per manual task',
    simAutoLabel: 'Target automation rate',
    simPresetLabel: 'Quick scenarios:',
    simStatHours: 'Man-hours saved per month',
    simSubHours: '≈ 12 recovered work shifts',
    simStatSpeed: 'Processing speedup',
    simSubSpeed: '75% cycle time reduction',
    simStatSavings: 'Estimated operational savings',
    simSubSavings: 'Based on standard $10/hour baseline',
    cases: 'Case studies',
    caseIntro: 'Applied outcomes in data, automation, analytics and operations.',
    primaxKicker: 'TERRITORIAL INTELLIGENCE & B2B CONTROL · PRIMAX ECUADOR',
    primaxTitle: 'Advisor Dashboard: Client Geographic Location & Regional Allocation',
    primaxText: 'Interactive Power BI dashboard enabling sales advisors to locate their clients geographically by region, verifying advisors in Primax Solutions and auditing 100–200 invoices in SAP.',
    primaxResult: 'Fast client geolocation for sales advisors and 100% SLA compliance in operations.',
    primaxScope: 'Internal Corporate Project · PRIMAX Ecuador',
    etlKicker: 'ETL & DATA PIPELINE · PYTHON',
    etlTitle: 'Logistics Reporting Automation (ETL)',
    etlText: 'Python ETL pipeline to extract, clean, classify, and consolidate logistics records, generate executive Excel reports, and automate email delivery. The processed dataset included over $323M USD in operational balances.',
    etlDocsLabel: 'logistics records processed',
    etlAmountLabel: 'USD in operational balances',
    machineTitle: 'Predictive analysis of machine failures',
    machineText: 'Machine Learning and Artificial Intelligence (logistic regression) model analyzing sensor data to predict industrial machine failures.',
    mlKpiLabel: 'multivariate classification',
    mlCodeLabel: 'modular code',
    repository: 'view repository',
    vasmadKicker: 'LOGISTICS · APPLIED PROJECT',
    vasmadTitle: 'Logistics optimization and automation',
    vasmadText: 'Bizagi process modeling, bottleneck analysis, automated purchase-order workflows and 5S application in operations.',
    costLabel: 'stockout costs',
    timeLabel: 'unloading time',
    cosmosKicker: '3D WEBGL & ASTROPHYSICS · THREE.JS',
    cosmosTitle: 'Cosmic Atlas — Interactive 3D Solar System',
    cosmosText: 'Interactive orbital simulation featuring high-resolution planet textures, orbital physics, atmosphere shaders, and cinematic WebGL controls.',
    cosmosFpsLabel: 'smooth rendering',
    cosmosBodiesLabel: 'physics & orbits',
    launchCosmos: 'explore in 3D',
    cosmosLoading: 'LOADING COSMIC ATLAS 3D ENGINE...',
    cosmosLoadError: 'Unable to load the 3D Cosmic Atlas engine right now. Please try again.',
    recruiterTitle: 'Profile in 60 seconds',
    recruiterCta: 'recruiter profile · 60 sec',
    back: 'back to terminal',
    focus: 'Focus',
    focusText: '<strong>Operations · Logistics · Supply Chain · Analytics</strong><br>10th-cycle Industrial Engineering student in Lima, seeking pre-professional internships or junior roles. Skills include Power BI, SQL, Python, Excel, and process improvement.',
    experience: 'Experience',
    experienceText: '<strong>PX Servicios Generales · PRIMAX Ecuador</strong><br>Document Management Intern · Nov 2025 — Apr 2026<br><br><strong>PMO · PMI Student Community</strong><br>Project Management · Nov 2025 — Aug 2026',
    contactMe: 'contact me',
    terminalTitle: 'Explore the profile',
    terminalIntro: 'Use the terminal to learn more or type a command.',
    clear: 'clear',
    welcome: 'Welcome.',
    welcomeText: 'This is my digital workspace.',
    helpStart: 'Type <button class="quick-run" type="button" data-run="help">help</button> to see available commands.',
    quick: 'Quick commands',
    credentials: 'Education and tools',
    credIntro: 'A technical foundation focused on continuous improvement and verified credentials.',
    education: 'EDUCATION & MANAGEMENT',
    degree: 'Industrial Engineering',
    university: 'Universidad Continental · 2022 — present<br>10th semester',
    pmoDesc: '<strong>PMO Team Member</strong><br>PMI Student Community · Nov 2025 — Aug 2026<br><small class="muted">Planning, schedule control and PMBOK methodology.</small>',
    languages: 'Native Spanish · Intermediate English',
    certPyTitle: 'Python for Data Analytics',
    certPySkills: 'Pandas · NumPy · Automation · Scripting',
    certBiTitle: 'Power BI for Business Intelligence',
    certBiSkills: 'DAX · Power Query · Dimensional Modeling · KPI Dashboards',
    certExcelTitle: 'Advanced Excel & Automation',
    certExcelSkills: 'Pivot tables · Advanced formulas · Macros/VBA · Data analysis',
    certSqlTitle: 'SQL Associate',
    certSqlSkills: 'SQL · PostgreSQL · Data analysis',
    certSqlMeta: 'Issued: Aug 2026 · Expires: Aug 2028 · ID: SQA0016606348599',
    contactTitle: 'Have a challenge?<br><em class="accent">Let’s talk.</em>',
    contactIntro: 'If you want to make data more visible, automate an operational task or structure a process, get in touch.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'send message',
    note: 'Your message is checked against bots with Cloudflare Turnstile and stored securely in my own database; only I can read it and it is never shared with third parties.',
    orEmail: 'Prefer email? Write to me directly ↗',
    formSending: 'sending…',
    formSent: '✓ Message sent. I will get back to you as soon as possible.',
    formError: 'Could not send. Please email me directly at alessandro.altamirano23@gmail.com.',
    formCaptchaRequired: 'Please complete the security verification (Cloudflare Turnstile) before sending.',
    formCaptchaFailed: 'Anti-bot verification failed or expired. Please try again or email alessandro.altamirano23@gmail.com.',
    formCaptchaUnavailable: 'Could not load anti-bot verification (it may be blocked by your browser). Please email me directly at alessandro.altamirano23@gmail.com.',
    formRateLimited: 'Too many submissions in a short time. Please wait a few minutes or email alessandro.altamirano23@gmail.com directly.',
    footer: 'Designed with intention, data and coffee.',
    termsNav: 'terms & privacy',
    copiedToast: '✓ Copied to clipboard',
    lanyardRole: 'Industrial Engineering · Data & Ops',
    lanyardQr: 'SCAN LINKEDIN ↗',
    lanyardHint: '✦ DRAG / RELEASE THE CARD',
    lanyardStageAria: 'Interactive 3D profile card for Alessandro Altamirano',
    lanyardCardAria: 'Physical 3D profile card for Alessandro Altamirano. Drag or flip the card.',
    lanyardFlipAria: 'Flip card to see the back',
    lanyardBackAria: 'Return to the front of the card',
    terminalAiTitle: 'Toggle technical log mode',
    terminalInputPh: 'type a command...',
    inProgressBadge: '● In progress (10th cycle)',
    lanyardFlipBtn: 'VIEW BACK · FLIP 3D',
    lanyardBackFlipBtn: 'FLIP TO FRONT',
    lanyardPosterTag: 'AA · PROFILE / 2026',
    lanyardPosterPlace: 'LIMA / PERU',
    lanyardEduLabel: 'UNIVERSITY:',
    lanyardSpecLabel: 'FOCUS:',
    lanyardCoreLabel: 'CORE:',
    lanyardStatusLabel: 'STATUS:',
    lanyardStatusVal: 'Available for opportunities',
    terminalModeLog: 'DEV LOGS',
    logPromptsTitle: '// FIELD LOGS & DEV NOTES:',
    logChipPrimax: 'cat primax_log.md',
    logChipEtl: 'cat etl_pipeline.py',
    logChipVasmad: 'cat vasmad_mrp.md',
    logChipBizagi: 'cat bizagi_bpmn.md',
    logChipMl: 'cat ml_telemetry.py',
    credVerify: 'view credential',
    credTabPreview: 'Certificate',
    credModalClose: 'Close credentials viewer',
    credPrevAria: 'Previous credential',
    credNextAria: 'Next credential',
    credSwitchAria: 'Switch credential',
    credCopyId: 'Copy ID',
    credCopyUrl: 'Copy verification URL',
    credZoomIn: '+ Zoom in',
    credZoomOut: '− Fit view',
    credIssuedLabel: 'Issued',
    credExpiresLabel: 'Expires',
    credIdLabel: 'Credential ID',
    credDurationLabel: 'Details',
    credRecipientLabel: 'Awarded to',
    credVerifiedBadge: '● VERIFIED CREDENTIAL',
    credNativeKicker: 'VERIFIED OFFICIAL CERTIFICATION',
    credNativeNote: 'DataCamp blocks external iframe embedding; this card renders the verified official record directly on-page without leaving the portfolio.',
    certNasaTitle: 'Galactic Problem Solver',
    certNasaSkills: 'NASA Space Apps Challenge 2025 · International Hackathon',
    certClaudeTitle: 'Claude Code in Action',
    certClaudeSkills: 'Context Engineering · AI Automation · Developer Workflow',
    crtPhosphorTag: 'PHOSPHOR:',
    cosmosDiamLabel: 'DIAMETER',
    cosmosTempLabel: 'SURFACE TEMP.',
    cosmosOrbitLabel: 'ORBITAL STATE',
    cosmosRealtime: 'REAL TIME',
    cosmosDaySec: '1 DAY / SEC',
    cosmosYear10s: '1 YEAR / 10S',
    cosmosPause: 'PAUSE',
    cosmosNow: 'NOW',
    catCustTitle: 'Customize 3D Cat',
    catCustActions: 'Actions & Movement',
    catCustRoamOn: 'Roaming 🐾',
    catCustRoamOff: 'Roam 🐾',
    catCustPet: 'Pet ♥',
    catCustYarn: 'Yarn 🧶',
    catCustSleep: 'Nap Zzz',
    catCustWake: 'Wake up ☀',
    catCustRender: 'Visual style',
    catCustHybrid: 'Hybrid',
    catCustDensity: 'ASCII Density',
    catCustFur: 'Fur coat',
    catCustEyes: 'Eyes',
    catCustCollar: 'Collar',
    catCustAccessories: '3D Accessories',
    catAccNone: 'None',
    catAccVisor: 'Cyber Visor',
    catAccCrown: 'Crown 👑',
    catAccWizard: 'Wizard 🎩',
    catAccGlasses: 'Shades 🕶',
    catAccBowtie: 'Bowtie 🎀',
    catAccHalo: 'Halo ✨',
    catCustTweaks: 'Tweaks',
    catCustSize: 'Size',
    catCustSpeed: 'Speed',
    catCustBase: 'Neon dais',
    catCustFollow: 'Follow mouse',
    catCustSound: 'Sound',
    catCustName: 'Name',
    catCustOpenLab: 'Full 3D Lab',
    catCustHide: 'Hide cat',
    catCustShow: 'Show cat',
    catRestoreShow: 'Summon cat'
  }
};

// --- STAR Method Deep Dive Case Details Dictionary ---
const STAR_CASE_ORDER = ['primax', 'etl', 'ml', 'vasmad', 'cosmos'];
const CASE_DETAILS = {
  es: {
    primax: {
      kicker: 'INTELIGENCIA TERRITORIAL & CONTROL B2B · PRIMAX ECUADOR',
      title: 'Clientes y asesores en un mismo mapa',
      subtitle: 'Dashboard interactivo en Power BI para consulta territorial por asesor en PRIMAX Ecuador, ejecutado en paralelo a la auditoría semanal de 100–200 facturas en SAP ERP.',
      situation: 'La fuerza comercial consultaba carteras en listados tabulares sin referencia geográfica, dificultando planificar rutas por región. En paralelo, el área documental auditaba 100–200 facturas semanales de flete y combustible en SAP ERP bajo SLA estricto.',
      situationPoints: [
        'Las carteras y asignaciones de asesores debían validarse en Primax Solutions (no en SAP).',
        'Nombres inconsistentes de cantones y provincias impedían mapear clientes de forma directa.',
        'La operación documental exigía cero discrepancias en la conciliación semanal de facturas B2B.'
      ],
      task: 'Construir una consulta visual en Power BI para que los asesores ubiquen sus clientes por región y sostener en paralelo el 100% de cumplimiento SLA en la auditoría documental en SAP ERP.',
      taskPoints: [
        'Normalizar jerarquías territoriales y vincular carteras activas por asesor en Power Query.',
        'Mantener desacoplada la verificación comercial (Primax Solutions) del control contable (SAP ERP).',
        'Asegurar registro, validación y conciliación semanal de 100–200 facturas sin atrasos.'
      ],
      action: 'En el frente comercial verifiqué carteras en Primax Solutions, estandaricé zonas en Power Query y diseñé el dashboard en Power BI con medidas DAX; en paralelo ejecuté la auditoría semanal de facturas en SAP ERP.',
      actionPoints: [
        'Construí tabla dimensional de regiones y relaciones activas/inactivas con USERELATIONSHIP en DAX.',
        'Configuré mapas interactivos y segmentadores por asesor, cantón y estado de cartera en Power BI.',
        'Audité 100–200 facturas semanales en portales B2B y SAP ERP manteniendo trazabilidad documental.'
      ],
      result: 'Los asesores lograron ubicar geográficamente a sus clientes por región desde Power BI y el frente documental mantuvo 100% de cumplimiento SLA sin hallazgos de auditoría.',
      resultPoints: [
        'Consulta unificada por asesor y zona con carteras verificadas previamente en Primax Solutions.',
        'Separación clara de sistemas: SAP ERP respalda el control de facturas, no la asignación comercial.',
        '100% de cumplimiento SLA sostenido en la gestión semanal de 100–200 facturas B2B.'
      ],
      resultBadges: [
        'Mapa territorial Power BI',
        'Verificado en Primax Solutions',
        '100% SLA SAP (100–200/sem)'
      ],
      tags: [
        'Power BI',
        'Primax Solutions',
        'Power Query',
        'DAX',
        'SAP ERP',
        'Geolocalización',
        'Control SLA',
        'Gestión Documental'
      ],
      role: 'Modelado BI comercial y auditoría documental SAP',
      scope: 'Doble frente interno · Fuerza comercial + B2B SAP',
      caseType: 'Corporativo interno · BI & Operaciones',
      deliverable: 'Dashboard Power BI + control SLA SAP ERP',
      evidence: 'Proyecto corporativo interno (sin enlaces externos). El frente comercial usa Primax Solutions + Power Query + Power BI; el 100% SLA corresponde al frente paralelo de 100–200 facturas/semana en SAP ERP.'
    },
    etl: {
      kicker: 'AUTOMATIZACIÓN ETL & REPORTES LOGÍSTICOS · PYTHON',
      title: 'De archivos operativos a reportes automáticos',
      subtitle: 'Pipeline modular en Python para ingestar, limpiar y clasificar 48,833 documentos logísticos, consolidar $323M+ en balances operativos y despachar reportes en Excel por SMTP.',
      situation: 'La consolidación de reportes logísticos dependía de unir hojas manuales con riesgo de error humano. El volumen de 48,833 registros sobrepasaba flujos tradicionales y mezclaba formatos de fecha (~3% de filas) y estados heterogéneos.',
      situationPoints: [
        '48,833 documentos operativos que sumaban más de $323M+ USD en balances consolidados.',
        'Aproximadamente 3% de registros presentaban fechas mixtas (DD/MM vs MM/DD) y valores nulos.',
        'Cargar el archivo completo en memoria saturaba equipos locales de oficina.'
      ],
      task: 'Automatizar el flujo completo desde archivos crudos hasta un libro Excel con formato ejecutivo y despacho automático por correo, garantizando conciliación exacta y bajo consumo de RAM.',
      taskPoints: [
        'Procesar por bloques (chunksize=10000) con tipado estricto para controlar el pico de memoria.',
        'Aplicar reglas deterministas para conciliar documentos cerrados y pendientes sin pérdidas.',
        'Generar reporte corporativo en OpenPyXL y enviarlo automáticamente vía SMTP en segundos.'
      ],
      action: 'Implementé un pipeline ETL en Python con lectura por lotes en Pandas, saneamiento con expresiones regulares para fechas mixtas, estilizado automatizado con OpenPyXL y envío desatendido con smtplib.',
      actionPoints: [
        'Reduje el uso de RAM local en ~65% procesando chunks de 10,000 filas con dtypes explícitos.',
        'Clasifiqué exactamente 39,152 documentos cerrados y 9,681 pendientes (39,152 + 9,681 = 48,833).',
        'Consolidé el volumen operativo de $323M+ USD y despaché el Excel final en ~18 segundos totales.'
      ],
      result: 'El pipeline consolidó los 48,833 registros con cierre contable exacto (39,152 cerrados + 9,681 pendientes) y automatizó la entrega ejecutiva en ~18 segundos con 65% menos RAM local.',
      resultPoints: [
        'Conciliación verificada: 39,152 cerrados + 9,681 pendientes = 48,833 documentos totales.',
        'Los $323M+ corresponden al volumen financiero consolidado en balances (no representan ahorro).',
        'Código fuente y publicación técnica disponibles para auditoría abierta en GitHub y LinkedIn.'
      ],
      resultBadges: [
        '48,833 docs conciliados',
        '$323M+ volumen procesado',
        '−65% RAM · ~18s runtime'
      ],
      tags: [
        'Python',
        'Pandas',
        'chunksize=10000',
        'OpenPyXL',
        'SMTP',
        'ETL',
        'Supply Chain',
        'GitHub'
      ],
      role: 'Arquitectura ETL y automatización de reportes',
      scope: 'Ingesta por lotes, limpieza, Excel y envío SMTP',
      caseType: 'Proyecto público · Data Engineering',
      deliverable: 'Pipeline Python + libro OpenPyXL + SMTP',
      evidence: 'Repositorio público y publicación verificada en LinkedIn. El fragmento resume la arquitectura real; $323M+ es volumen de balances procesados y ~18s / −65% RAM son mediciones locales del pipeline.',
      repository: 'https://github.com/legacyum/PROYECTO_ETL_LOGISTICA',
      secondaryLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7458064691492249600/'
    },
    ml: {
      kicker: 'MACHINE LEARNING & IA INDUSTRIAL · REPOSITORIO GITHUB',
      title: 'Clasificación de fallas en maquinaria industrial',
      subtitle: 'Experimento analítico en Python y scikit-learn sobre dataset público de sensores para clasificar fallas bajo desbalanceo severo, diferenciando Accuracy, F1-Score y ROC-AUC.',
      situation: 'En datasets industriales de fallas (~2% eventos positivos), un modelo ingenuo que predice siempre "sin falla" alcanza ~98% de exactitud sin detectar ninguna avería real, por lo que evaluar solo Accuracy resulta engañoso.',
      situationPoints: [
        'Dataset analítico en GitHub con variables de temperatura, torque, RPM y vibración.',
        'Severo desbalanceo de clases (~2% fallas) que oculta errores críticos bajo métricas globales.',
        'Riesgo de fuga de datos (data leakage) si se escala todo el dataset antes del split train/test.'
      ],
      task: 'Diseñar un flujo reproducible en scikit-learn que prepare variables sin fuga de información y evalúe por separado exactitud global, equilibrio Precision/Recall (F1) y capacidad discriminativa (ROC-AUC).',
      taskPoints: [
        'Separar train y test estratificados antes de ajustar StandardScaler sobre el conjunto de entrenamiento.',
        'Entrenar una Regresión Logística ponderada (class_weight="balanced") para priorizar detección.',
        'Separar claramente las métricas medidas en el dataset de cualquier estimación operativa en planta.'
      ],
      action: 'Realicé análisis exploratorio (EDA) con Pandas/NumPy, apliqué StandardScaler solo sobre X_train, entrené LogisticRegression balanceada y audité matriz de confusión, Accuracy, F1 y ROC-AUC.',
      actionPoints: [
        'Contrasté 91.4% de Accuracy global frente a 0.88 de F1-Score y curva ROC-AUC sobre test.',
        'Mantuve la tasa de falsos positivos reportada por debajo de 4.8% en el conjunto evaluado.',
        'Documenté el experimento completo en GitHub sin conectar aún telemetría IoT en producción.'
      ],
      result: 'Flujo reproducible publicado en GitHub con 91.4% de Accuracy, F1-Score de 0.88 y < 4.8% de falsos positivos en test; la reducción estimada de −22% en paradas queda pendiente de validación en planta (V2).',
      resultPoints: [
        'Accuracy (91.4%) mide aciertos globales; F1 (0.88) balancea precisión/recall y difiere de ROC-AUC.',
        'El experimento opera sobre un dataset analítico offline (no sobre sensores IoT en vivo).',
        '−22% en paradas no planificadas es una estimación potencial (no medida en planta) proyectada para V2.'
      ],
      resultBadges: [
        '91.4% Accuracy (dataset)',
        'F1: 0.88 · <4.8% FPR',
        '−22% paradas (estimado)'
      ],
      tags: [
        'Python',
        'scikit-learn',
        'Logistic Regression',
        'ROC-AUC',
        'F1-Score',
        'Pandas',
        'NumPy',
        'EDA',
        'GitHub'
      ],
      role: 'EDA, preprocesamiento sin leakage y evaluación ML',
      scope: 'Experimento analítico offline en GitHub (IoT en V2)',
      caseType: 'Proyecto público · Machine Learning',
      deliverable: 'Pipeline scikit-learn + evaluación multimétrica',
      evidence: 'Repositorio público en GitHub sobre dataset analítico (sin telemetría IoT en producción). Accuracy 91.4%, F1 0.88 y <4.8% FPR son métricas de evaluación; −22% paradas es una estimación potencial sin medición en planta.',
      repository: 'https://github.com/legacyum/analisis-fallas-maquinas'
    },
    vasmad: {
      kicker: 'LOGÍSTICA, BIZAGI & MEJORA CONTINUA · DEYARLIN S.A.C. (VASMAD)',
      title: 'Abastecimiento y recepción con procesos más claros',
      subtitle: 'Reingeniería operativa en DEYARLIN S.A.C. (VASMAD) integrando modelado BPMN en Bizagi, reposición dinámica MRP/PAP, Power Automate y organización física 5S.',
      situation: 'La recepción de proveedores presentaba cuellos de botella en descarga y compras operaba de forma reactiva por intuición, generando sobrecostos por desabastecimiento y baja visibilidad en el almacén físico.',
      situationPoints: [
        'Tiempos prolongados de espera y descarga en patio por falta de estandarización visual.',
        'Quiebres de stock en insumos críticos al no vincular variabilidad de demanda con lead times.',
        'Desorden físico en ubicaciones que restaba espacio útil y frenaba la rotación de SKUs.'
      ],
      task: 'Rediseñar el flujo extremo a extremo desde el pronóstico y cálculo MRP hasta la recepción en almacén para reducir costos de quiebre, acelerar descargas y elevar la rotación.',
      taskPoints: [
        'Documentar el proceso AS-IS en Bizagi BPMN y definir el estándar objetivo TO-BE por carril.',
        'Calcular Punto de Reorden (ROP) y Stock de Seguridad con nivel de servicio del 95% (z = 1.645).',
        'Implementar 5S en almacén y automatizar solicitudes de orden de compra con Power Automate.'
      ],
      action: 'Modelé los flujos en Bizagi, estructuré el cálculo MRP/PAP en SQL/Excel para sugerir cantidades exactas de compra, automaticé aprobaciones con Power Automate y desplegué zonificación 5S en patio.',
      actionPoints: [
        'Conecté Planeamiento, Compras y Almacén mediante compuertas BPMN y responsabilidades claras.',
        'Parametricé consumo promedio, desviación estándar y lead time para disparar órdenes vía Power Automate.',
        'Reorganicé pasillos, señalización y slotting 5S para alinear inventario lógico y físico.'
      ],
      result: 'Se reportaron reducciones del 15% en costos por desabastecimiento y del 30% en tiempos de descarga, junto con +25% en rotación de inventario y +18% de espacio útil aprovechable.',
      resultPoints: [
        '−15% en costos de desabastecimiento y +25% en rotación de ítems críticos vía MRP/ROP.',
        '−30% en tiempos de descarga de proveedores y +18% de espacio útil con estándar 5S.',
        'Consulta SQL ilustrativa de la lógica ROP implementada para estandarizar reposiciones.'
      ],
      resultBadges: [
        '−15% costos quiebre',
        '−30% tiempo descarga',
        '+25% rotación · +18% espacio'
      ],
      tags: [
        'Bizagi (BPMN)',
        'MRP / PAP',
        'Lean 5S',
        'Power Automate',
        'SQL',
        'Supply Chain',
        'Inventarios',
        'Excel Avanzado'
      ],
      role: 'Analista de procesos, MRP y mejora operativa',
      scope: 'Planeamiento, compras y recepción · VASMAD',
      caseType: 'Experiencia aplicada · Supply Chain',
      deliverable: 'BPMN Bizagi AS-IS/TO-BE + MRP + estándar 5S',
      evidence: 'Caso de mejora operativa aplicada (sin enlace externo). Los indicadores (−15% quiebre, −30% descarga, +25% rotación, +18% espacio) reflejan resultados reportados respecto al baseline previo.'
    },
    cosmos: {
      kicker: '3D WEBGL & EFEMÉRIDES EN TIEMPO REAL · THREE.JS',
      title: 'Cosmic Atlas — Sistema Solar Interactivo 3D',
      subtitle: 'Motor astronómico en Three.js con Singleton WebGL persistente, efemérides J2000 UTC en tiempo real, streaming progresivo de texturas y 10 cuerpos celestes a 60 FPS objetivo.',
      situation: 'Renderizar un sistema solar interactivo dentro de un modal web sin congelar la interfaz exige evitar recompilaciones repetidas de shaders y cargas síncronas de texturas pesadas al abrir o cerrar la vista.',
      situationPoints: [
        'Reinicializar WebGL en cada apertura provoca pausas perceptibles y pérdida de contexto GPU.',
        'Cargar texturas de alta resolución antes del primer cuadro bloquea el hilo principal.',
        'Las órbitas requieren posicionamiento astronómico consistente en tiempo real y en modos acelerados.'
      ],
      task: 'Construir un motor Three.js encapsulado e integrable en el portafolio capaz de abrir al instante, calcular ángulos orbitales desde la época J2000 UTC y mantener interacción fluida con Raycaster.',
      taskPoints: [
        'Persistir escena, cámara, renderer y controles en un Singleton WebGL con pause/resume.',
        'Implementar streaming asíncrono de texturas (tier lo → mid) sobre materiales iniciales rápidos.',
        'Soportar 10 cuerpos celestes, 4 modos temporales, Raycaster 3D y mapeo tonal ACESFilmic.'
      ],
      action: 'Desarrollé src/vendor/cosmos-engine.js usando WebGLRenderer con pixelRatio limitado a <= 1.75, cálculo continuo de anomalía media desde J2000 UTC y actualización desacoplada vía CustomEvents hacia el HUD.',
      actionPoints: [
        'Modelé 10 cuerpos en CELESTIAL_BODIES (Sol, 8 planetas y Luna con órbita jerárquica sobre la Tierra).',
        'Configuré ACESFilmicToneMapping (exposición 1.12), OrbitControls amortiguados y Raycaster en pointerdown.',
        'Implementé 4 modos de tiempo (realtime, day_sec, year_10s, paused), sincronización UTC y toggle de órbitas.'
      ],
      result: 'Simulador 3D integrado directamente en #cosmosModal con apertura instantánea tras inicialización, 10 cuerpos celestes interactivos, reloj astronómico UTC en vivo y meta de 60 FPS estables.',
      resultPoints: [
        'Singleton WebGL con pause() al cerrar el modal y resume() sin destruir geometrías ni shaders.',
        'Streaming progresivo: estrellas cargan lo → mid y planetas muestran color base mientras descargan .webp.',
        'Efecto de cámara suave (lerp 0.08) y dtSeconds acotado a <= 0.1 s para proteger estabilidad visual.'
      ],
      resultBadges: [
        '10 cuerpos CELESTIAL_BODIES',
        'Efemérides J2000 UTC',
        'WebGL Singleton · 60 FPS'
      ],
      tags: [
        'Three.js',
        'WebGL',
        'JavaScript (ES6+)',
        'OrbitControls',
        'Raycaster',
        'J2000 UTC',
        'ACESFilmic',
        'Streaming WebP'
      ],
      role: 'Arquitectura 3D WebGL, física orbital y HUD',
      scope: 'Simulador interactivo embebido en #cosmosModal',
      caseType: 'Proyecto interactivo interno · 3D WebGL',
      deliverable: 'Motor cosmos-engine.js + HUD orbital en vivo',
      evidence: 'Arquitectura verificada directamente en src/vendor/cosmos-engine.js (sin enlace externo). El botón inferior abre el simulador 3D interactivo #cosmosModal integrado en este portafolio.',
      demoAction: 'cosmos'
    }
  },
  en: {
    primax: {
      kicker: 'TERRITORIAL INTELLIGENCE & B2B CONTROL · PRIMAX ECUADOR',
      title: 'Clients and advisors on one map',
      subtitle: 'Interactive Power BI dashboard for regional advisor lookup at PRIMAX Ecuador, executed alongside weekly auditing of 100–200 B2B invoices in SAP ERP.',
      situation: 'Sales advisors checked client portfolios in flat lists without geographic context, slowing territory visit planning. In parallel, document operations audited 100–200 weekly freight and fuel invoices in SAP ERP under strict SLAs.',
      situationPoints: [
        'Advisor identities and client portfolio ownership had to be verified in Primax Solutions (not SAP).',
        'Inconsistent province and canton spelling broke direct geographic mapping.',
        'Document control required zero audit discrepancies across weekly B2B invoice reconciliations.'
      ],
      task: 'Deliver a visual Power BI map so advisors can locate assigned clients by region while concurrently sustaining 100% SLA compliance on weekly SAP ERP invoice auditing.',
      taskPoints: [
        'Standardize regional hierarchies and link active portfolios per advisor inside Power Query.',
        'Keep commercial verification (Primax Solutions) cleanly separated from accounting control (SAP ERP).',
        'Maintain timely registration, validation, and reconciliation of 100–200 weekly invoices.'
      ],
      action: 'On the commercial front I verified portfolios in Primax Solutions, normalized territories in Power Query, and built the Power BI dashboard with DAX; in parallel I audited weekly invoices in SAP ERP.',
      actionPoints: [
        'Built a regional dimension table and activated portfolio-advisor links using DAX USERELATIONSHIP.',
        'Configured interactive maps and slicers by advisor, canton, and account status in Power BI.',
        'Audited 100–200 weekly freight and fuel invoices across B2B portals and SAP ERP with full traceability.'
      ],
      result: 'Advisors located assigned clients across regions in seconds using Power BI, while parallel document operations achieved 100% SLA compliance with zero audit discrepancies.',
      resultPoints: [
        'Unified advisor and zone lookup built on portfolios verified in Primax Solutions.',
        'Clear system boundary: SAP ERP backs invoice auditing rather than commercial territory mapping.',
        '100% SLA compliance sustained across 100–200 weekly B2B invoices in SAP ERP.'
      ],
      resultBadges: [
        'Power BI territory map',
        'Verified in Primax Solutions',
        '100% SAP SLA (100–200/wk)'
      ],
      tags: [
        'Power BI',
        'Primax Solutions',
        'Power Query',
        'DAX',
        'SAP ERP',
        'Geolocation',
        'SLA Control',
        'Document Ops'
      ],
      role: 'Commercial BI modeling & SAP document auditing',
      scope: 'Dual internal front · Sales BI + B2B SAP ERP',
      caseType: 'Internal corporate · BI & Operations',
      deliverable: 'Power BI map + SAP ERP SLA control',
      evidence: 'Internal corporate project (no external links). Commercial mapping runs on Primax Solutions + Power Query + Power BI; 100% SLA measures the parallel 100–200 weekly SAP ERP invoice audit.',
    },
    etl: {
      kicker: 'ETL AUTOMATION & LOGISTICS REPORTING · PYTHON',
      title: 'From operational files to automated reports',
      subtitle: 'Modular Python pipeline to ingest, clean, and classify 48,833 logistics records, consolidate $323M+ in operational balances, and dispatch Excel workbooks via SMTP.',
      situation: 'Logistics reporting relied on manual spreadsheet merges exposed to human error. A dataset of 48,833 records strained local office machines and contained mixed date formats (~3% of rows) and unstandardized statuses.',
      situationPoints: [
        '48,833 operational documents representing $323M+ USD in consolidated balance volume.',
        'Roughly 3% of rows mixed DD/MM vs MM/DD date formats alongside uncontrolled null values.',
        'Loading the entire dataset at once exhausted local workstation memory.'
      ],
      task: 'Automate the end-to-end flow from raw operational files to an executive-styled Excel workbook and unattended email delivery, ensuring exact reconciliation and bounded RAM usage.',
      taskPoints: [
        'Ingest records in chunks (chunksize=10000) with explicit schema typing to cap memory peaks.',
        'Enforce deterministic status classification so closed and pending counts reconcile exactly.',
        'Format executive Excel sheets with OpenPyXL and dispatch via SMTP in seconds.'
      ],
      action: 'Built a Python ETL pipeline combining Pandas batch chunking, regex validation for mixed dates, corporate Excel styling in OpenPyXL, and automated email dispatch with smtplib.',
      actionPoints: [
        'Cut local RAM usage by ~65% using 10,000-row batches and explicit column dtypes.',
        'Classified exactly 39,152 closed and 9,681 pending records (39,152 + 9,681 = 48,833).',
        'Consolidated $323M+ in operational balance volume and delivered the report in ~18 seconds.'
      ],
      result: 'The pipeline reconciled all 48,833 documents (39,152 closed + 9,681 pending) and automated end-to-end Excel generation plus SMTP dispatch in ~18 seconds with 65% less local RAM.',
      resultPoints: [
        'Exact reconciliation verified: 39,152 closed + 9,681 pending = 48,833 total records.',
        '$323M+ represents consolidated operational balance volume (not financial savings).',
        'Public source repository and technical write-up available for inspection on GitHub and LinkedIn.'
      ],
      resultBadges: [
        '48,833 records reconciled',
        '$323M+ processed volume',
        '−65% RAM · ~18s runtime'
      ],
      tags: [
        'Python',
        'Pandas',
        'chunksize=10000',
        'OpenPyXL',
        'SMTP',
        'ETL',
        'Supply Chain',
        'GitHub'
      ],
      role: 'ETL pipeline architecture & report automation',
      scope: 'Batch ingestion, cleaning, Excel & SMTP delivery',
      caseType: 'Public project · Data Engineering',
      deliverable: 'Python pipeline + OpenPyXL workbook + SMTP',
      evidence: 'Public GitHub repository and verified LinkedIn post. Snippet summarizes the pipeline architecture; $323M+ is processed balance volume and ~18s / −65% RAM are local pipeline measurements.',
      repository: 'https://github.com/legacyum/PROYECTO_ETL_LOGISTICA',
      secondaryLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7458064691492249600/'
    },
    ml: {
      kicker: 'INDUSTRIAL MACHINE LEARNING & AI · GITHUB REPOSITORY',
      title: 'Industrial machine failure classification',
      subtitle: 'Analytical Python & scikit-learn experiment on a public sensor dataset to classify rare machine failures, explicitly separating Accuracy, F1-Score, and ROC-AUC.',
      situation: 'In industrial failure datasets (~2% failure rate), a naive classifier predicting "no failure" scores ~98% accuracy while missing every breakdown—making global accuracy alone misleading.',
      situationPoints: [
        'Public analytical dataset on GitHub containing temperature, torque, RPM, and vibration signals.',
        'Severe ~2% positive-class imbalance hides missed failures behind high overall accuracy.',
        'Scaling before splitting risks test-set data leakage across normalization statistics.'
      ],
      task: 'Build a reproducible scikit-learn workflow that prevents preprocessing leakage and evaluates overall accuracy separately from Precision/Recall balance (F1) and ranking power (ROC-AUC).',
      taskPoints: [
        'Perform a stratified train/test split prior to fitting StandardScaler on training features only.',
        'Train a balanced Logistic Regression model (class_weight="balanced") for minority failure recall.',
        'Separate evaluated dataset metrics from any unmeasured plant operational estimates.'
      ],
      action: 'Ran EDA with Pandas/NumPy, fitted StandardScaler exclusively on X_train, trained a class-weighted LogisticRegression classifier, and audited confusion matrix, Accuracy, F1, and ROC-AUC.',
      actionPoints: [
        'Benchmarked 91.4% overall Accuracy alongside 0.88 F1-Score and ROC-AUC on the test split.',
        'Kept reported false positive rate under 4.8% on the evaluated dataset split.',
        'Published modular code on GitHub as an offline analytical baseline without live plant IoT hooks.'
      ],
      result: 'Delivered a documented GitHub experiment achieving 91.4% Accuracy, 0.88 F1-Score, and < 4.8% FPR on test data; the projected −22% downtime reduction remains a potential estimate for V2 plant validation.',
      resultPoints: [
        'Accuracy (91.4%) measures total hits; F1 (0.88) balances precision/recall and differs from ROC-AUC.',
        'Operates on an offline analytical GitHub dataset (real-time production IoT telemetry is scoped for V2).',
        '−22% unplanned downtime is a potential estimate only—not a plant-measured outcome.'
      ],
      resultBadges: [
        '91.4% Accuracy (dataset)',
        'F1: 0.88 · <4.8% FPR',
        '−22% downtime (estimated)'
      ],
      tags: [
        'Python',
        'scikit-learn',
        'Logistic Regression',
        'ROC-AUC',
        'F1-Score',
        'Pandas',
        'NumPy',
        'EDA',
        'GitHub'
      ],
      role: 'EDA, leakage-free preprocessing & ML evaluation',
      scope: 'Offline analytical experiment on GitHub (IoT in V2)',
      caseType: 'Public project · Machine Learning',
      deliverable: 'scikit-learn pipeline + multi-metric evaluation',
      evidence: 'Public GitHub repository using an analytical dataset (no production IoT telemetry). 91.4% Accuracy, 0.88 F1, and <4.8% FPR are test-split evaluation metrics; −22% downtime is an unmeasured potential estimate.',
      repository: 'https://github.com/legacyum/analisis-fallas-maquinas'
    },
    vasmad: {
      kicker: 'LOGISTICS, BIZAGI & CONTINUOUS IMPROVEMENT · DEYARLIN S.A.C. (VASMAD)',
      title: 'Clearer procurement and receiving processes',
      subtitle: 'Operational reengineering at DEYARLIN S.A.C. (VASMAD) combining Bizagi BPMN modeling, dynamic MRP/PAP replenishment, Power Automate flows, and 5S warehouse standards.',
      situation: 'Supplier receiving suffered unloading bottlenecks and purchasing relied on intuition rather than demand variability, creating stockout costs and physical warehouse clutter.',
      situationPoints: [
        'Extended supplier unloading wait times due to unstandardized dock zoning.',
        'Stockout exposure on critical materials from unlinked demand variance and supplier lead times.',
        'Unstructured warehouse layout reducing usable floor capacity and SKU turnover.'
      ],
      task: 'Redesign the end-to-end procurement and receiving workflow from MRP forecasting to dock execution to cut stockout costs, shorten unloading turnaround, and increase turnover.',
      taskPoints: [
        'Map AS-IS workflows in Bizagi BPMN and define standardized TO-BE handoffs across teams.',
        'Compute dynamic Reorder Points (ROP) and Safety Stock at a 95% service level (z = 1.645).',
        'Deploy 5S visual storage standards and automate purchase-order requests with Power Automate.'
      ],
      action: 'Modeled cross-lane processes in Bizagi, formalized MRP/PAP replenishment formulas in SQL/Excel, automated PO approvals via Power Automate, and reorganized receiving zones under 5S.',
      actionPoints: [
        'Aligned Planning, Purchasing, and Warehouse responsibilities through explicit BPMN gateways.',
        'Parameterized mean daily demand, standard deviation, and lead time to trigger Power Automate POs.',
        'Implemented visual bay signage and 5S slotting so physical inventory matched system records.'
      ],
      result: 'Reported operational gains included 15% lower stockout costs and 30% shorter unloading times, alongside +25% inventory turnover and +18% usable warehouse space.',
      resultPoints: [
        '−15% stockout costs and +25% turnover on critical SKUs driven by MRP/ROP replenishment.',
        '−30% supplier unloading turnaround and +18% usable floor space enabled by 5S standards.',
        'SQL snippet illustrates the dynamic ROP calculation supporting standardized purchasing.'
      ],
      resultBadges: [
        '−15% stockout costs',
        '−30% unloading time',
        '+25% turnover · +18% space'
      ],
      tags: [
        'Bizagi (BPMN)',
        'MRP / PAP',
        'Lean 5S',
        'Power Automate',
        'SQL',
        'Supply Chain',
        'Inventory Ops',
        'Advanced Excel'
      ],
      role: 'Process analyst, MRP & logistics improvement',
      scope: 'Planning, purchasing & receiving · VASMAD',
      caseType: 'Applied operations · Supply Chain',
      deliverable: 'Bizagi AS-IS/TO-BE + MRP model + 5S standard',
      evidence: 'Applied operational improvement case study (no external link). Reported gains (−15% stockout costs, −30% unloading time, +25% turnover, +18% usable space) benchmark outcomes against the prior baseline.'
    },
    cosmos: {
      kicker: '3D WEBGL & REAL-TIME EPHEMERIS · THREE.JS',
      title: 'Cosmic Atlas — Interactive 3D Solar System',
      subtitle: 'Three.js astronomical engine built with a persistent WebGL Singleton, live J2000 UTC ephemeris math, progressive lo→mid texture streaming, and 10 celestial bodies targeting 60 FPS.',
      situation: 'Embedding a 3D solar system inside a portfolio modal without UI stalls requires avoiding shader recompilation on every reopen and preventing heavy textures from blocking the first frame.',
      situationPoints: [
        'Destroying and recreating WebGL contexts on modal toggle introduces shader compilation lag.',
        'Synchronous loading of full planet textures delays initial scene readiness.',
        'Orbital angles must remain mathematically consistent across live UTC time and accelerated modes.'
      ],
      task: 'Engineer a self-contained Three.js engine that opens instantaneously on repeat visits, computes orbital positions from the J2000 UTC epoch, and supports smooth Raycaster inspection.',
      taskPoints: [
        'Keep scene, camera, renderer, and OrbitControls alive in a persistent WebGL Singleton with pause/resume.',
        'Stream .webp planet textures asynchronously (lo → mid) over immediate base-color materials.',
        'Support 10 celestial bodies, 4 time-scale modes, 3D pointer Raycasting, and ACESFilmic tone mapping.'
      ],
      action: 'Implemented src/vendor/cosmos-engine.js with WebGLRenderer (devicePixelRatio capped <= 1.75), deterministic J2000 mean-anomaly angles, and CustomEvent telemetry bridging the 3D canvas and HUD.',
      actionPoints: [
        'Configured 10 bodies in CELESTIAL_BODIES (Sun, 8 planets, and Moon orbiting Earth hierarchically).',
        'Applied ACESFilmicToneMapping (exposure 1.12), damped OrbitControls, and pointerdown Raycasting.',
        'Built 4 time modes (realtime, day_sec, year_10s, paused), live UTC sync, and orbit path toggling.'
      ],
      result: 'Interactive 3D simulator integrated directly inside #cosmosModal with zero-lag repeat launches, 10 inspectable celestial bodies, live UTC astronomical clock, and 60 FPS target performance.',
      resultPoints: [
        'Persistent WebGL Singleton runs pause() on close and resume() without rebuilding GPU buffers.',
        'Progressive texture pipeline upgrades stars lo → mid and streams planet .webp maps asynchronously.',
        'Camera lerp (0.08) and clamped dtSeconds (<= 0.1 s) maintain smooth framing across devices.'
      ],
      resultBadges: [
        '10 CELESTIAL_BODIES',
        'J2000 UTC Ephemeris',
        'WebGL Singleton · 60 FPS'
      ],
      tags: [
        'Three.js',
        'WebGL',
        'JavaScript (ES6+)',
        'OrbitControls',
        'Raycaster',
        'J2000 UTC',
        'ACESFilmic',
        'WebP Streaming'
      ],
      role: '3D WebGL architecture, orbital math & HUD',
      scope: 'Interactive simulator embedded in #cosmosModal',
      caseType: 'Internal interactive · 3D WebGL',
      deliverable: 'cosmos-engine.js + live orbital HUD',
      evidence: 'Architecture grounded directly in src/vendor/cosmos-engine.js (no external link). The action button below closes this overview and launches the live #cosmosModal 3D simulator.',
      demoAction: 'cosmos'
    }
  }
};

// --- Terms & Conditions and Privacy Dictionary ---
const TERMS_CONTENT = {
  es: {
    kicker: 'AVISO LEGAL, TÉRMINOS & PRIVACIDAD',
    title: 'Términos de Uso y Política de Privacidad',
    subtitle: 'Marco de transparencia, confidencialidad profesional y protección de datos.',
    sections: [
      {
        title: '01 / Propósito del Sitio & Propiedad Intelectual',
        text: 'Este sitio web es un portafolio profesional y técnico perteneciente a <strong>Alessandro Altamirano</strong>. Su objetivo es exhibir proyectos, metodologías y competencias en Ingeniería Industrial, Supply Chain, analítica de datos (Power BI, SQL, Python) y automatización. Todo el código, diseño y redacción son de uso demostrativo e ilustrativo.'
      },
      {
        title: '02 / Privacidad & Protección de Datos',
        text: 'Si envías el formulario de contacto, tu envío se verifica contra tráfico automatizado mediante <strong>Cloudflare Turnstile</strong> (sin cookies publicitarias) y tus datos (<strong>nombre, correo y mensaje</strong>) se almacenan en una base de datos privada gestionada con Supabase, con acceso restringido exclusivamente al titular del sitio y con la única finalidad de responderte. <strong>No se venden ni comparten con terceros</strong>, no se usan con fines comerciales ni publicitarios, y puedes solicitar su eliminación escribiendo a <a class="out-link" href="mailto:alessandro.altamirano23@gmail.com">alessandro.altamirano23@gmail.com</a>. Los enlaces de correo siguen operando mediante <code>mailto:</code> desde tu propio gestor.'
      },
      {
        title: '03 / Confidencialidad & Proyectos Corporativos',
        text: 'Los casos de estudio sobre empresas (ej. PRIMAX Ecuador, DEYARLIN S.A.C.) describen arquitecturas, metodologías (SLA, MRP, 5S) y porcentajes de impacto operativo con fines exclusivamente pedagógicos y profesionales. <strong>No se divulgan datos estratégicos, financieros confidenciales ni información sensible no autorizada</strong>.'
      },
      {
        title: '04 / Enlaces Externos & Credenciales Verificadas',
        text: 'Los enlaces dirigidos a servicios externos (LinkedIn, GitHub, Santander Open Academy, DataCamp, NASA Space Apps Challenge, Anthropic) corresponden a repositorios y credenciales oficiales del autor y están sujetos a los términos de cada plataforma.'
      }
    ],
    note: 'Última actualización: 2026 · Lima, Perú (UTC−5)'
  },
  en: {
    kicker: 'LEGAL NOTICE, TERMS & PRIVACY',
    title: 'Terms of Use & Privacy Policy',
    subtitle: 'Transparency framework, professional confidentiality, and data protection.',
    sections: [
      {
        title: '01 / Site Purpose & Intellectual Property',
        text: 'This website is a professional portfolio by <strong>Alessandro Altamirano</strong>, designed to showcase competencies and projects in Industrial Engineering, Supply Chain, data analytics (Power BI, SQL, Python), and automation. Design, code, and content are illustrative.'
      },
      {
        title: '02 / Privacy & Data Protection',
        text: 'If you submit the contact form, your request is checked against automated bots using <strong>Cloudflare Turnstile</strong> (without advertising cookies) and your data (<strong>name, email and message</strong>) is stored in a private database managed with Supabase, accessible only to the site owner and used solely to reply to you. <strong>It is never sold or shared with third parties</strong>, nor used for commercial or advertising purposes, and you may request its deletion by writing to <a class="out-link" href="mailto:alessandro.altamirano23@gmail.com">alessandro.altamirano23@gmail.com</a>. Email links keep working through the <code>mailto:</code> protocol in your own client.'
      },
      {
        title: '03 / Corporate Confidentiality & Case Studies',
        text: 'Case studies referencing corporate environments (e.g. PRIMAX Ecuador, DEYARLIN S.A.C.) present generalized methodologies, architectures, and relative impact metrics for demonstration purposes. <strong>No sensitive, proprietary, or confidential data is exposed</strong>.'
      },
      {
        title: '04 / External Links & Verified Credentials',
        text: 'Links to external services (LinkedIn, GitHub, Santander Open Academy, DataCamp, NASA Space Apps, Anthropic) point to verified assets and credentials, subject to each platform’s respective policies.'
      }
    ],
    note: 'Last updated: 2026 · Lima, Peru (UTC−5)'
  }
};

// --- Application State ---
let lang = 'es';
let history = [];
let index = -1;
let draftInput = '';
let theme = 0;
let isAiMode = false;

// --- DOM Element Selection (Interface Contracts) ---
const body = document.body;
const out = document.querySelector('#output');
const input = document.querySelector('#input');
const view = document.querySelector('#view');
const recruiter = document.querySelector('#recruiter');

// --- CLI Commands Content Dictionary ---
const C = {
  es: {
    help: [
      'COMANDOS DISPONIBLES',
      '<ul class="out-list"><li><strong>about</strong> — resumen profesional.</li><li><strong>experience</strong> — experiencia en PRIMAX y PMO.</li><li><strong>simulate</strong> — calculadora interactiva de impacto ROI.</li><li><strong>cases</strong> — casos de estudio.</li><li><strong>case [primax|etl|ml|vasmad|cosmos]</strong> — desglose técnico STAR detallado.</li><li><strong>stats</strong> — métricas e impacto cuantitativo.</li><li><strong>skills</strong> — herramientas técnicas.</li><li><strong>education</strong> — formación y credenciales verificadas.</li><li><strong>credentials [python|powerbi|excel|sql|nasa|claude]</strong> — abrir visor de certificados en la página.</li><li><strong>contact</strong> — canales para conectar.</li><li><strong>recruiter</strong> — vista rápida para reclutadores.</li><li><strong>terms</strong> — aviso legal, términos y política de privacidad.</li><li><strong>crt</strong> — alternar fondo monitor CRT WebGL (Zion terminal).</li><li><strong>cv</strong> — abrir visor modal de CV. Presiona Tab para autocompletar.</li></ul>'
    ],
    about: [
      'SOBRE MÍ',
      '<p>Estudiante de <span class="green">Ingeniería Industrial</span> (décimo ciclo) en la Universidad Continental. Combino <span class="green">análisis de datos, automatización y control de operaciones</span> con sólida formación en <span class="green">Supply Chain, logística y planeamiento de inventarios (MRP)</span>.</p><p>Experiencia en gestión documental de alto volumen B2B, SAP ERP y Dirección de Proyectos (PMO) bajo estándares PMI / PMBOK.</p>'
    ],
    experience: [
      'EXPERIENCIA / 2025 — 2026',
      '<p><span class="green">Practicante Preprofesional de Gestión Documental</span><br>PX Servicios Generales · PRIMAX Ecuador · Lima, Perú (nov. 2025 — abr. 2026)</p><ul class="out-list"><li>Registro y validación de <strong>100–200 facturas semanales</strong> en portales B2B bajo estricto SLA.</li><li>Dashboard en <strong>Power BI</strong> para que los asesores comerciales ubiquen a sus clientes por región en el mapa.</li><li>Verificación de asesores en Primax Solutions y auditoría de <strong>100–200 facturas</strong> en SAP ERP bajo SLA.</li><li>Automatización de extracción, limpieza y consolidación de reportes diarios en Excel.</li></ul><p style="margin-top:14px;"><span class="green">Miembro del Equipo de Dirección de Proyectos (PMO)</span><br>Comunidad Estudiantil PMI · Lima, Perú (nov. 2025 — ago. 2026)</p><ul class="out-list"><li>Planificación, seguimiento y control de proyectos internos bajo estándares PMI / PMBOK.</li><li>Gestión de cronogramas, entregables y comunicación interdepartamental.</li></ul>'
    ],
    simulate: [
      'CALCULADORA DE IMPACTO OPERATIVO (ROI)',
      '<p>Usa <code>simulate</code> para ejecutar el modelo de ROI en consola o personaliza los parámetros con: <code>simulate [volumen] [minutos] [porcentaje_auto]</code> (ej. <code>simulate 300 10 70</code>).</p>'
    ],
    stats: [
      'MÉTRICAS & IMPACTO CUANTITATIVO',
      '<ul class="out-list"><li><strong>100–200</strong> facturas semanales gestionadas bajo SLA estricto.</li><li><strong>48,833</strong> documentos clasificados vía ETL en Python ($323M+ USD consolidados).</li><li><strong>−15%</strong> reducción de costos por desabastecimiento con control MRP.</li><li><strong>−30%</strong> optimización de tiempos en procesos logísticos.</li><li><strong>~97.4 h/mes</strong> ahorro promedio de horas en flujos automatizados con Power Automate y Python.</li></ul>'
    ],
    cases: [
      'CASOS DE ESTUDIO',
      '<ul class="out-list"><li><strong>01 / Power BI:</strong> dashboard comercial interno para PRIMAX Ecuador. Escribe <code>case primax</code> para desglose STAR.</li><li><strong>02 / ETL Logística:</strong> automatización de 48K+ docs en Python ($323M+ USD). <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/PROYECTO_ETL_LOGISTICA">GitHub ↗</a> · Escribe <code>case etl</code>.</li><li><strong>03 / Machine Learning:</strong> predicción de fallas con regresión logística. <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/analisis-fallas-maquinas">GitHub ↗</a> · Escribe <code>case ml</code>.</li><li><strong>04 / Mejora Continua:</strong> −15% costos y −30% tiempo en VASMAD. Escribe <code>case vasmad</code>.</li><li><strong>05 / Cosmic Atlas:</strong> simulador 3D WebGL (10 cuerpos, J2000 UTC). Escribe <code>case cosmos</code> (STAR) o <code>cosmos</code> (3D).</li></ul>'
    ],
    skills: [
      'STACK TÉCNICO & DOMINIOS',
      '<div class="out-grid"><p><span>Supply Chain &amp; Bizagi</span>MRP / PAP, gestión de inventarios, Bizagi (BPMN AS-IS/TO-BE), optimización de flujos, logística internacional, 5S y Lean.</p><p><span>Análisis &amp; BI</span>Power BI, Power Query, DAX, Excel Avanzado (VBA/Macros/Modelado financiero), SQL, KPIs operativos y comerciales.</p><p><span>Automatización &amp; IA</span>Python, Inteligencia Artificial (IA / Machine Learning), Prompt Engineering (Claude / GPT), pipelines ETL, Power Automate, n8n.</p><p><span>Gestión &amp; PMO</span>Metodología PMBOK, Bizagi Modeler, SAP ERP, control de cronogramas y entregables, gestión documental B2B.</p></div>'
    ],
    education: [
      'FORMACIÓN & CREDENCIALES VERIFICADAS',
      '<ul class="out-list"><li><strong>Ingeniería Industrial</strong> — Universidad Continental, 2022 — presente. Décimo ciclo.</li><li><strong>PMO:</strong> Dirección de Proyectos en Comunidad Estudiantil PMI (2025 — 2026).</li><li><strong>Python para Análisis de Datos:</strong> Santander Open Academy <button class="quick-run" type="button" data-run="credentials python">ver certificado</button></li><li><strong>Power BI para BI:</strong> Santander Open Academy <button class="quick-run" type="button" data-run="credentials powerbi">ver certificado</button></li><li><strong>Excel Avanzado & Automatización:</strong> Fundación Telefónica <button class="quick-run" type="button" data-run="credentials excel">ver certificado</button></li><li><strong>SQL Associate:</strong> DataCamp (SQL, PostgreSQL) <button class="quick-run" type="button" data-run="credentials sql">ver certificado</button></li><li><strong>Galactic Problem Solver:</strong> NASA Space Apps Challenge <button class="quick-run" type="button" data-run="credentials nasa">ver certificado</button></li><li><strong>Claude Code in Action:</strong> Anthropic (Automatización con IA) <button class="quick-run" type="button" data-run="credentials claude">ver certificado</button></li></ul>'
    ],
    contact: [
      'CONECTEMOS',
      '<p>¿Tienes un reto de datos, automatización u operaciones? Conversemos.</p><ul class="out-list"><li>email: <a class="out-link" href="mailto:alessandro.altamirano23@gmail.com">alessandro.altamirano23@gmail.com</a></li><li>teléfono: <a class="out-link" href="tel:+51944521832">+51 944 521 832</a></li><li>LinkedIn: <a class="out-link" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/alessandroaltamirano">alessandroaltamirano ↗</a></li></ul>'
    ],
    terms: [
      'AVISO LEGAL & POLÍTICA DE PRIVACIDAD',
      '<p>Este sitio web es un portafolio profesional de carácter técnico y demostrativo perteneciente a <span class="green">Alessandro Altamirano</span>.</p><ul class="out-list"><li><strong>Privacidad:</strong> si usas el formulario de contacto, tu nombre, correo y mensaje se guardan en una base de datos privada (Supabase) que solo el titular puede leer, con la única finalidad de responderte; no se comparten con terceros y puedes pedir su borrado por correo. El contacto directo sigue disponible vía <code>mailto:</code>.</li><li><strong>Confidencialidad:</strong> proyectos corporativos presentados bajo abstracción metodológica sin datos sensibles.</li><li><strong>Credenciales:</strong> respaldadas por certificados emitidos por Santander, DataCamp, NASA, Fundación Telefónica y Anthropic.</li></ul>'
    ]
  },
  en: {
    help: [
      'AVAILABLE COMMANDS',
      '<ul class="out-list"><li><strong>about</strong> — professional summary.</li><li><strong>experience</strong> — PRIMAX & PMO experience.</li><li><strong>simulate</strong> — interactive ROI impact calculator.</li><li><strong>cases</strong> — case studies.</li><li><strong>case [primax|etl|ml|vasmad|cosmos]</strong> — detailed STAR technical deep-dive.</li><li><strong>stats</strong> — quantitative impact metrics.</li><li><strong>skills</strong> — technical toolkit (Power BI, Python, Excel, Bizagi, AI).</li><li><strong>education</strong> — education and verified credentials.</li><li><strong>credentials [python|powerbi|excel|sql|nasa|claude]</strong> — open in-page certificate viewer.</li><li><strong>contact</strong> — ways to connect.</li><li><strong>recruiter</strong> — recruiter-friendly view.</li><li><strong>terms</strong> — legal notice, terms & privacy policy.</li><li><strong>crt</strong> — toggle background WebGL CRT monitor (Zion terminal).</li><li><strong>cv</strong> — open CV modal viewer. Press Tab to autocomplete.</li></ul>'
    ],
    about: [
      'ABOUT ME',
      '<p><span class="green">Industrial Engineering</span> student (10th semester) at Universidad Continental. I combine <span class="green">data analytics, automation, and operational control</span> with strong domain expertise in <span class="green">Supply Chain, logistics, inventory planning (MRP), and Bizagi BPMN</span>.</p><p>Experience in high-volume B2B document workflows, SAP ERP, and Project Management Office (PMO) under PMI / PMBOK standards.</p>'
    ],
    experience: [
      'EXPERIENCE / 2025 — 2026',
      '<p><span class="green">Document Management Intern</span><br>PX Servicios Generales · PRIMAX Ecuador · Lima, Peru (Nov 2025 — Apr 2026)</p><ul class="out-list"><li>Recorded and validated <strong>100–200 invoices weekly</strong> in B2B portals under strict SLAs.</li><li>Built a <strong>Power BI</strong> dashboard for sales advisors to locate assigned clients by region on an interactive map.</li><li>Advisor verification in Primax Solutions and weekly audit of <strong>100–200 invoices</strong> in SAP ERP under SLA.</li><li>Automated extraction, cleaning and consolidation of daily Excel reports.</li></ul><p style="margin-top:14px;"><span class="green">PMO Team Member</span><br>PMI Student Community · Lima, Peru (Nov 2025 — Aug 2026)</p><ul class="out-list"><li>Internal project planning, schedule control and monitoring under PMI / PMBOK standards.</li><li>Coordinated cross-functional deliverables and team communication.</li></ul>'
    ],
    simulate: [
      'OPERATIONAL IMPACT CALCULATOR (ROI)',
      '<p>Use <code>simulate</code> to run the ROI model in console or customize with: <code>simulate [volume] [minutes] [automation_percentage]</code> (e.g. <code>simulate 300 10 70</code>).</p>'
    ],
    stats: [
      'QUANTITATIVE IMPACT METRICS',
      '<ul class="out-list"><li><strong>100–200</strong> weekly invoices validated under strict SLA.</li><li><strong>48,833</strong> logistics records classified via Python ETL ($323M+ consolidated).</li><li><strong>−15%</strong> stockout cost reduction through MRP control.</li><li><strong>−30%</strong> turnaround and logistics process optimization.</li><li><strong>~97.4 h/mo</strong> average hours saved via Power Automate, AI workflows and Python.</li></ul>'
    ],
    cases: [
      'CASE STUDIES',
      '<ul class="out-list"><li><strong>01 / Power BI:</strong> internal commercial dashboard for PRIMAX Ecuador. Type <code>case primax</code> for STAR breakdown.</li><li><strong>02 / Logistics ETL:</strong> automated 48K+ records processing in Python ($323M+ USD). <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/PROYECTO_ETL_LOGISTICA">GitHub ↗</a> · Type <code>case etl</code>.</li><li><strong>03 / Machine Learning & AI:</strong> failure prediction using logistic regression. <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/analisis-fallas-maquinas">GitHub ↗</a> · Type <code>case ml</code>.</li><li><strong>04 / Continuous Improvement:</strong> Bizagi BPMN, −15% stockout costs and −30% unloading time at VASMAD. Type <code>case vasmad</code>.</li><li><strong>05 / Cosmic Atlas:</strong> 3D WebGL simulator (10 bodies, J2000 UTC). Type <code>case cosmos</code> (STAR) or <code>cosmos</code> (3D).</li></ul>'
    ],
    skills: [
      'TECHNICAL STACK & DOMAINS',
      '<div class="out-grid"><p><span>Supply Chain &amp; Bizagi</span>MRP / PAP, inventory management, Bizagi (BPMN), flow optimization, international trade & logistics, 5S & Lean.</p><p><span>Analytics &amp; BI</span>Power BI, Power Query, DAX, Advanced Excel (VBA/Macros/Financial Modeling), SQL, operational & commercial KPIs.</p><p><span>Automation &amp; AI</span>Python, Pandas, Artificial Intelligence (AI / Machine Learning), Prompt Engineering, ETL pipelines, Power Automate, n8n.</p><p><span>Management &amp; PMO</span>PMBOK methodology, Bizagi Modeler, SAP ERP, milestone control and B2B workflows.</p></div>'
    ],
    education: [
      'EDUCATION & VERIFIED CREDENTIALS',
      '<ul class="out-list"><li><strong>Industrial Engineering</strong> — Universidad Continental, 2022 — present. 10th semester.</li><li><strong>PMO:</strong> Project Management Office at PMI Student Community (2025 — 2026).</li><li><strong>Python for Data Analytics:</strong> Santander Open Academy <button class="quick-run" type="button" data-run="credentials python">view certificate</button></li><li><strong>Power BI for BI:</strong> Santander Open Academy <button class="quick-run" type="button" data-run="credentials powerbi">view certificate</button></li><li><strong>Advanced Excel & Automation:</strong> Fundación Telefónica <button class="quick-run" type="button" data-run="credentials excel">view certificate</button></li><li><strong>SQL Associate:</strong> DataCamp (SQL, PostgreSQL) <button class="quick-run" type="button" data-run="credentials sql">view certificate</button></li><li><strong>Galactic Problem Solver:</strong> NASA Space Apps Challenge <button class="quick-run" type="button" data-run="credentials nasa">view certificate</button></li><li><strong>Claude Code in Action:</strong> Anthropic (AI Automation) <button class="quick-run" type="button" data-run="credentials claude">view certificate</button></li></ul>'
    ],
    contact: [
      'LET’S CONNECT',
      '<p>Do you have a data, automation or operations challenge? Let’s talk.</p><ul class="out-list"><li>email: <a class="out-link" href="mailto:alessandro.altamirano23@gmail.com">alessandro.altamirano23@gmail.com</a></li><li>phone: <a class="out-link" href="tel:+51944521832">+51 944 521 832</a></li><li>LinkedIn: <a class="out-link" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/alessandroaltamirano">alessandroaltamirano ↗</a></li></ul>'
    ],
    terms: [
      'LEGAL NOTICE & PRIVACY POLICY',
      '<p>This website is a technical and professional demonstration portfolio owned by <span class="green">Alessandro Altamirano</span>.</p><ul class="out-list"><li><strong>Privacy:</strong> if you use the contact form, your name, email and message are stored in a private database (Supabase) readable only by the owner, for the sole purpose of replying to you; they are never shared with third parties and you can request deletion by email. Direct contact remains available via <code>mailto:</code>.</li><li><strong>Confidenciality:</strong> Corporate case studies presented under generalized methodology with zero sensitive disclosure.</li><li><strong>Credentials:</strong> Backed by verifiable certifications from Santander, DataCamp, NASA, Telefónica and Anthropic.</li></ul>'
    ]
  }
};

// Autocompletion Candidates
const names = [...Object.keys(C.es), 'credentials', 'credenciales', 'certs', 'crt', 'cosmos', 'orbit', 'space', 'solar', 'terms', 'terminos', 'legal', 'privacy', 'cv', 'resume', 'clear', 'recruiter', 'terminal', 'github', 'linkedin', 'matrix', 'case', 'intro', 'splash', 'loader', 'excel', 'bizagi', 'bpmn', 'ia', 'ai', 'ask', 'cat', 'log', 'notes', 'neofetch', 'sysinfo', 'htop', 'top', 'exit', 'bash'];

// Theme Labels Dictionary (i18n)
const themeLabels = {
  es: ['tema: verde', 'tema: cyan', 'tema: ámbar'],
  en: ['theme: green', 'theme: cyan', 'theme: amber']
};

const phosphorLabels = {
  es: ['VERDE P1', 'CYAN P4', 'ÁMBAR P3'],
  en: ['GREEN P1', 'CYAN P4', 'AMBER P3']
};

function updateThemeButtonLabel() {
  const themeBtn = document.querySelector('#theme');
  if (themeBtn) {
    themeBtn.textContent = themeLabels[lang][theme];
  }
  const phosphorVal = document.querySelector('#crtPhosphorVal');
  if (phosphorVal) {
    phosphorVal.textContent = phosphorLabels[lang][theme];
  }
}

// --- Helper Functions ---
function escapeHtml(v) {
  return String(v).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[c]));
}

function addOutput(cmd, html, customPrompt) {
  if (!out) return;
  const el = document.createElement('div');
  el.className = 'output';
  const now = new Date();
  const timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0');
  const promptUser = customPrompt || (isAiMode ? '<span class="prompt" style="color:var(--accent);">alessandro@bitacora</span>:<b>~</b>$' : '<span class="prompt">alessandro@portfolio</span>:<b>~</b>$');
  el.innerHTML = '<div class="echo-row"><p class="echo">' + promptUser + ' ' + escapeHtml(cmd) + '</p><span class="echo-badge" aria-hidden="true"><span class="echo-dot"></span>' + timeStr + '</span></div>' + html;
  out.append(el);
  out.scrollTop = out.scrollHeight;
}

// Engineering Log & First-Person Technical Knowledge Engine
function queryAiAssistant(question, userLang) {
  const q = question.toLowerCase().trim();
  const isEs = userLang === 'es';

  // 1. cat primax_log.md / PRIMAX
  if (q.includes('primax') || q.includes('factura') || q.includes('invoice') || q.includes('px') || q.includes('documental') || q.includes('b2b')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// BITÁCORA TÉCNICA // PRIMAX ECUADOR (PX SERVICIOS GENERALES)</div><p><strong>Notas de campo sobre mi experiencia en gestión documental y analítica comercial:</strong></p><ul class="out-list"><li><strong>Volumen auditado:</strong> Registro, validación y conciliación semanal de <strong>100–200 facturas comerciales</strong> en portales B2B bajo SLA estricto (100% de cumplimiento).</li><li><strong>Power BI para Asesores Comerciales:</strong> Diseñé un dashboard interactivo para que los propios asesores ubiquen geográficamente a sus clientes por región y zona en el mapa.</li><li><strong>Validación en Primax Solutions:</strong> Verificación de datos de asesores y carteras comerciales directamente en Primax Solutions (no en SAP), manteniendo el control documental de facturas en SAP ERP.</li><li><strong>Automatización en Excel y Python:</strong> Eliminé 3+ horas diarias de consolidación manual mediante rutinas de extracción, limpieza y cruce de datos.</li><li><strong>Control transaccional en SAP:</strong> Conciliación y auditoría documental en SAP ERP con 0 discrepancias de auditoría.</li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// DEV LOG // PRIMAX ECUADOR (PX SERVICES)</div><p><strong>Field notes on document management and commercial analytics:</strong></p><ul class="out-list"><li><strong>Audited volume:</strong> Processed and verified <strong>100–200 weekly B2B invoices</strong> maintaining 100% SLA compliance with zero audit findings.</li><li><strong>Power BI for Sales Advisors:</strong> Built an interactive dashboard enabling sales advisors themselves to geographically locate assigned clients across regions and zones.</li><li><strong>Primax Solutions Verification:</strong> Verified advisor data and client portfolios directly in Primax Solutions (not SAP), while handling invoice controls in SAP ERP.</li><li><strong>Automation in Excel & Python:</strong> Eliminated 3+ daily hours of manual consolidation bottlenecks via automated extraction and cleaning scripts.</li><li><strong>Transactional SAP ERP management:</strong> Reconciliation and execution across SAP ERP with zero discrepancies.</li></ul></div>';
  }

  // 2. cat etl_pipeline.py / ETL 48K Docs
  if (q.includes('etl') || (q.includes('python') && q.includes('logist')) || q.includes('48') || q.includes('pipeline') || q.includes('openpyxl')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// BITÁCORA TÉCNICA // PIPELINE ETL EN PYTHON (48,833 REGISTROS)</div><p><strong>Arquitectura y lecciones del pipeline de datos logísticos:</strong></p><ul class="out-list"><li><strong>Procesamiento masivo:</strong> Ingesta, limpieza y clasificación automatizada de <strong>48,833 registros logísticos</strong> consolidando más de <strong>$323M+ USD</strong>.</li><li><strong>Gestión de memoria:</strong> Implementé lectura por lotes (<code>chunksize=10000</code>) y tipado estricto en Pandas para evitar saturación de memoria RAM.</li><li><strong>Generación de reportes ejecutivos:</strong> Automatización con <code>openpyxl</code> para generar libros Excel con estilos corporativos y despacho automático por correo con <code>smtplib</code>.</li><li><strong>Repositorio en GitHub:</strong> <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/PROYECTO_ETL_LOGISTICA">github.com/legacyum/PROYECTO_ETL_LOGISTICA ↗</a></li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// DEV LOG // PYTHON ETL PIPELINE (48,833 RECORDS)</div><p><strong>Architecture and field lessons from logistics data pipeline:</strong></p><ul class="out-list"><li><strong>Massive processing:</strong> Automated extraction, cleaning, and classification of <strong>48,833 logistics records</strong> totaling over <strong>$323M+ USD</strong>.</li><li><strong>Memory optimization:</strong> Handled batch ingestion with <code>chunksize=10000</code> in Pandas to avoid local memory bottlenecks.</li><li><strong>Executive report generation:</strong> Styled Excel workbook creation via <code>openpyxl</code> and automated dispatch using <code>smtplib</code>.</li><li><strong>GitHub repository:</strong> <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/PROYECTO_ETL_LOGISTICA">github.com/legacyum/PROYECTO_ETL_LOGISTICA ↗</a></li></ul></div>';
  }

  // 3. cat vasmad_mrp.md / Supply Chain / 5S
  if (q.includes('vasmad') || q.includes('mrp') || q.includes('5s') || q.includes('desabastecimiento') || q.includes('descarga') || q.includes('almacen') || q.includes('almacén') || q.includes('supply chain') || q.includes('logistica') || q.includes('logistics')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// BITÁCORA TÉCNICA // REINGENIERÍA LOGÍSTICA & MRP (VASMAD)</div><p><strong>Diagnóstico e intervenciones en planta:</strong></p><ul class="out-list"><li><strong>Control de inventarios MRP:</strong> Reducción del <strong>15% en costos por desabastecimiento</strong> mediante el cálculo dinámico de Punto de Reorden (ROP) y Stock de Seguridad con nivel de servicio al 95%.</li><li><strong>Optimización de patio y descarga:</strong> Reducción del <strong>30% en tiempos de descarga de camiones</strong> aplicando zonificación física 5S y flujos automatizados de órdenes de compra en Power Automate.</li><li><strong>Mapeo de procesos en Bizagi:</strong> Diagramé los flujos AS-IS identificando cuellos de botella en recepción y diseñé el estándar TO-BE implementado con los operarios.</li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// DEV LOG // SUPPLY CHAIN & MRP REENGINEERING (VASMAD)</div><p><strong>Plant diagnostics and operational implementations:</strong></p><ul class="out-list"><li><strong>MRP Inventory Control:</strong> Reduced <strong>stockout costs by 15%</strong> through dynamic Reorder Point (ROP) and Safety Stock calculation at a 95% service level.</li><li><strong>Receiving bay optimization:</strong> Cut <strong>unloading turnaround times by 30%</strong> using 5S visual layout and automated purchase order flows in Power Automate.</li><li><strong>Bizagi process mapping:</strong> Mapped AS-IS flows to eliminate bottlenecks in receiving and established the standardized TO-BE workflow.</li></ul></div>';
  }

  // 4. cat bizagi_bpmn.md / BPMN
  if (q.includes('bizagi') || q.includes('bpmn') || q.includes('proceso') || q.includes('process') || q.includes('diagrama') || q.includes('flujo')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// BITÁCORA TÉCNICA // BIZAGI & MODELADO BPMN 2.0</div><p><strong>Metodología de análisis y reingeniería de procesos:</strong></p><ul class="out-list"><li><strong>Levantamiento en campo (AS-IS):</strong> Entrevistas directas con operarios, medición de tiempos de ciclo y mapeo de compuertas de decisión con estándar BPMN 2.0.</li><li><strong>Detección de cuellos de botella:</strong> Identificación de tiempos muertos en aprobaciones manuales y redundancia de datos entre departamentos.</li><li><strong>Diseño de procesos optimizados (TO-BE):</strong> Estandarización de carriles (swimlanes), puntos de control de calidad y automatización de traspasos entre sistemas.</li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// DEV LOG // BIZAGI & BPMN 2.0 PROCESS MODELING</div><p><strong>Process analysis and reengineering methodology:</strong></p><ul class="out-list"><li><strong>Field mapping (AS-IS):</strong> Direct interviews with floor workers, cycle time measurement, and BPMN 2.0 decision mapping.</li><li><strong>Bottleneck elimination:</strong> Pinpointed dead time in manual approval sign-offs and cross-department data redundancy.</li><li><strong>Optimized process design (TO-BE):</strong> Standardized swimlanes, quality gates, and automated handoffs between systems.</li></ul></div>';
  }

  // 5. cat ml_telemetry.py / Machine Learning
  if (q.includes('ml') || q.includes('machine learning') || q.includes('fallas') || q.includes('telemetria') || q.includes('telemetry') || q.includes('predictivo') || q.includes('predictive') || q.includes('ia') || q.includes('ai') || q.includes('claude')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// BITÁCORA TÉCNICA // MANTENIMIENTO PREDICTIVO & MACHINE LEARNING</div><p><strong>Implementación de modelos analíticos en planta industrial:</strong></p><ul class="out-list"><li><strong>Detección temprana de averías:</strong> Modelo de Regresión Logística multivariable en Python (scikit-learn) entrenado sobre telemetría de sensores (temperatura, torque, rpm, vibración).</li><li><strong>Métricas reales:</strong> <strong>91.4% de Accuracy</strong> y <strong>0.88 de F1-Score</strong>, priorizando Recall para no dejar pasar fallas críticas con tasa de falsos positivos inferior al 5%.</li><li><strong>Certificación Anthropic:</strong> Certificado en <em>Claude Code in Action</em> para automatización con agentes y flujos de trabajo basados en IA.</li><li><strong>Repositorio en GitHub:</strong> <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/analisis-fallas-maquinas">github.com/legacyum/analisis-fallas-maquinas ↗</a></li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// DEV LOG // PREDICTIVE MAINTENANCE & MACHINE LEARNING</div><p><strong>Industrial plant analytical model implementation:</strong></p><ul class="out-list"><li><strong>Early failure classification:</strong> Multivariate Logistic Regression pipeline in Python (scikit-learn) trained on sensor telemetry (temperature, torque, rpm, vibration).</li><li><strong>Performance metrics:</strong> <strong>91.4% Accuracy</strong> and <strong>0.88 F1-Score</strong>, prioritizing Recall to prevent catastrophic machine downtime.</li><li><strong>Anthropic certified:</strong> Certified in <em>Claude Code in Action</em> for AI agents and structured engineering workflows.</li><li><strong>GitHub repository:</strong> <a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/analisis-fallas-maquinas">github.com/legacyum/analisis-fallas-maquinas ↗</a></li></ul></div>';
  }

  // 6. Why hire / Value proposition
  if (q.includes('contrat') || q.includes('hire') || q.includes('por que') || q.includes('por qué') || q.includes('why') || q.includes('perfil') || q.includes('valor') || q.includes('propuesta') || q.includes('fortaleza')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// PROPUESTA DE VALOR // ALESSANDRO ALTAMIRANO</div><p><strong>¿Por qué mi perfil aporta valor directo a tu equipo de operaciones y datos?</strong></p><ul class="out-list"><li><strong>Perfil híbrido único:</strong> Combino la visión estratégica de <strong>Ingeniería Industrial</strong> (10° ciclo) con dominio técnico de <strong>analítica de datos</strong> (Power BI, Python, SQL) y <strong>automatización de procesos</strong> (Bizagi BPMN, Power Automate, IA).</li><li><strong>Experiencia corporativa comprobada:</strong> En <strong>PRIMAX Ecuador</strong> gestioné y auditó 100–200 facturas B2B semanales bajo SLA estricto, construyendo dashboards comerciales en Power BI y automatizando reportes diarios con 0% margen de error.</li><li><strong>Foco directo en ROI y eficiencia:</strong> En <strong>VASMAD</strong> redujo un 15% los costos por desabastecimiento (MRP) y optimizó un 30% los tiempos de descarga logística aplicando Lean y BPMN.</li><li><strong>Mentalidad de mejora continua:</strong> Certificado por Santander, Anthropic (Claude Code in Action), Fundación Telefónica y NASA Space Apps Challenge.</li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// VALUE PROPOSITION // ALESSANDRO ALTAMIRANO</div><p><strong>Why does my profile deliver immediate value to operations & data teams?</strong></p><ul class="out-list"><li><strong>Unique hybrid skill set:</strong> Combines <strong>Industrial Engineering</strong> rigor (10th semester) with deep technical expertise in <strong>data analytics</strong> (Power BI, Python, SQL) and <strong>process automation</strong> (Bizagi BPMN, Power Automate, AI).</li><li><strong>Proven corporate track record:</strong> At <strong>PRIMAX Ecuador</strong>, handled and validated 100–200 weekly B2B invoices under strict SLAs, built commercial Power BI dashboards, and automated daily reporting.</li><li><strong>Direct ROI & operations focus:</strong> Reduced stockout costs by 15% (MRP) and cut logistics turnaround times by 30% at <strong>VASMAD</strong> through Lean & BPMN reengineering.</li><li><strong>Continuous learning mindset:</strong> Certified by Santander, Anthropic (Claude Code in Action), Fundación Telefónica, and NASA Space Apps Challenge.</li></ul></div>';
  }

  // 7. General Python & Power BI & Data
  if (q.includes('python') || q.includes('power bi') || q.includes('bi') || q.includes('dax') || q.includes('sql') || q.includes('data') || q.includes('dato')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// NOTAS DE CAMPO // PYTHON, ETL Y POWER BI</div><p><strong>Capacidades analíticas y de ingeniería de datos:</strong></p><ul class="out-list"><li><strong>Pipeline ETL en Python (Pandas / OpenPyXL):</strong> Procesó y clasificó de forma automatizada <strong>48,833 registros logísticos</strong> consolidando más de <strong>$323M USD</strong> con generación de reportes ejecutivos y despacho automático vía SMTP.</li><li><strong>Power BI & DAX Avanzado:</strong> Modelado dimensional en estrella, medidas DAX complejas, time-intelligence, optimización en Power Query y diseño de interfaces ejecutivas con alta usabilidad.</li><li><strong>Certificaciones oficiales:</strong> Certificado en <em>Python para Análisis de Datos</em> y <em>Power BI para Business Intelligence</em> por Santander Open Academy.</li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// DEV NOTES // PYTHON, ETL & POWER BI PROFICIENCY</div><p><strong>Data analytics and engineering capabilities:</strong></p><ul class="out-list"><li><strong>Python Logistics ETL Pipeline:</strong> Automated data extraction, classification and consolidation of <strong>48,833 logistics records</strong> totaling over <strong>$323M USD</strong>, with automated Excel generation and SMTP dispatch.</li><li><strong>Power BI & Advanced DAX:</strong> Star schema dimensional modeling, complex DAX measures, time-intelligence calculations, Power Query ETL, and executive UX dashboards.</li><li><strong>Official credentials:</strong> Certified in <em>Python for Data Analysis</em> and <em>Power BI for Business Intelligence</em> by Santander Open Academy.</li></ul></div>';
  }

  // 8. Excel
  if (q.includes('excel') || q.includes('macro') || q.includes('vba') || q.includes('tablas dinamicas') || q.includes('pivot')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// NOTAS // EXCEL AVANZADO & AUTOMATIZACIÓN</div><p><strong>Dominio de Microsoft Excel a nivel corporativo:</strong></p><ul class="out-list"><li>Certificación oficial en <em>Excel Avanzado & Automatización</em> por Fundación Telefónica.</li><li>Modelado financiero, macros en VBA para automatización de tareas repetitivas, tablas y gráficos dinámicos avanzados, fórmulas matriciales y Power Query para integración de datos.</li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// NOTES // ADVANCED EXCEL & AUTOMATION</div><p><strong>Corporate Microsoft Excel mastery:</strong></p><ul class="out-list"><li>Certified in <em>Advanced Excel & Automation</em> by Fundación Telefónica.</li><li>Financial modeling, VBA macros for routine automation, advanced dynamic pivot tables, complex matrix formulas, and Power Query data transformation.</li></ul></div>';
  }

  // 9. Contact
  if (q.includes('contacto') || q.includes('contact') || q.includes('telefono') || q.includes('teléfono') || q.includes('correo') || q.includes('email') || q.includes('linkedin') || q.includes('celular')) {
    return isEs
      ? '<div class="ai-response-box"><div class="ai-header-tag">// DATOS DE CONTACTO // DIRECTO</div><p>Puedes comunicarte directamente con Alessandro a través de:</p><ul class="out-list"><li>Email: <a class="out-link" href="mailto:alessandro.altamirano23@gmail.com">alessandro.altamirano23@gmail.com</a></li><li>Teléfono: <a class="out-link" href="tel:+51944521832">+51 944 521 832</a></li><li>LinkedIn: <a class="out-link" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/alessandroaltamirano">linkedin.com/in/alessandroaltamirano ↗</a></li></ul></div>'
      : '<div class="ai-response-box"><div class="ai-header-tag">// CONTACT DETAILS // DIRECT</div><p>You can reach Alessandro directly via:</p><ul class="out-list"><li>Email: <a class="out-link" href="mailto:alessandro.altamirano23@gmail.com">alessandro.altamirano23@gmail.com</a></li><li>Phone: <a class="out-link" href="tel:+51944521832">+51 944 521 832</a></li><li>LinkedIn: <a class="out-link" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/alessandroaltamirano">linkedin.com/in/alessandroaltamirano ↗</a></li></ul></div>';
  }

  // Default fallback
  return isEs
    ? '<div class="ai-response-box"><div class="ai-header-tag">// BITÁCORA TÉCNICA DE ALESSANDRO</div><p>Consulta registrada sobre: <em>"' + escapeHtml(question) + '"</em>.</p><p>Soy estudiante de 10° ciclo de <strong>Ingeniería Industrial</strong> en la Universidad Continental, especializado en <strong>Supply Chain, Analítica de Datos (Power BI, Python, SQL), Modelado de Procesos (Bizagi BPMN) y Automatización</strong>.</p><p>Comandos recomendados: <code>cat primax_log.md</code>, <code>cat etl_pipeline.py</code>, <code>cat vasmad_mrp.md</code> o <code>cat bizagi_bpmn.md</code>.</p></div>'
    : '<div class="ai-response-box"><div class="ai-header-tag">// ALESSANDRO FIELD LOGS</div><p>Query logged regarding: <em>"' + escapeHtml(question) + '"</em>.</p><p>I am a 10th-semester <strong>Industrial Engineering</strong> student at Universidad Continental specializing in <strong>Supply Chain, Data Analytics (Power BI, Python, SQL), Process Reengineering (Bizagi BPMN), and Automation</strong>.</p><p>Recommended commands: <code>cat primax_log.md</code>, <code>cat etl_pipeline.py</code>, <code>cat vasmad_mrp.md</code>, or <code>cat bizagi_bpmn.md</code>.</p></div>';
}

function getNeofetchOutput() {
  return '<div class="neofetch-wrap"><pre class="neofetch-ascii">' +
'      /\\\n' +
'     /  \\\n' +
'    / /\\ \\\n' +
'   / /  \\ \\\n' +
'  / /    \\ \\\n' +
' /_/      \\_\\\n' +
'</pre><div class="neofetch-info">' +
'<div style="font-weight:700;color:var(--accent);">alessandro@AltamiranoOS</div>' +
'<div class="neofetch-divider"></div>' +
'<div class="neofetch-row"><span class="neofetch-key">OS:</span><span class="neofetch-val">Industrial-Eng-Sys v2.6 x86_64</span></div>' +
'<div class="neofetch-row"><span class="neofetch-key">Host:</span><span class="neofetch-val">Universidad Continental (10° Ciclo)</span></div>' +
'<div class="neofetch-row"><span class="neofetch-key">Kernel:</span><span class="neofetch-val">Supply-Chain · Data · Operations</span></div>' +
'<div class="neofetch-row"><span class="neofetch-key">Uptime:</span><span class="neofetch-val">2022 — 2026 (4+ years continuous growth)</span></div>' +
'<div class="neofetch-row"><span class="neofetch-key">Shell:</span><span class="neofetch-val">bash 5.2 / zsh / altamirano-cli</span></div>' +
'<div class="neofetch-row"><span class="neofetch-key">Packages:</span><span class="neofetch-val">Power BI, Python, SQL, Excel, Bizagi, SAP ERP, IA</span></div>' +
'<div class="neofetch-row"><span class="neofetch-key">Certifications:</span><span class="neofetch-val">Santander, Telefónica, Anthropic, NASA Space Apps, DataCamp</span></div>' +
'<div class="neofetch-row"><span class="neofetch-key">Memory:</span><span class="neofetch-val" style="color:#00ff66;">100% Focused / Available for Opportunities</span></div>' +
'<div class="neofetch-palette">' +
'<span class="palette-block" style="background:#00ff66;"></span>' +
'<span class="palette-block" style="background:#00e5ff;"></span>' +
'<span class="palette-block" style="background:#ffb700;"></span>' +
'<span class="palette-block" style="background:#d4af37;"></span>' +
'<span class="palette-block" style="background:#70a080;"></span>' +
'<span class="palette-block" style="background:#ffffff;"></span>' +
'</div></div></div>';
}

function getHtopOutput() {
  return '<div class="htop-wrap"><table class="htop-table">' +
'<thead><tr><th class="htop-th">PID</th><th class="htop-th">USER</th><th class="htop-th">CPU%</th><th class="htop-th">MEM%</th><th class="htop-th">STATE</th><th class="htop-th">COMMAND</th></tr></thead>' +
'<tbody>' +
'<tr><td class="htop-td htop-pid">1024</td><td class="htop-td">alessandro</td><td class="htop-td">28.4%</td><td class="htop-td">14.2%</td><td class="htop-td htop-status-run">RUN</td><td class="htop-td">python -m etl_logistics_pipeline.py --docs 48833</td></tr>' +
'<tr><td class="htop-td htop-pid">1025</td><td class="htop-td">alessandro</td><td class="htop-td">19.2%</td><td class="htop-td">22.8%</td><td class="htop-td htop-status-run">RUN</td><td class="htop-td">powerbi.service --dashboard primax_kpis.pbix</td></tr>' +
'<tr><td class="htop-td htop-pid">1026</td><td class="htop-td">alessandro</td><td class="htop-td">12.5%</td><td class="htop-td">8.6%</td><td class="htop-td htop-status-run">RUN</td><td class="htop-td">sap_gui.daemon --b2b-invoices-audit</td></tr>' +
'<tr><td class="htop-td htop-pid">1027</td><td class="htop-td">alessandro</td><td class="htop-td">9.1%</td><td class="htop-td">6.4%</td><td class="htop-td htop-status-run">RUN</td><td class="htop-td">bizagi_modeler --bpmn vasmad_to_be.bpm</td></tr>' +
'<tr><td class="htop-td htop-pid">1028</td><td class="htop-td">alessandro</td><td class="htop-td">15.0%</td><td class="htop-td">18.0%</td><td class="htop-td htop-status-run">RUN</td><td class="htop-td">anthropic_claude_agent --mode engineering_log</td></tr>' +
'</tbody></table></div>';
}

function runCommand(raw) {
  const trimmed = raw.trim();
  const cmd = trimmed.toLowerCase();
  if (!cmd) return;
  
  history.unshift(trimmed);
  index = -1;
  draftInput = '';

  const termWindow = document.querySelector('#terminalWindow');
  if (termWindow) {
    termWindow.classList.add('term-executing');
    setTimeout(() => termWindow.classList.remove('term-executing'), 220);
  }

  if (cmd === 'clear') {
    if (out) out.innerHTML = '';
    return;
  }

  // Handle Bitácora / AI Mode exit commands
  if (isAiMode && (cmd === 'exit' || cmd === 'bash' || cmd === 'cli' || cmd === 'terminal')) {
    isAiMode = false;
    updateTerminalAiState();
    addOutput(cmd, '<p><span class="green">' + (lang === 'es' ? '✓ Modo Bitácora desactivado. Regresando a Bash estándar.' : '✓ Log Mode disabled. Returning to standard Bash.') + '</span></p>');
    return;
  }

  // If in Bitácora / AI Mode, all raw text is directly processed as notes queries
  if (isAiMode) {
    addOutput(trimmed, queryAiAssistant(trimmed, lang));
    return;
  }

  if (cmd === 'cv' || cmd === 'resume') {
    openCvModal();
    addOutput(cmd, '<p>' + (lang === 'es' ? 'Abriendo visor modal de CV…' : 'Opening CV modal viewer…') + ' <a class="out-link" target="_blank" rel="noreferrer" href="CV_Alessandro_Altamirano_Salazar_2026.pdf">ver_cv.pdf ↗</a></p>');
    return;
  }
  if (cmd === 'terms' || cmd === 'terminos' || cmd === 'legal' || cmd === 'privacy') {
    openTermsModal();
    addOutput(cmd, '<p><span class="green">' + (lang === 'es' ? '✓ Abriendo modal de Términos de Uso y Privacidad…' : '✓ Opening Terms of Use & Privacy modal…') + '</span></p>');
    return;
  }
  if (cmd === 'credentials' || cmd === 'credenciales' || cmd === 'certs' || cmd === 'certificados' || cmd.startsWith('credentials ') || cmd.startsWith('credenciales ') || cmd.startsWith('certs ')) {
    const parts = cmd.split(/\s+/);
    const targetCred = normalizeCredentialId(parts[1] || 'python');
    openCredentialModal(targetCred);
    const credItem = CREDENTIALS_DATA[targetCred] || CREDENTIALS_DATA.python;
    const credTitle = credItem.title[lang] || credItem.title.es;
    addOutput(cmd, '<p><span class="green">' + (lang === 'es' ? '✓ Abriendo visor de credenciales en la página: ' : '✓ Opening in-page credentials viewer: ') + '<strong>' + escapeHtml(credTitle) + '</strong></span></p>');
    return;
  }
  if (cmd === 'intro' || cmd === 'splash' || cmd === 'loader') {
    if (typeof window.__replayPreloader === 'function') {
      window.__replayPreloader();
      addOutput(cmd, '<p><span class="green">' + (lang === 'es' ? '✓ Reanudando intro con Depth-Text 3D…' : '✓ Replaying 3D Depth-Text intro…') + '</span></p>');
      return;
    }
  }
  if (cmd.startsWith('simulate') || cmd.startsWith('simulador') || cmd.startsWith('calc')) {
    const parts = cmd.split(/\s+/);
    let vol = parseInt(parts[1], 10);
    let min = parseInt(parts[2], 10);
    let pct = parseInt(parts[3], 10);
    if (isNaN(vol)) vol = 150;
    if (isNaN(min)) min = 12;
    if (isNaN(pct)) pct = 75;
    addOutput(cmd, calculateSimulatorCli(vol, min, pct));
    return;
  }
  if (cmd === 'matrix' || cmd === 'rain') {
    if (typeof window.__boostBinaryMatrix === 'function') {
      window.__boostBinaryMatrix();
    }
    addOutput(cmd, '<p><span class="green">' + (lang === 'es' ? '✓ Modo Matrix sobrecargado: velocidad e iluminación maximizadas.' : '✓ Matrix mode boosted: velocity and luminescence maximized.') + '</span></p>');
    return;
  }
  if (cmd === 'neofetch' || cmd === 'sysinfo') {
    addOutput(cmd, getNeofetchOutput());
    return;
  }
  if (cmd === 'boot' || cmd === 'crt boot' || cmd === 'robco' || cmd === 'pipboy') {
    if (typeof window.__replayCrtBoot === 'function') {
      window.__replayCrtBoot();
    }
    addOutput(cmd, '<p class="output-title">// ROBCO INDUSTRIES (TM) TERMLINK PROTOCOL</p><p><span class="green">' + (lang === 'es' ? '✓ Reiniciando monitor de tubo catódico: haz de electrones, desmagnetización y calentamiento de fósforo activados.' : '✓ Re-initializing cathode ray tube: electron beam, degaussing, and phosphor warm-up triggered.') + '</span></p>');
    return;
  }
  if (cmd === 'crt' || cmd === 'crt toggle' || cmd === 'crt on' || cmd === 'crt off' || cmd.startsWith('crt variant')) {
    if (cmd.startsWith('crt variant')) {
      const parts = cmd.split(/\s+/);
      const variant = parts[2];
      if (['terminal', 'cinematic', 'blue-screen', 'nintendo'].includes(variant)) {
        if (window.__crtSystem && typeof window.__crtSystem.setVariant === 'function') {
          window.__crtSystem.setVariant(variant);
          addOutput(cmd, '<p class="output-title">// THREEUI CRT BACKGROUND</p><p><span class="green">' + (lang === 'es' ? '✓ Variante ThreeUI cambiada a: ' + variant : '✓ ThreeUI variant set to: ' + variant) + '</span></p>');
          return;
        }
      }
    }
    let targetState;
    if (cmd === 'crt on') targetState = true;
    else if (cmd === 'crt off') targetState = false;
    else targetState = undefined;
    const newState = typeof window.__toggleCrt === 'function' ? window.__toggleCrt(targetState) : true;
    const msg = newState
      ? (lang === 'es' ? '✓ Lente Óptico CRT y Fondo WebGL Zion activados: toda la web visualizada a través de tubo catódico ThreeUI.' : '✓ CRT Optical Lens & WebGL Zion Background enabled: full web viewed through ThreeUI cathode ray tube.')
      : (lang === 'es' ? '✓ Lente Óptico CRT y Fondo WebGL Zion desactivados: vista moderna limpia.' : '✓ CRT Optical Lens & WebGL Zion Background disabled: clean modern view.');
    addOutput(cmd, '<p class="output-title">// THREEUI CRT SYSTEM</p><p><span class="green">' + msg + '</span></p>');
    return;
  }
  if (cmd === 'cosmos' || cmd === 'orbit' || cmd === 'space' || cmd === 'solar') {
    openCosmosModal();
    addOutput(cmd, '<p class="output-title">// ' + (lang === 'es' ? 'COSMIC ATLAS 3D · SISTEMA SOLAR' : 'COSMIC ATLAS 3D · SOLAR SYSTEM') + '</p><p><span class="green">' + (lang === 'es' ? '✓ Desplegando simulador astronómico WebGL interactivo...' : '✓ Launching interactive WebGL astronomy simulator...') + '</span></p>');
    return;
  }
  // --- ROBCO CYBER-CAT 3D COMPANION CLI SUITE ---
  if (cmd === 'cat help' || cmd === 'gato ayuda') {
    const isEs = lang === 'es';
    const html = '<div class="cat-cli-help">' +
      '<p class="output-title">// ROBCO FELINE · ' + (isEs ? 'COMANDOS DISPONIBLES' : 'AVAILABLE COMMANDS') + '</p>' +
      '<ul style="list-style:none; padding:0; margin:6px 0; font-family:monospace; font-size:12px; line-height:1.6;">' +
        '<li><code class="green">cat</code> / <code class="green">gato</code> : ' + (isEs ? 'Invoca y muestra la ficha de estado del gato.' : 'Summons and displays companion status.') + '</li>' +
        '<li><code class="green">cat pet</code> / <code class="green">gato acariciar</code> : ' + (isEs ? 'Acaricia al gato (ronroneo sintetizado a 25Hz + corazones).' : 'Pet the cat (synthesized 25Hz purr + hearts).') + '</li>' +
        '<li><code class="green">cat play</code> / <code class="green">cat yarn</code> : ' + (isEs ? 'Lanza el ovillo de lana con física rebotable.' : 'Spawns bouncy physics yarn ball.') + '</li>' +
        '<li><code class="green">cat roam</code> / <code class="green">gato pasear</code> : ' + (isEs ? 'Hace que el gato camine libremente trepando tarjetas.' : 'Cat roams freely climbing across cards.') + '</li>' +
        '<li><code class="green">cat home</code> / <code class="green">gato base</code> : ' + (isEs ? 'Regresa al gato a su pedestal neón en la esquina.' : 'Returns cat to its corner dais.') + '</li>' +
        '<li><code class="green">cat sleep</code> / <code class="green">gato dormir</code> : ' + (isEs ? 'Hace que se acurruque a dormir la siesta (Zzz).' : 'Puts cat to nap (catloaf pose + Zzz).') + '</li>' +
        '<li><code class="green">cat wake</code> / <code class="green">gato despertar</code> : ' + (isEs ? 'Despierta al gato de su siesta.' : 'Wakes cat up from sleep.') + '</li>' +
        '<li><code class="green">cat fur &lt;orange|tuxedo|calico|siamese|black|white|gray|neon&gt;</code> : ' + (isEs ? 'Cambia el pelaje procedural.' : 'Changes procedural fur coat.') + '</li>' +
        '<li><code class="green">cat acc &lt;none|visor|crown|wizard|glasses|bowtie|halo&gt;</code> : ' + (isEs ? 'Equipa un accesorio 3D procedural.' : 'Equips a procedural 3D accessory.') + '</li>' +
        '<li><code class="green">cat style &lt;3d|ascii|hybrid&gt;</code> : ' + (isEs ? 'Cambia el motor de renderizado.' : 'Toggles 3D / ASCII rendering style.') + '</li>' +
        '<li><code class="green">cat follow &lt;on|off&gt;</code> : ' + (isEs ? 'Activa o desactiva perseguir el cursor.' : 'Toggles mouse cursor chasing.') + '</li>' +
        '<li><code class="green">cat custom</code> / <code class="green">gato personalizar</code> : ' + (isEs ? 'Abre el panel interactivo de personalización.' : 'Opens the interactive customization panel.') + '</li>' +
      '</ul>' +
    '</div>';
    addOutput(cmd, html);
    return;
  }

  if (cmd === 'cat pet' || cmd === 'gato pet' || cmd === 'gato acariciar' || cmd === 'acariciar' || cmd === 'cat purr' || cmd === 'gato purr') {
    if (typeof window.__summonCat === 'function') window.__summonCat();
    if (typeof window.__petCat === 'function') window.__petCat();
    addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'CARICIA & RONRONEO' : 'PET & PURR') + '</p><p><span class="green">' + (lang === 'es' ? '❤️ ¡Has acariciado al gato! Ronroneo Web Audio a 25Hz y partículas fosforescentes activadas.' : '❤️ You petted the cat! 25Hz Web Audio purr & glowing heart particles activated.') + '</span></p>');
    return;
  }

  if (cmd === 'cat play' || cmd === 'gato play' || cmd === 'cat yarn' || cmd === 'gato jugar' || cmd === 'jugar' || cmd === 'gato ovillo') {
    if (typeof window.__summonCat === 'function') window.__summonCat();
    if (typeof window.__spawnYarn === 'function') window.__spawnYarn();
    addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'OVILLO DE LANA' : 'YARN BALL') + '</p><p><span class="green">' + (lang === 'es' ? '🧶 ¡Lanzando ovillo de lana! Impulso físico de rebote y maullido activados.' : '🧶 Bouncing yarn ball spawned! Physics kick & meow activated.') + '</span></p>');
    return;
  }

  if (cmd === 'cat roam' || cmd === 'gato roam' || cmd === 'cat walk' || cmd === 'gato pasear' || cmd === 'gato caminar') {
    if (typeof window.__summonCat === 'function') window.__summonCat();
    if (typeof window.__startCatRoam === 'function') window.__startCatRoam();
    addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'MODO PASEO LIBRE' : 'FREE ROAMING MODE') + '</p><p><span class="green">' + (lang === 'es' ? '🐾 Gato en exploración autónoma: trepando por las tarjetas del portafolio y persiguiendo el cursor.' : '🐾 Autonomous roam active: cat climbing portfolio cards & following cursor.') + '</span></p>');
    return;
  }

  if (cmd === 'cat home' || cmd === 'cat base' || cmd === 'gato casa' || cmd === 'gato base') {
    if (typeof window.__stopCatRoam === 'function') window.__stopCatRoam();
    addOutput(cmd, '<p class="output-title">// ' + (lang === 'es' ? 'GATO 3D · RETORNO A BASE' : '3D CAT · RETURN TO BASE') + '</p><p><span class="green">' + (lang === 'es' ? '🏠 El gato 3D ha regresado a su pedestal neón en la esquina.' : '🏠 3D Cat returned to its neon corner dais.') + '</span></p>');
    return;
  }

  if (cmd === 'cat sleep' || cmd === 'gato sleep' || cmd === 'gato dormir' || cmd === 'cat nap' || cmd === 'gato siesta') {
    if (typeof window.__summonCat === 'function') window.__summonCat();
    if (typeof window.__sleepCat === 'function') window.__sleepCat();
    addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'MODO SUEÑO' : 'NAP MODE') + '</p><p><span class="green">' + (lang === 'es' ? '💤 El gato se ha acurrucado plácidamente en postura de hogaza. Zzz...' : '💤 Cat curled up in catloaf pose. Zzz...') + '</span></p>');
    return;
  }

  if (cmd === 'cat wake' || cmd === 'gato despertar' || cmd === 'cat wakeup') {
    if (typeof window.__wakeUpCat === 'function') window.__wakeUpCat();
    addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'DESPERTAR' : 'WAKE UP') + '</p><p><span class="green">' + (lang === 'es' ? '🐾 ¡El gato se ha despertado y está listo para jugar!' : '🐾 Cat woke up and is ready to play!') + '</span></p>');
    return;
  }

  if (cmd.startsWith('cat fur') || cmd.startsWith('gato pelaje')) {
    const parts = cmd.split(/\s+/);
    const furName = (parts[2] || '').toLowerCase();
    const validFurs = ['orange', 'tuxedo', 'calico', 'siamese', 'black', 'white', 'gray', 'neon'];
    if (validFurs.includes(furName) || /^#[0-9a-f]{6}$/i.test(furName)) {
      if (typeof window.__summonCat === 'function') window.__summonCat();
      if (typeof window.__setCatFur === 'function') window.__setCatFur(furName);
      addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'PELAJE ACTUALIZADO' : 'COAT UPDATED') + '</p><p><span class="green">' + (lang === 'es' ? '🎨 Pelaje cambiado a: ' : '🎨 Coat changed to: ') + '<strong>' + furName.toUpperCase() + '</strong></span></p>');
    } else {
      addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'PELAJES DISPONIBLES' : 'AVAILABLE COATS') + '</p><p>' + (lang === 'es' ? 'Uso:' : 'Usage:') + ' <code>cat fur &lt;orange|tuxedo|calico|siamese|black|white|gray|neon&gt;</code></p><p style="margin-top:6px;">' +
        '<button class="quick-run" type="button" data-run="cat fur orange">orange</button> · ' +
        '<button class="quick-run" type="button" data-run="cat fur tuxedo">tuxedo</button> · ' +
        '<button class="quick-run" type="button" data-run="cat fur calico">calico</button> · ' +
        '<button class="quick-run" type="button" data-run="cat fur siamese">siamese</button> · ' +
        '<button class="quick-run" type="button" data-run="cat fur black">black</button> · ' +
        '<button class="quick-run" type="button" data-run="cat fur white">white</button> · ' +
        '<button class="quick-run" type="button" data-run="cat fur gray">gray</button> · ' +
        '<button class="quick-run" type="button" data-run="cat fur neon">neon</button>' +
      '</p>');
    }
    return;
  }

  if (cmd.startsWith('cat acc') || cmd.startsWith('gato acc') || cmd.startsWith('cat accessory')) {
    const parts = cmd.split(/\s+/);
    const accName = (parts[2] || '').toLowerCase();
    const validAcc = ['none', 'visor', 'crown', 'wizard', 'glasses', 'bowtie', 'halo'];
    if (validAcc.includes(accName)) {
      if (typeof window.__summonCat === 'function') window.__summonCat();
      if (typeof window.__setCatAccessory === 'function') window.__setCatAccessory(accName);
      addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'ACCESORIO 3D' : '3D ACCESSORY') + '</p><p><span class="green">' + (lang === 'es' ? '✨ Accesorio equipado: ' : '✨ Accessory equipped: ') + '<strong>' + accName.toUpperCase() + '</strong></span></p>');
    } else {
      addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'ACCESORIOS 3D' : '3D ACCESSORIES') + '</p><p>' + (lang === 'es' ? 'Uso:' : 'Usage:') + ' <code>cat acc &lt;none|visor|crown|wizard|glasses|bowtie|halo&gt;</code></p><p style="margin-top:6px;">' +
        '<button class="quick-run" type="button" data-run="cat acc visor">visor</button> · ' +
        '<button class="quick-run" type="button" data-run="cat acc crown">crown</button> · ' +
        '<button class="quick-run" type="button" data-run="cat acc wizard">wizard</button> · ' +
        '<button class="quick-run" type="button" data-run="cat acc glasses">glasses</button> · ' +
        '<button class="quick-run" type="button" data-run="cat acc bowtie">bowtie</button> · ' +
        '<button class="quick-run" type="button" data-run="cat acc halo">halo</button> · ' +
        '<button class="quick-run" type="button" data-run="cat acc none">none</button>' +
      '</p>');
    }
    return;
  }

  if (cmd === 'cat custom' || cmd === 'cat customize' || cmd === 'gato personalizar' || cmd === 'gato custom') {
    if (typeof window.__openCatCustomizer === 'function') window.__openCatCustomizer();
    addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'PERSONALIZADOR 3D' : '3D CUSTOMIZER') + '</p><p><span class="green">' + (lang === 'es' ? '⚙ Panel de personalización del gatito 3D abierto en tiempo real.' : '⚙ Live 3D cat customization panel opened.') + '</span></p>');
    return;
  }

  if (cmd.startsWith('cat follow') || cmd.startsWith('gato seguir')) {
    const parts = cmd.split(/\s+/);
    const val = (parts[2] || '').toLowerCase();
    const enable = val === 'off' || val === 'false' || val === '0' ? false : true;
    if (typeof window.__setCatFollowMouse === 'function') window.__setCatFollowMouse(enable);
    addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'SEGUIMIENTO DE CURSOR' : 'MOUSE FOLLOW') + '</p><p><span class="green">' + (enable ? (lang === 'es' ? '🖱 El gatito perseguirá tu cursor.' : '🖱 Cat will chase your cursor.') : (lang === 'es' ? '🐾 Seguimiento al cursor desactivado.' : '🐾 Mouse chasing disabled.')) + '</span></p>');
    return;
  }

  if (cmd.startsWith('cat style') || cmd.startsWith('gato estilo') || cmd.startsWith('cat mode') || cmd.startsWith('gato modo')) {
    const parts = cmd.split(/\s+/);
    const styleName = (parts[2] || '').toLowerCase();
    const validStyles = ['3d', 'ascii', 'hybrid'];
    if (validStyles.includes(styleName)) {
      if (typeof window.__summonCat === 'function') window.__summonCat();
      if (typeof window.__setCatMode === 'function') window.__setCatMode(styleName);
      addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'MODO RENDER' : 'RENDER STYLE') + '</p><p><span class="green">' + (lang === 'es' ? '✓ Renderizado cambiado a: ' : '✓ Render style changed to: ') + '<strong>' + styleName.toUpperCase() + '</strong></span></p>');
    } else {
      addOutput(cmd, '<p class="output-title">// ROBCO FELINE · ' + (lang === 'es' ? 'ESTILOS DE RENDER' : 'RENDER STYLES') + '</p><p>' + (lang === 'es' ? 'Uso:' : 'Usage:') + ' <code>cat style &lt;3d|ascii|hybrid&gt;</code></p><p style="margin-top:6px;">' +
        '<button class="quick-run" type="button" data-run="cat style 3d">3d</button> · ' +
        '<button class="quick-run" type="button" data-run="cat style ascii">ascii</button> · ' +
        '<button class="quick-run" type="button" data-run="cat style hybrid">hybrid</button>' +
      '</p>');
    }
    return;
  }

  if (cmd === 'cat lab' || cmd === 'gato lab' || cmd === 'cat proto' || cmd === 'gato proto' || cmd === 'cat 3d' || cmd === 'gato 3d') {
    openCatModal();
    addOutput(cmd, '<p><span class="green">' + (lang === 'es' ? '🚀 Abriendo Laboratorio 3D del Gato (modelo Toon GLB animado / shaders)...' : '🚀 Opening 3D Cat Lab (animated Toon GLB model / shaders)...') + '</span></p>');
    return;
  }

  if (cmd === 'gato' || cmd === 'cat' || cmd === 'gatito' || cmd === 'kitty' || cmd === 'cat3d' || cmd === 'cat status' || cmd === 'gato status') {
    if (typeof window.__summonCat === 'function') window.__summonCat();
    const curFur = (window.__catMini && window.__catMini.getFur) ? window.__catMini.getFur() : 'tuxedo';
    const curMode = (window.__catMini && window.__catMini.state) ? window.__catMini.state().mode : '3d';
    const curPose = (window.__catMini && window.__catMini.getPose) ? window.__catMini.getPose() : 'play';
    const isRoam = typeof window.__isCatRoaming === 'function' && window.__isCatRoaming();

    const furLabel = {
      tuxedo: 'Tuxedo [Esmoquin]',
      orange: 'Orange Tabby [Naranja Atigrado]',
      calico: 'Calicó [Tricolor]',
      siamese: 'Siamés [Crema & Café]',
      black: 'Black Void [Negro]',
      neon: 'Fósforo Neón CRT [Holográfico]'
    }[curFur] || curFur;

    const html = '<div class="cat-cli-status">' +
      '<p class="output-title">// ROBCO FELINE COMPANION · OS/v2.6</p>' +
      '<p><span class="green">' + (lang === 'es' ? '✓ Mascota virtual activa en el monitor CRT.' : '✓ Virtual pet active in CRT monitor screen.') + '</span></p>' +
      '<table style="font-family:monospace; font-size:12px; margin:6px 0; border-collapse:collapse;">' +
        '<tr><td style="padding:2px 10px 2px 0; color:var(--text-muted);">' + (lang === 'es' ? 'Pelaje:' : 'Fur:') + '</td><td><strong class="green">' + furLabel + '</strong></td></tr>' +
        '<tr><td style="padding:2px 10px 2px 0; color:var(--text-muted);">' + (lang === 'es' ? 'Render:' : 'Style:') + '</td><td><strong>' + curMode.toUpperCase() + '</strong></td></tr>' +
        '<tr><td style="padding:2px 10px 2px 0; color:var(--text-muted);">' + (lang === 'es' ? 'Estado / Pose:' : 'Pose / State:') + '</td><td><strong>' + curPose.toUpperCase() + (isRoam ? (lang === 'es' ? ' (Paseando)' : ' (Roaming)') : (lang === 'es' ? ' (Base)' : ' (Dais)')) + '</strong></td></tr>' +
      '</table>' +
      '<p style="margin-top:6px; font-size:12px;">' + (lang === 'es' ? 'Acciones:' : 'Actions:') + ' ' +
        '<button class="quick-run" type="button" data-run="cat custom">' + (lang === 'es' ? 'personalizar ⚙' : 'customize ⚙') + '</button> · ' +
        '<button class="quick-run" type="button" data-run="cat pet">cat pet</button> · ' +
        '<button class="quick-run" type="button" data-run="cat play">cat play</button> · ' +
        '<button class="quick-run" type="button" data-run="cat roam">cat roam</button> · ' +
        '<button class="quick-run" type="button" data-run="cat sleep">cat sleep</button> · ' +
        '<button class="quick-run" type="button" data-run="cat lab">cat lab [3D]</button>' +
      '</p>' +
      '<p style="font-size:11px; color:var(--text-muted); margin-top:4px;">' + (lang === 'es' ? 'Escribe <code>cat help</code> para ver todos los subcomandos o <code>cat lab</code> para el laboratorio 3D.' : 'Type <code>cat help</code> for all subcommands or <code>cat lab</code> for 3D lab.') + '</p>' +
    '</div>';
    addOutput(cmd, html);
    return;
  }
  if (cmd === 'cat stats' || cmd === 'gato stats') {
    const isGlb = window.__catMini && typeof window.__catMini.isGlb === 'function' && window.__catMini.isGlb();
    const statsHtml = '<div class="cat-cli-status">' +
      '<p class="output-title">// 3D FELINE ENGINE SPECIFICATIONS</p>' +
      '<p>' + (isGlb ? '<span class="green">✓ Modo: Modelo 3D GLB Animado (Toon Cat FREE / Omabuarts Studio)</span>' : '<span class="green">✓ Modo: Malla Procedural Low-Poly Three.js r128</span>') + '</p>' +
      '<p style="font-size:12px; color:var(--text-muted); margin:4px 0;">' +
      (isGlb ? '• Geometría: 1 SkinnedMesh · 45 Huesos esqueléticos · Animación: Idle respiración/cola<br>• Peso: 205 KB binario · Shading: Cel-shading / Toon + ASCII Post-Processing' : '• Geometría: 18 Primitivas paramétricas · Shading: Cel-shading / Toon + ASCII Post-Processing') +
      '</p>' +
      '</div>';
    addOutput(cmd, statsHtml);
    return;
  }
  if (cmd === 'htop' || cmd === 'top') {
    addOutput(cmd, getHtopOutput());
    return;
  }
  if (cmd.startsWith('case ') || cmd === 'star' || cmd === 'case') {
    const parts = cmd.split(/\s+/);
    const rawCaseId = parts[1] || 'primax';
    const validCase = normalizeStarCaseId(rawCaseId);
    openCaseModal(validCase, 'context');
    const resolvedNames = {
      primax: 'PRIMAX Ecuador',
      etl: lang === 'es' ? 'Automatización ETL Python' : 'Python ETL Automation',
      ml: 'Machine Learning',
      vasmad: lang === 'es' ? 'Logística VASMAD' : 'VASMAD Logistics',
      cosmos: 'Cosmic Atlas 3D'
    };
    const resolvedName = resolvedNames[validCase] || 'PRIMAX Ecuador';
    addOutput(cmd, '<p><span class="green">' + (lang === 'es' ? '✓ Abriendo visor de entregables y STAR para: ' : '✓ Opening deliverables & STAR breakdown for: ') + '<strong>' + resolvedName + '</strong></span></p>');
    return;
  }
  if (cmd.startsWith('cat ') || cmd.startsWith('log ') || cmd.startsWith('notes ')) {
    const query = trimmed.replace(/^(cat|log|notes)\s+/i, '');
    addOutput(trimmed, queryAiAssistant(query, lang));
    return;
  }
  if (cmd === 'recruiter') {
    setView('recruiter', true);
    return;
  }
  if (cmd === 'terminal') {
    setView('terminal', true);
    return;
  }
  if (cmd === 'github') {
    addOutput(cmd, '<p><a class="out-link" target="_blank" rel="noreferrer" href="https://github.com/legacyum/analisis-fallas-maquinas">analisis-fallas-maquinas ↗</a></p>');
    return;
  }
  if (cmd === 'linkedin') {
    addOutput(cmd, '<p><a class="out-link" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/alessandroaltamirano">linkedin.com/in/alessandroaltamirano ↗</a></p><p style="margin-top:6px;font-size:11px;color:var(--text-muted);">' + (lang === 'es' ? 'Post técnico de Automatización ETL: ' : 'Technical ETL Automation post: ') + '<a class="out-link" target="_blank" rel="noreferrer" href="https://www.linkedin.com/feed/update/urn:li:activity:7458064691492249600/">' + (lang === 'es' ? 'ver publicación en LinkedIn ↗' : 'view LinkedIn post ↗') + '</a></p>');
    return;
  }
  if (cmd === 'excel') {
    addOutput(cmd, '<p class="output-title">// ' + (lang === 'es' ? 'EXCEL AVANZADO & AUTOMATIZACIÓN' : 'ADVANCED EXCEL & AUTOMATION') + '</p><p>' + (lang === 'es' ? 'Modelado financiero, macros/VBA, Power Query, tablas dinámicas avanzadas y automatización de reportes ejecutivos con 0% margen de error.' : 'Financial modeling, VBA/Macros, Power Query, advanced pivot tables, and automated executive reporting with zero error margin.') + '</p>');
    return;
  }
  if (cmd === 'bizagi' || cmd === 'bpmn') {
    addOutput(cmd, '<p class="output-title">// ' + (lang === 'es' ? 'BIZAGI & MODELADO DE PROCESOS (BPMN)' : 'BIZAGI & BPMN PROCESS MODELING') + '</p><p>' + (lang === 'es' ? 'Diagramación y reingeniería de procesos AS-IS / TO-BE en Bizagi Modeler, eliminación sistemática de cuellos de botella y estandarización de flujos operativos.' : 'AS-IS / TO-BE process mapping and reengineering in Bizagi Modeler, bottleneck elimination, and operational flow standardization.') + '</p>');
    return;
  }
  if (cmd.startsWith('ai ') || cmd.startsWith('ask ') || cmd.startsWith('ia ') || cmd.startsWith('prompt ')) {
    const questionText = trimmed.replace(/^(ai|ask|ia|prompt)\s+/i, '');
    if (questionText.trim()) {
      addOutput(trimmed, queryAiAssistant(questionText, lang));
    } else {
      addOutput(cmd, '<p class="output-title">// ' + (lang === 'es' ? 'BITÁCORA TÉCNICA & CONSULTAS' : 'TECHNICAL LOG & QUERIES') + '</p><p>' + (lang === 'es' ? 'Escribe <code>cat [archivo.md]</code> o activa el botón [ BITÁCORA ] en la barra superior.' : 'Type <code>cat [file.md]</code> or toggle [ DEV LOGS ] in the top bar.') + '</p>');
    }
    return;
  }
  if (cmd.startsWith('¿') || cmd.includes('?') || cmd.startsWith('why') || cmd.startsWith('what') || cmd.startsWith('how')) {
    addOutput(trimmed, queryAiAssistant(trimmed, lang));
    return;
  }
  if (cmd === 'ia' || cmd === 'ai' || cmd === 'genai') {
    addOutput(cmd, '<p class="output-title">// ' + (lang === 'es' ? 'INTELIGENCIA ARTIFICIAL & MACHINE LEARNING' : 'ARTIFICIAL INTELLIGENCE & MACHINE LEARNING') + '</p><p>' + (lang === 'es' ? 'Modelos predictivos en Python (scikit-learn), ingeniería de contexto y prompt engineering avanzado (Anthropic / Claude Code certified), e integración de automatización en flujos operativos. Escribe <code>cat ml_telemetry.py</code> para ver notas técnicas.' : 'Predictive models in Python (scikit-learn), context engineering & advanced prompt design (Anthropic / Claude Code certified), and operational automation. Type <code>cat ml_telemetry.py</code> for technical notes.') + '</p>');
    return;
  }

  const data = C[lang][cmd];
  if (!data) {
    addOutput(cmd, '<p class="error">' + (lang === 'es' ? 'comando no encontrado' : 'command not found') + ': ' + escapeHtml(cmd) + '. ' + (lang === 'es' ? 'Prueba con' : 'Try') + ' <button class="quick-run" type="button" data-run="help">help</button> ' + (lang === 'es' ? 'o consulta una bitácora con' : 'or view logs with') + ' <code>cat primax_log.md</code>.</p>');
    return;
  }
  addOutput(cmd, '<p class="output-title">// ' + data[0] + '</p>' + data[1]);
}

function setView(mode, shouldScroll = true) {
  const on = mode === 'recruiter';
  if (recruiter) recruiter.classList.toggle('show', on);
  if (view) {
    view.setAttribute('aria-pressed', on);
    view.textContent = on ? (lang === 'es' ? 'volver a terminal' : 'back to terminal') : T[lang].recruiterMode;
  }
  
  if (shouldScroll) {
    if (on) {
      recruiter?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      document.querySelector('#terminal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => input?.focus({ preventScroll: true }), 400);
    }
  }
}

function updateTerminalAiState() {
  const aiToggleBtn = document.querySelector('#terminalAiToggle, #terminalLogToggle');
  const promptUser = document.querySelector('#terminalPromptUser');
  const barTitle = document.querySelector('#terminalBarTitle');
  
  if (aiToggleBtn) {
    aiToggleBtn.classList.toggle('active', isAiMode);
    aiToggleBtn.setAttribute('aria-pressed', isAiMode ? 'true' : 'false');
  }
  if (promptUser) {
    promptUser.textContent = isAiMode ? 'alessandro@bitacora' : 'alessandro@portfolio';
  }
  if (barTitle) {
    barTitle.textContent = isAiMode 
      ? (lang === 'es' ? 'alessandro@portfolio [BITÁCORA TÉCNICA ACTIVA]' : 'alessandro@portfolio [DEV LOGS ACTIVE]')
      : 'alessandro@portfolio:~';
  }
  if (input) {
    if (isAiMode) {
      input.placeholder = lang === 'es' ? 'cat [archivo.md] o consulta notas técnicas...' : 'cat [file.md] or query dev notes...';
    } else {
      input.placeholder = lang === 'es' ? 'escribe un comando...' : 'type a command...';
    }
    input.setAttribute('aria-label', input.placeholder);
  }
}

function translate() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => {
    if (T[lang][e.dataset.t] !== undefined) {
      e.textContent = T[lang][e.dataset.t];
    }
  });
  document.querySelectorAll('[data-t-html]').forEach(e => {
    if (T[lang][e.dataset.tHtml] !== undefined) {
      e.innerHTML = T[lang][e.dataset.tHtml];
    }
  });
  
  const langBtn = document.querySelector('#language');
  if (langBtn) langBtn.textContent = lang === 'es' ? 'EN' : 'ES';

  const L = T[lang];
  const stage = document.querySelector('#lanyardStage');
  if (stage && L.lanyardStageAria) stage.setAttribute('aria-label', L.lanyardStageAria);
  const card = document.querySelector('#lanyardCard');
  if (card && L.lanyardCardAria) card.setAttribute('aria-label', L.lanyardCardAria);
  const flip = document.querySelector('#lanyardFlipTrigger');
  if (flip && L.lanyardFlipAria) flip.setAttribute('aria-label', L.lanyardFlipAria);
  const backFlip = document.querySelector('.back-flip-btn');
  if (backFlip && L.lanyardBackAria) backFlip.setAttribute('aria-label', L.lanyardBackAria);
  const aiToggle = document.querySelector('#terminalAiToggle');
  if (aiToggle && L.terminalAiTitle) {
    aiToggle.setAttribute('title', L.terminalAiTitle);
    aiToggle.setAttribute('aria-label', L.terminalAiTitle);
  }
  const input = document.querySelector('#input');
  if (input && L.terminalInputPh) input.setAttribute('placeholder', L.terminalInputPh);
  const badge = document.querySelector('.badge-status');
  if (badge && L.inProgressBadge) badge.textContent = L.inProgressBadge;
  
  updateTerminalAiState();
  setView(recruiter?.classList.contains('show') ? 'recruiter' : 'terminal', false);
  updateThemeButtonLabel();
  syncCvFrameState();
  const fsLabel = document.querySelector('#crtFullscreenLabel');
  const casing = document.querySelector('#crtMonitorCasing');
  if (fsLabel) {
    const isFs = casing && casing.classList.contains('crt-fullscreen-mode');
    fsLabel.textContent = isFs
      ? (lang === 'es' ? 'MODO MONITOR' : 'MONITOR MODE')
      : (lang === 'es' ? 'PANTALLA COMPLETA' : 'FULLSCREEN');
  }
  const orbitsText = document.querySelector('#cosmosOrbitsText');
  const orbitsBtn = document.querySelector('#cosmosOrbitsBtn');
  if (orbitsText && orbitsBtn) {
    const isOff = orbitsBtn.classList.contains('active');
    orbitsText.textContent = lang === 'en'
      ? (isOff ? 'ORBITS: OFF' : 'ORBITS: ON')
      : (isOff ? 'ÓRBITAS: OFF' : 'ÓRBITAS: ON');
  }
  const caseCloseBtn = document.querySelector('#closeCaseBtn');
  if (caseCloseBtn) caseCloseBtn.setAttribute('aria-label', T[lang].starLabels.close);
  const caseModalBody = document.querySelector('#caseModalBody');
  const caseContent = caseModalBody ? caseModalBody.querySelector('.star-modal-content') : null;
  if (caseContent) {
    const active = Array.from(caseContent.querySelectorAll('.case-tab-btn')).find(b => b.classList.contains('active'));
    const activeCaseId = normalizeStarCaseId(caseContent.getAttribute('data-active-case'));
    const activeTabId = active?.getAttribute('data-tab-target') || 'context';
    const caseTitleEl = document.querySelector('#caseModalTitle');
    if (caseTitleEl) {
      caseTitleEl.textContent = `alessandro@portfolio:~/cases/${activeCaseId}_star.md`;
    }
    caseModalBody.innerHTML = renderStarCaseContent(activeCaseId, activeTabId);
  }
  syncCredentialModalLanguage();
  if (typeof syncTurnstileLanguage === 'function') syncTurnstileLanguage();
  if (typeof window.__syncCatCustomizerLang === 'function') window.__syncCatCustomizerLang();
}

// --- CV Modal Control & ThreeDPaper Integration ---
let cvBlobUrl = null;

function syncCvFrameState() {
  const paperFrame = document.querySelector('#threeDPaperFrame');
  if (!paperFrame || !paperFrame.contentWindow) return;
  const currentLang = document.documentElement.lang || 'es';
  const rawTheme = (document.body && document.body.dataset.theme) || '';
  const currentTheme = rawTheme === 'amber' ? 'amber' : (rawTheme === 'cyan' ? 'cyan' : 'green');
  try {
    paperFrame.contentWindow.postMessage({
      type: 'portfolio-state',
      lang: currentLang,
      theme: currentTheme
    }, '*');
  } catch (e) {}
}

function openCvModal() {
  const modal = document.querySelector('#cvModal');
  if (!modal) return;

  const currentLang = document.documentElement.lang || 'es';
  const rawTheme = (document.body && document.body.dataset.theme) || '';
  const currentTheme = rawTheme === 'amber' ? 'amber' : (rawTheme === 'cyan' ? 'cyan' : 'green');

  const paperFrame = modal.querySelector('#threeDPaperFrame');
  if (paperFrame) {
    const desiredSrc = 'shaders/3d-paper/sources/3d-paper.html?lang=' + encodeURIComponent(currentLang) + '&theme=' + encodeURIComponent(currentTheme);
    if (!paperFrame.getAttribute('src')) {
      paperFrame.setAttribute('src', desiredSrc);
    } else {
      syncCvFrameState();
    }
  }

  const iframe = modal.querySelector('#cvPdfIframe') || modal.querySelector('iframe');
  if (iframe && !cvBlobUrl && typeof fetch === 'function') {
    fetch('CV_Alessandro_Altamirano_Salazar_2026.pdf')
      .then(res => {
        if (!res.ok) throw new Error('Network response: ' + res.status);
        return res.blob();
      })
      .then(blob => {
        const pdfBlob = new Blob([blob], { type: 'application/pdf' });
        cvBlobUrl = URL.createObjectURL(pdfBlob);
        if (iframe) iframe.src = cvBlobUrl;
      })
      .catch(err => {
        // En caso de entorno sin fetch o error de red, conserva el src estático
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('PDF blob fallback:', err.message);
        }
      });
  }

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
}

function closeCvModal() {
  const modal = document.querySelector('#cvModal');
  if (!modal) return;
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
}

function initCvModal() {
  const openBtn = document.querySelector('#openCvBtn');
  const heroBtn = document.querySelector('#heroCvBtn');
  const recruiterBtn = document.querySelector('#recruiterCvBtn');
  const closeBtn = document.querySelector('#closeCvBtn');
  const modal = document.querySelector('#cvModal');
  if (!modal) return;

  const tabPaper = modal.querySelector('#cvTabPaper');
  const tabPdf = modal.querySelector('#cvTabPdf');
  const paperView = modal.querySelector('#cvPaperView');
  const pdfView = modal.querySelector('#cvPdfView');
  const modalTitle = modal.querySelector('#cvModalTitle');
  const paperFrame = modal.querySelector('#threeDPaperFrame');

  function switchCvTab(target) {
    if (target === 'paper') {
      tabPaper?.classList.add('active');
      tabPaper?.setAttribute('aria-selected', 'true');
      tabPdf?.classList.remove('active');
      tabPdf?.setAttribute('aria-selected', 'false');
      if (paperView) paperView.style.display = 'block';
      if (pdfView) pdfView.style.display = 'none';
      if (modalTitle) modalTitle.textContent = 'alessandro@portfolio:~/curriculum_3d.glsl';
      if (paperFrame) {
        if (!paperFrame.getAttribute('src')) {
          const currentLang = document.documentElement.lang || 'es';
          const rawTheme = (document.body && document.body.dataset.theme) || '';
          const currentTheme = rawTheme === 'amber' ? 'amber' : (rawTheme === 'cyan' ? 'cyan' : 'green');
          paperFrame.setAttribute('src', 'shaders/3d-paper/sources/3d-paper.html?lang=' + encodeURIComponent(currentLang) + '&theme=' + encodeURIComponent(currentTheme));
        } else {
          syncCvFrameState();
        }
      }
    } else if (target === 'pdf') {
      tabPdf?.classList.add('active');
      tabPdf?.setAttribute('aria-selected', 'true');
      tabPaper?.classList.remove('active');
      tabPaper?.setAttribute('aria-selected', 'false');
      if (pdfView) pdfView.style.display = 'block';
      if (paperView) paperView.style.display = 'none';
      if (modalTitle) modalTitle.textContent = 'alessandro@portfolio:~/CV_Alessandro_Altamirano_2026.pdf';
    }
  }

  tabPaper?.addEventListener('click', () => switchCvTab('paper'));
  tabPdf?.addEventListener('click', () => switchCvTab('pdf'));
  paperFrame?.addEventListener('load', syncCvFrameState);

  [openBtn, heroBtn, recruiterBtn].forEach(b => {
    b?.addEventListener('click', e => {
      e.preventDefault();
      openCvModal();
    });
  });
  closeBtn?.addEventListener('click', closeCvModal);
  modal?.addEventListener('click', e => {
    if (e.target === modal) closeCvModal();
  });
}

// --- 5-Tabs Deliverables & Engineering Case Deep Dive Modal Control ---
function getBpmnPhases(caseId, isEs) {
  if (caseId === 'primax') {
    return [
      {
        lane: isEs ? '// FRENTE COMERCIAL' : '// COMMERCIAL FRONT',
        title: isEs ? 'Cartera en Primax Solutions' : 'Primax Solutions Portfolios',
        desc: isEs ? 'Verificación de asesores comerciales y carteras activas directamente en Primax Solutions (sistema comercial distinto a SAP).' : 'Verifying active sales advisors and portfolio ownership directly inside Primax Solutions (separate from SAP).',
        chips: isEs ? ['Primax Solutions', 'No es SAP', 'Asesores'] : ['Primax Solutions', 'Not SAP', 'Sales Advisors']
      },
      {
        lane: isEs ? '// MODELADO POWER BI' : '// POWER BI MODELING',
        title: isEs ? 'Power Query & Mapa Regional' : 'Power Query & Regional Map',
        desc: isEs ? 'Normalización de cantones/provincias, medidas DAX (USERELATIONSHIP) y mapa interactivo en Power BI para ubicar clientes por zona.' : 'Canton/province normalization, DAX USERELATIONSHIP measures, and an interactive Power BI map for regional client lookup.',
        chips: isEs ? ['Power Query', 'DAX', 'Mapa Power BI'] : ['Power Query', 'DAX', 'Power BI Map']
      },
      {
        lane: isEs ? '// FRENTE PARALELO SAP ERP' : '// PARALLEL SAP ERP FRONT',
        title: isEs ? 'Auditoría Documental (100% SLA)' : 'Document Audit (100% SLA)',
        desc: isEs ? 'Flujo paralelo de registro, validación y conciliación semanal de 100–200 facturas B2B en SAP ERP con 100% de cumplimiento SLA.' : 'Parallel weekly registration, validation, and reconciliation of 100–200 B2B invoices in SAP ERP at 100% SLA compliance.',
        chips: isEs ? ['100–200 Facturas/Sem', 'SAP ERP', '100% SLA'] : ['100–200 Invoices/Wk', 'SAP ERP', '100% SLA']
      }
    ];
  }

  if (caseId === 'etl') {
    return [
      {
        lane: isEs ? '// FUENTES CRUDAS' : '// RAW DATA SOURCES',
        title: isEs ? 'Extracción de 48,833 registros' : 'Ingestion of 48,833 records',
        desc: isEs ? 'Consolidación desde archivos operativos heterogéneos con $323M+ en balances acumulados y ~3% de fechas en formatos mixtos.' : 'Ingestion from unstructured operational files covering $323M+ in balance volume and ~3% mixed date formats.',
        chips: isEs ? ['48,833 Documentos', '$323M+ Volumen', '~3% Fechas Mixtas'] : ['48,833 Records', '$323M+ Volume', '~3% Mixed Dates']
      },
      {
        lane: isEs ? '// MOTOR PANDAS' : '// PANDAS ENGINE',
        title: isEs ? 'Lotes chunksize=10000 & Reglas' : 'chunksize=10000 & Business Rules',
        desc: isEs ? 'Lectura por bloques (−65% RAM local), validación regex de fechas y clasificación exacta: 39,152 cerrados + 9,681 pendientes.' : 'Batch processing (−65% local RAM), regex date sanitization, and exact split: 39,152 closed + 9,681 pending.',
        chips: isEs ? ['chunksize=10000', '−65% RAM Local', '39,152 / 9,681'] : ['chunksize=10000', '−65% Local RAM', '39,152 / 9,681']
      },
      {
        lane: isEs ? '// SALIDA & DESPACHO' : '// OUTPUT & DISPATCH',
        title: isEs ? 'OpenPyXL & Envío SMTP (~18 s)' : 'OpenPyXL & SMTP Dispatch (~18 s)',
        desc: isEs ? 'Generación de reporte ejecutivo en Excel con formato corporativo y despacho automático vía smtplib en ~18 segundos.' : 'Executive Excel workbook formatting via OpenPyXL and unattended email delivery via smtplib in ~18 seconds.',
        chips: isEs ? ['~18 s Runtime', 'OpenPyXL', 'SMTP Autónomo'] : ['~18 s Runtime', 'OpenPyXL', 'Automated SMTP']
      }
    ];
  }

  if (caseId === 'ml') {
    return [
      {
        lane: isEs ? '// DATASET ANALÍTICO' : '// ANALYTICAL DATASET',
        title: isEs ? 'Dataset Público en GitHub' : 'Public GitHub Dataset',
        desc: isEs ? 'Variables históricas de temperatura, torque, RPM y vibración con ~2% de fallas; experimento offline (sin IoT en vivo).' : 'Historical temperature, torque, RPM, and vibration variables with ~2% failure rate; offline baseline (no live IoT).',
        chips: isEs ? ['Dataset GitHub', '~2% Fallas', 'Sin IoT en Planta'] : ['GitHub Dataset', '~2% Failures', 'Offline Experiment']
      },
      {
        lane: isEs ? '// PIPELINE SCIKIT-LEARN' : '// SCIKIT-LEARN PIPELINE',
        title: isEs ? 'Split, Scaler & Regresión Balanceada' : 'Split, Scaler & Balanced LogReg',
        desc: isEs ? 'Split estratificado, StandardScaler ajustado solo en train y LogisticRegression con class_weight="balanced".' : 'Stratified split, train-only StandardScaler fitting, and LogisticRegression with class_weight="balanced".',
        chips: isEs ? ['Sin Leakage', 'class_weight=balanced', 'scikit-learn'] : ['Leakage-Free', 'class_weight=balanced', 'scikit-learn']
      },
      {
        lane: isEs ? '// EVALUACIÓN & V2' : '// EVALUATION & V2',
        title: isEs ? 'Métricas Test & Estimación V2' : 'Test Metrics & V2 Estimate',
        desc: isEs ? '91.4% Accuracy, F1 0.88, ROC-AUC y <4.8% FPR en test. −22% paradas es estimación potencial a validar con IoT en V2.' : '91.4% Accuracy, 0.88 F1, ROC-AUC, and <4.8% FPR on test split. −22% downtime is a potential estimate for V2 IoT.',
        chips: isEs ? ['Acc 91.4% · F1 0.88', 'ROC-AUC', '−22% Est. (V2 IoT)'] : ['Acc 91.4% · F1 0.88', 'ROC-AUC', '−22% Est. (V2 IoT)']
      }
    ];
  }

  if (caseId === 'vasmad') {
    return [
      {
        lane: isEs ? '// PLANEAMIENTO' : '// PLANNING',
        title: isEs ? 'Demanda & Nivel de Servicio 95%' : 'Demand & 95% Service Level',
        desc: isEs ? 'Modelado histórico de consumo y desviación estándar con lead time de proveedor para dimensionar el abastecimiento.' : 'Historical consumption modeling and demand standard deviation with supplier lead times to size replenishment.',
        chips: isEs ? ['Servicio 95%', 'z = 1.645', 'Lead Time'] : ['95% Service', 'z = 1.645', 'Lead Time']
      },
      {
        lane: isEs ? '// COMPRAS & MRP' : '// PURCHASING & MRP',
        title: isEs ? 'Cálculo ROP & Power Automate' : 'ROP Model & Power Automate',
        desc: isEs ? 'Cálculo dinámico de Stock de Seguridad y ROP con flujo automatizado de órdenes de compra (−15% costos de quiebre).' : 'Dynamic Safety Stock and Reorder Point rules triggering Power Automate PO workflows (−15% stockout costs).',
        chips: isEs ? ['−15% Quiebre', 'Power Automate', 'Bizagi TO-BE'] : ['−15% Stockouts', 'Power Automate', 'Bizagi TO-BE']
      },
      {
        lane: isEs ? '// ALMACÉN & LEAN 5S' : '// WAREHOUSE & LEAN 5S',
        title: isEs ? 'Patio 5S & Flujo de Recepción' : '5S Receiving Bay & Slotting',
        desc: isEs ? 'Reorganización física, señalización visual y slotting ABC: −30% tiempo de descarga, +25% rotación y +18% espacio útil.' : 'Physical layout redesign, visual signage, and ABC slotting: −30% unloading time, +25% turnover, +18% space.',
        chips: isEs ? ['−30% Descarga', '+25% Rotación', '+18% Espacio Útil'] : ['−30% Unloading', '+25% Turnover', '+18% Floor Space']
      }
    ];
  }

  // COSMOS
  return [
    {
      lane: isEs ? '// SINGLETON WEBGL' : '// WEBGL SINGLETON',
      title: isEs ? 'Escena Persistente & Streaming lo→mid' : 'Persistent Scene & lo→mid Streaming',
      desc: isEs ? 'WebGLRenderer único (pixelRatio <= 1.75, ACESFilmicToneMapping) con color base inmediato y carga asíncrona de texturas .webp.' : 'Single WebGLRenderer (pixelRatio <= 1.75, ACESFilmicToneMapping) with instant base materials and async .webp streaming.',
      chips: isEs ? ['Singleton WebGL', 'DPR ≤ 1.75', 'Streaming lo→mid'] : ['WebGL Singleton', 'DPR ≤ 1.75', 'lo→mid Streaming']
    },
    {
      lane: isEs ? '// EFEMÉRIDES J2000' : '// J2000 EPHEMERIS',
      title: isEs ? '10 Cuerpos & Reloj Astronómico UTC' : '10 Bodies & Live UTC Clock',
      desc: isEs ? 'Cálculo continuo de ángulos orbitales desde época J2000 UTC para Sol, 8 planetas y Luna en 4 modos temporales.' : 'Continuous orbital angles from J2000 UTC across Sun, 8 planets, and Moon across 4 time-scale modes.',
      chips: isEs ? ['10 Cuerpos', 'J2000 UTC', '4 Modos Tiempo'] : ['10 Bodies', 'J2000 UTC', '4 Time Modes']
    },
    {
      lane: isEs ? '// INTERACCIÓN & CÁMARA' : '// INTERACTION & CAMERA',
      title: isEs ? 'Raycaster 3D, OrbitControls & HUD' : '3D Raycaster, OrbitControls & HUD',
      desc: isEs ? 'Selección directa sobre mallas con Raycaster, seguimiento de cámara con lerp 0.08 y eventos en vivo hacia el HUD.' : 'Direct 3D mesh picking via Raycaster, smooth 0.08 camera lerp tracking, and live CustomEvent HUD updates.',
      chips: isEs ? ['Raycaster', 'OrbitControls', '60 FPS Objetivo'] : ['Raycaster', 'OrbitControls', '60 FPS Target']
    }
  ];
}

function getBpmnMeta(caseId, isEs) {
  if (caseId === 'primax') {
    return {
      tag: isEs ? '// BIZAGI BPMN 2.0 // DOBLE FRENTE COMERCIAL & SAP ERP' : '// BIZAGI BPMN 2.0 // DUAL COMMERCIAL & SAP ERP FLOW',
      specPill: 'ISO/IEC 19510',
      badge: isEs ? '3 Carriles · Flujo Paralelo' : '3 Swimlanes · Parallel Flow',
      badgeSub: isEs ? 'Vector SVG Reactivo' : 'Theme-Aware Vector SVG',
      hasException: true
    };
  }
  if (caseId === 'etl') {
    return {
      tag: isEs ? '// ARQUITECTURA ETL // PIPELINE PANDAS & OPENPYXL' : '// ETL ARCHITECTURE // PANDAS & OPENPYXL PIPELINE',
      specPill: isEs ? 'PIPELINE END-TO-END' : 'END-TO-END PIPELINE',
      badge: isEs ? 'Lotes chunksize=10000' : '10k Chunking Stages',
      badgeSub: '48,833 Docs · ~18 s',
      hasException: false
    };
  }
  if (caseId === 'ml') {
    return {
      tag: isEs ? '// PIPELINE ML // DATASET ANALÍTICO & SCIKIT-LEARN' : '// ML PIPELINE // ANALYTICAL DATASET & SCIKIT-LEARN',
      specPill: isEs ? 'EXPERIMENTO GITHUB' : 'GITHUB EXPERIMENT',
      badge: isEs ? 'Split Estratificado' : 'Stratified Split',
      badgeSub: isEs ? 'Evaluación Offline · V2 IoT' : 'Offline Eval · V2 IoT',
      hasException: true
    };
  }
  if (caseId === 'vasmad') {
    return {
      tag: isEs ? '// BIZAGI BPMN 2.0 // REINGENIERÍA AS-IS → TO-BE' : '// BIZAGI BPMN 2.0 // AS-IS → TO-BE REENGINEERING',
      specPill: 'ISO/IEC 19510',
      badge: 'MRP + Power Automate + 5S',
      badgeSub: 'Supply Chain Ops',
      hasException: false
    };
  }
  // cosmos
  return {
    tag: isEs ? '// ARQUITECTURA 3D WEBGL // COSMIC ATLAS ENGINE' : '// 3D WEBGL ARCHITECTURE // COSMIC ATLAS ENGINE',
    specPill: isEs ? 'SINGLETON THREE.JS' : 'THREE.JS SINGLETON',
    badge: isEs ? '10 Cuerpos · J2000 UTC' : '10 Bodies · J2000 UTC',
    badgeSub: isEs ? '60 FPS · Streaming lo→mid' : '60 FPS · lo→mid Streaming',
    hasException: false
  };
}

function getBpmnSvg(caseId, isEs) {
  const safeId = STAR_CASE_ORDER.includes(caseId) ? caseId : 'primax';
  const defs = `
    <defs>
      <marker id="bpmn-${safeId}-arrow-muted" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--muted)"/>
      </marker>
      <marker id="bpmn-${safeId}-arrow-accent" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--accent)"/>
      </marker>
      <marker id="bpmn-${safeId}-arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--blue)"/>
      </marker>
      <marker id="bpmn-${safeId}-arrow-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--rose)"/>
      </marker>
      <linearGradient id="bpmn-${safeId}-lane-1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--panel)" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="var(--bg)" stop-opacity="0.96"/>
      </linearGradient>
      <linearGradient id="bpmn-${safeId}-lane-2" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--panel2)" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="var(--panel)" stop-opacity="0.9"/>
      </linearGradient>
      <linearGradient id="bpmn-${safeId}-lane-3" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--bg)" stop-opacity="0.96"/>
        <stop offset="100%" stop-color="var(--panel2)" stop-opacity="0.88"/>
      </linearGradient>
    </defs>
  `;

  if (safeId === 'primax') {
    const ariaLabel = isEs
      ? 'Diagrama BPMN 2.0 de doble frente en PRIMAX Ecuador: mapa Power BI y auditoría SAP ERP'
      : 'BPMN 2.0 dual-front diagram at PRIMAX Ecuador: Power BI map and SAP ERP audit';
    const vertTitle = isEs
      ? 'DOBLE FRENTE · PRIMAX ECUADOR'
      : 'DUAL FRONT · PRIMAX ECUADOR';
    const lane1Title = isEs ? '01 / BI COMERCIAL & ASESORES' : '01 / COMMERCIAL BI & ADVISORS';
    const lane2Title = isEs ? '02 / CONTROL & EXCEPCIÓN' : '02 / CONTROL & EXCEPTIONS';
    const lane3Title = isEs ? '03 / AUDITORÍA SAP ERP' : '03 / SAP ERP INVOICE AUDIT';

    return `
      <svg class="bpmn-svg" viewBox="0 0 940 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">
        ${defs}
        <rect x="8" y="8" width="924" height="264" rx="6" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
        <path d="M 14 8 H 42 V 272 H 14 A 6 6 0 0 1 8 266 V 14 A 6 6 0 0 1 14 8 Z" fill="rgba(var(--accent-rgb), 0.08)" stroke="var(--line)" stroke-width="1.5"/>
        <text x="-140" y="29" transform="rotate(-90)" fill="var(--accent)" font-size="8.5" font-family="Space Grotesk, sans-serif" font-weight="700" letter-spacing="0.14em" text-anchor="middle">${vertTitle}</text>

        <!-- Swimlanes -->
        <rect x="42" y="8" width="890" height="88" fill="url(#bpmn-primax-lane-1)"/>
        <line x1="42" y1="96" x2="932" y2="96" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="14" width="166" height="19" rx="3" fill="var(--panel2)" stroke="var(--line)"/>
        <text x="58" y="27" fill="var(--blue)" font-size="7.5" font-family="DM Mono, monospace" font-weight="600">${lane1Title}</text>

        <rect x="42" y="96" width="890" height="88" fill="url(#bpmn-primax-lane-2)"/>
        <line x1="42" y1="184" x2="932" y2="184" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="102" width="166" height="19" rx="3" fill="rgba(var(--accent-rgb), 0.1)" stroke="rgba(var(--accent-rgb), 0.35)"/>
        <text x="58" y="115" fill="var(--accent)" font-size="7.5" font-family="DM Mono, monospace" font-weight="700">${lane2Title}</text>

        <rect x="42" y="184" width="890" height="88" fill="url(#bpmn-primax-lane-3)"/>
        <rect x="50" y="190" width="166" height="19" rx="3" fill="var(--panel)" stroke="var(--line)"/>
        <text x="58" y="203" fill="var(--muted)" font-size="7.5" font-family="DM Mono, monospace" font-weight="600">${lane3Title}</text>

        <!-- Start Event in Lane 2 -->
        <circle cx="230" cy="139" r="13" fill="rgba(var(--accent-rgb), 0.15)" stroke="var(--accent)" stroke-width="2"/>
        <polygon points="226,133 237,139 226,145" fill="var(--accent)"/>
        <text x="230" y="165" text-anchor="middle" fill="var(--accent)" font-size="7.5" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Inicio' : 'Start'}</text>

        <!-- Start -> Parallel AND Gateway (+) -->
        <path d="M 243 139 L 260 139" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#bpmn-primax-arrow-muted)"/>
        <g class="bpmn-node">
          <polygon points="278,121 296,139 278,157 260,139" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8"/>
          <path d="M 278 131 L 278 147 M 270 139 L 286 139" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>
          <text x="278" y="169" text-anchor="middle" fill="var(--muted)" font-size="7" font-family="DM Mono, monospace">${isEs ? 'Paralelo' : 'Parallel'}</text>
        </g>

        <!-- TOP TRACK: Commercial BI (Primax Solutions -> Power Query -> Power BI Map) -->
        <path d="M 278 121 L 278 56 L 306 56" stroke="var(--blue)" stroke-width="1.5" marker-end="url(#bpmn-primax-arrow-blue)"/>
        <g class="bpmn-node">
          <rect x="308" y="34" width="144" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
          <text x="316" y="47" fill="var(--faint)" font-size="6.8" font-family="DM Mono, monospace">// PRIMAX SOLUTIONS</text>
          <text x="380" y="60" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Verificar Asesor' : 'Verify Advisor'}</text>
          <text x="380" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Cartera (No es SAP)' : 'Portfolio (Not SAP)'}</text>
        </g>

        <path d="M 452 56 L 478 56" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-primax-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="480" y="34" width="152" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="488" y="47" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// ETL &amp; DAX</text>
          <text x="556" y="60" text-anchor="middle" fill="var(--text-bright)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Power Query &amp; DAX' : 'Power Query &amp; DAX'}</text>
          <text x="556" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Normalizar Regiones' : 'Normalize Regions'}</text>
        </g>

        <path d="M 632 56 L 658 56" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-primax-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="660" y="34" width="166" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.7"/>
          <text x="668" y="47" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// POWER BI</text>
          <text x="743" y="60" text-anchor="middle" fill="var(--accent)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Mapa de Clientes' : 'Client Location Map'}</text>
          <text x="743" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Asesores Ubican Cuentas' : 'Advisors Locate Clients'}</text>
        </g>

        <path d="M 826 56 L 866 56" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-primax-arrow-accent)"/>
        <circle cx="884" cy="56" r="13" fill="rgba(var(--accent-rgb), 0.18)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="884" cy="56" r="9" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <path d="M 879 56 L 882.5 59.5 L 889.5 52.5" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="884" y="81" text-anchor="middle" fill="var(--accent)" font-size="7" font-family="DM Mono, monospace">${isEs ? 'Ruteo' : 'Mapped'}</text>

        <!-- BOTTOM TRACK: Parallel SAP ERP Invoice Audit -->
        <path d="M 278 157 L 278 232 L 306 232" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#bpmn-primax-arrow-muted)"/>
        <g class="bpmn-node">
          <rect x="308" y="210" width="158" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
          <text x="316" y="223" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// SAP ERP &amp; B2B</text>
          <text x="387" y="236" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Auditoría Facturas' : 'Invoice Auditing'}</text>
          <text x="387" y="247" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '100–200 Facturas/Sem' : '100–200 Invoices/Wk'}</text>
        </g>

        <path d="M 466 232 L 494 232" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#bpmn-primax-arrow-muted)"/>
        <g class="bpmn-node">
          <polygon points="514,213 533,232 514,251 495,232" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8"/>
          <path d="M 508 226 L 520 238 M 520 226 L 508 238" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
          <text x="514" y="264" text-anchor="middle" fill="var(--text)" font-size="7" font-family="DM Mono, monospace" font-weight="600">${isEs ? '¿SLA OK?' : 'SLA OK?'}</text>
        </g>

        <!-- Exception branch up to Lane 2 -->
        <path d="M 514 213 L 514 144 L 584 144" stroke="var(--rose)" stroke-width="1.5" marker-end="url(#bpmn-primax-arrow-rose)"/>
        <text x="520" y="176" fill="var(--rose)" font-size="7" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'No / Discrepancia' : 'No / Discrepancy'}</text>

        <g class="bpmn-node">
          <rect x="586" y="122" width="160" height="44" rx="5" fill="var(--rose)" fill-opacity="0.08" stroke="var(--rose)" stroke-width="1.4"/>
          <text x="594" y="135" fill="var(--rose)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'EXCEPCIÓN' : 'EXCEPTION'}</text>
          <text x="666" y="148" text-anchor="middle" fill="var(--rose)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Ticket Observación' : 'Discrepancy Ticket'}</text>
          <text x="666" y="159" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Ajuste &amp; Reenvío' : 'Adjust &amp; Resubmit'}</text>
        </g>

        <path d="M 746 144 L 784 144" stroke="var(--rose)" stroke-width="1.4" marker-end="url(#bpmn-primax-arrow-rose)"/>
        <circle cx="800" cy="144" r="13" fill="var(--rose)" fill-opacity="0.1" stroke="var(--rose)" stroke-width="1.8"/>
        <path d="M 795 144 A 5 5 0 1 1 800 149" stroke="var(--rose)" stroke-width="1.6" stroke-linecap="round"/>
        <polygon points="793,141 798,144 793,147" fill="var(--rose)"/>
        <text x="800" y="170" text-anchor="middle" fill="var(--rose)" font-size="7" font-family="DM Mono, monospace">${isEs ? 'Reenvío' : 'Rework'}</text>

        <!-- Compliant branch right in Lane 3 -->
        <path d="M 533 232 L 584 232" stroke="var(--accent)" stroke-width="1.7" marker-end="url(#bpmn-primax-arrow-accent)"/>
        <text x="558" y="224" text-anchor="middle" fill="var(--accent)" font-size="7" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Sí' : 'Yes'}</text>

        <g class="bpmn-node">
          <rect x="586" y="210" width="160" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="594" y="223" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'CONTROL SLA' : 'SLA CONTROL'}</text>
          <text x="666" y="236" text-anchor="middle" fill="var(--accent)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Cierre Conforme' : 'Compliant Booking'}</text>
          <text x="666" y="247" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '100% SLA Documental' : '100% Document SLA'}</text>
        </g>

        <path d="M 746 232 L 866 232" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-primax-arrow-accent)"/>
        <circle cx="884" cy="232" r="13" fill="rgba(var(--accent-rgb), 0.18)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="884" cy="232" r="9" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <path d="M 879 232 L 882.5 235.5 L 889.5 228.5" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="884" y="257" text-anchor="middle" fill="var(--accent)" font-size="7" font-family="DM Mono, monospace">100% SLA</text>
      </svg>
    `;
  }

  if (safeId === 'etl') {
    const ariaLabel = isEs
      ? 'Diagrama BPMN 2.0 Pipeline ETL en Python para 48,833 registros logísticos'
      : 'BPMN 2.0 Python ETL Pipeline Diagram for 48,833 logistics records';
    const vertTitle = isEs ? 'PIPELINE ETL · PYTHON PANDAS' : 'PYTHON ETL PIPELINE';
    const lane1Title = isEs ? '01 / FUENTES CRUDAS ($323M+)' : '01 / RAW DATA SOURCES ($323M+)';
    const lane2Title = isEs ? '02 / MOTOR PANDAS (CHUNKSIZE)' : '02 / PANDAS ENGINE (CHUNKS)';
    const lane3Title = isEs ? '03 / SALIDA OPENPYXL & SMTP' : '03 / OPENPYXL & SMTP OUTPUT';

    return `
      <svg class="bpmn-svg" viewBox="0 0 940 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">
        ${defs}
        <rect x="8" y="8" width="924" height="264" rx="6" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
        <path d="M 14 8 H 42 V 272 H 14 A 6 6 0 0 1 8 266 V 14 A 6 6 0 0 1 14 8 Z" fill="rgba(var(--accent-rgb), 0.08)" stroke="var(--line)" stroke-width="1.5"/>
        <text x="-140" y="29" transform="rotate(-90)" fill="var(--accent)" font-size="8.5" font-family="Space Grotesk, sans-serif" font-weight="700" letter-spacing="0.14em" text-anchor="middle">${vertTitle}</text>

        <rect x="42" y="8" width="890" height="88" fill="url(#bpmn-etl-lane-1)"/>
        <line x1="42" y1="96" x2="932" y2="96" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="14" width="166" height="19" rx="3" fill="var(--panel2)" stroke="var(--line)"/>
        <text x="58" y="27" fill="var(--muted)" font-size="7.5" font-family="DM Mono, monospace" font-weight="600">${lane1Title}</text>

        <rect x="42" y="96" width="890" height="88" fill="url(#bpmn-etl-lane-2)"/>
        <line x1="42" y1="184" x2="932" y2="184" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="102" width="166" height="19" rx="3" fill="rgba(var(--accent-rgb), 0.1)" stroke="rgba(var(--accent-rgb), 0.35)"/>
        <text x="58" y="115" fill="var(--accent)" font-size="7.5" font-family="DM Mono, monospace" font-weight="700">${lane2Title}</text>

        <rect x="42" y="184" width="890" height="88" fill="url(#bpmn-etl-lane-3)"/>
        <rect x="50" y="190" width="166" height="19" rx="3" fill="var(--panel)" stroke="var(--line)"/>
        <text x="58" y="203" fill="var(--blue)" font-size="7.5" font-family="DM Mono, monospace" font-weight="600">${lane3Title}</text>

        <!-- Start Event -->
        <circle cx="232" cy="56" r="13" fill="rgba(var(--accent-rgb), 0.15)" stroke="var(--accent)" stroke-width="2"/>
        <polygon points="228,50 239,56 228,62" fill="var(--accent)"/>
        <text x="232" y="81" text-anchor="middle" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace">${isEs ? 'Inicio CSV' : 'CSV Input'}</text>

        <path d="M 245 56 L 266 56" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#bpmn-etl-arrow-muted)"/>
        <g class="bpmn-node">
          <rect x="268" y="34" width="154" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
          <text x="276" y="47" fill="var(--faint)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'INGESTA CRUDA' : 'RAW INGESTION'}</text>
          <text x="345" y="60" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? '48,833 Registros' : '48,833 Records'}</text>
          <text x="345" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '$323M+ en Balances' : '$323M+ in Balances'}</text>
        </g>

        <!-- Drop to Lane 2 -->
        <path d="M 345 78 L 345 118" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-etl-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="268" y="120" width="154" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="276" y="133" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// PANDAS CHUNKS</text>
          <text x="345" y="146" text-anchor="middle" fill="var(--accent)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'chunksize=10000' : 'chunksize=10000'}</text>
          <text x="345" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '−65% Uso RAM Local' : '−65% Local RAM'}</text>
        </g>

        <path d="M 422 142 L 454 142" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-etl-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="456" y="120" width="158" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
          <text x="464" y="133" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'HIGIENE DATOS' : 'DATA HYGIENE'}</text>
          <text x="535" y="146" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Regex &amp; Nulos' : 'Regex &amp; Nulls'}</text>
          <text x="535" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '~3% Fechas Mixtas' : '~3% Mixed Dates'}</text>
        </g>

        <path d="M 614 142 L 646 142" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-etl-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="648" y="120" width="164" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="656" y="133" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'CONCILIACIÓN' : 'RECONCILIATION'}</text>
          <text x="730" y="146" text-anchor="middle" fill="var(--text-bright)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Clasificación Exacta' : 'Exact Split'}</text>
          <text x="730" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '39,152 Cerr. + 9,681 Pend.' : '39,152 Clos. + 9,681 Pend.'}</text>
        </g>

        <!-- Drop to Lane 3 -->
        <path d="M 730 164 L 730 208" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#bpmn-etl-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="648" y="210" width="164" height="44" rx="5" fill="var(--panel)" stroke="var(--blue)" stroke-width="1.4"/>
          <text x="656" y="223" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// OPENPYXL &amp; SMTP</text>
          <text x="730" y="236" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Excel &amp; Despacho' : 'Excel &amp; Dispatch'}</text>
          <text x="730" y="247" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Ciclo Total ~18 s' : 'Total Runtime ~18 s'}</text>
        </g>

        <path d="M 812 232 L 866 232" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-etl-arrow-accent)"/>
        <circle cx="884" cy="232" r="13" fill="rgba(var(--accent-rgb), 0.18)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="884" cy="232" r="9" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <path d="M 879 232 L 882.5 235.5 L 889.5 228.5" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="884" y="257" text-anchor="middle" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace">${isEs ? 'Enviado' : 'Delivered'}</text>
      </svg>
    `;
  }

  if (safeId === 'ml') {
    const ariaLabel = isEs
      ? 'Diagrama BPMN 2.0 Pipeline ML sobre dataset analítico en GitHub'
      : 'BPMN 2.0 ML Pipeline Diagram on offline GitHub analytical dataset';
    const vertTitle = isEs ? 'ML ANALÍTICO · GITHUB EXPERIMENT' : 'ANALYTICAL ML · GITHUB REPO';
    const lane1Title = isEs ? '01 / DATASET ANALÍTICO (GITHUB)' : '01 / ANALYTICAL DATASET (GITHUB)';
    const lane2Title = isEs ? '02 / PIPELINE SCIKIT-LEARN' : '02 / SCIKIT-LEARN PIPELINE';
    const lane3Title = isEs ? '03 / EVALUACIÓN & ESTIMACIÓN V2' : '03 / EVALUATION & V2 ESTIMATE';

    return `
      <svg class="bpmn-svg" viewBox="0 0 940 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">
        ${defs}
        <rect x="8" y="8" width="924" height="264" rx="6" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
        <path d="M 14 8 H 42 V 272 H 14 A 6 6 0 0 1 8 266 V 14 A 6 6 0 0 1 14 8 Z" fill="rgba(var(--accent-rgb), 0.08)" stroke="var(--line)" stroke-width="1.5"/>
        <text x="-140" y="29" transform="rotate(-90)" fill="var(--accent)" font-size="8.5" font-family="Space Grotesk, sans-serif" font-weight="700" letter-spacing="0.14em" text-anchor="middle">${vertTitle}</text>

        <rect x="42" y="8" width="890" height="88" fill="url(#bpmn-ml-lane-1)"/>
        <line x1="42" y1="96" x2="932" y2="96" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="14" width="170" height="19" rx="3" fill="var(--panel2)" stroke="var(--line)"/>
        <text x="58" y="27" fill="var(--muted)" font-size="7.3" font-family="DM Mono, monospace" font-weight="600">${lane1Title}</text>

        <rect x="42" y="96" width="890" height="88" fill="url(#bpmn-ml-lane-2)"/>
        <line x1="42" y1="184" x2="932" y2="184" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="102" width="170" height="19" rx="3" fill="rgba(var(--accent-rgb), 0.1)" stroke="rgba(var(--accent-rgb), 0.35)"/>
        <text x="58" y="115" fill="var(--accent)" font-size="7.3" font-family="DM Mono, monospace" font-weight="700">${lane2Title}</text>

        <rect x="42" y="184" width="890" height="88" fill="url(#bpmn-ml-lane-3)"/>
        <rect x="50" y="190" width="170" height="19" rx="3" fill="var(--panel)" stroke="var(--line)"/>
        <text x="58" y="203" fill="var(--blue)" font-size="7.3" font-family="DM Mono, monospace" font-weight="600">${lane3Title}</text>

        <!-- Start Event -->
        <circle cx="236" cy="56" r="13" fill="rgba(var(--accent-rgb), 0.15)" stroke="var(--accent)" stroke-width="2"/>
        <polygon points="232,50 243,56 232,62" fill="var(--accent)"/>
        <text x="236" y="81" text-anchor="middle" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace">${isEs ? 'CSV Dataset' : 'CSV Dataset'}</text>

        <path d="M 249 56 L 268 56" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#bpmn-ml-arrow-muted)"/>
        <g class="bpmn-node">
          <rect x="270" y="34" width="156" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
          <text x="278" y="47" fill="var(--faint)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'VARIABLES EDA' : 'EDA FEATURES'}</text>
          <text x="348" y="60" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">Temp / RPM / Torque</text>
          <text x="348" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '~2% Fallas (Offline)' : '~2% Failures (Offline)'}</text>
        </g>

        <!-- Drop to Lane 2 -->
        <path d="M 348 78 L 348 118" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-ml-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="270" y="120" width="156" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="278" y="133" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'SIN LEAKAGE' : 'NO LEAKAGE'}</text>
          <text x="348" y="146" text-anchor="middle" fill="var(--text-bright)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Split + Scaler' : 'Split + Scaler'}</text>
          <text x="348" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Fit solo en X_train' : 'Fit on X_train only'}</text>
        </g>

        <path d="M 426 142 L 456 142" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-ml-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="458" y="120" width="160" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="466" y="133" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// SCIKIT-LEARN</text>
          <text x="538" y="146" text-anchor="middle" fill="var(--accent)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Regresión Logística' : 'Logistic Regression'}</text>
          <text x="538" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">class_weight='balanced'</text>
        </g>

        <path d="M 618 142 L 644 142" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#bpmn-ml-arrow-muted)"/>
        <g class="bpmn-node">
          <polygon points="664,123 683,142 664,161 645,142" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8"/>
          <path d="M 658 136 L 670 148 M 670 136 L 658 148" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
          <text x="664" y="114" text-anchor="middle" fill="var(--text)" font-size="7" font-family="DM Mono, monospace" font-weight="600">${isEs ? '¿Clase Falla?' : 'Failure Class?'}</text>
        </g>

        <!-- Branch 1: Test Evaluation (Right in Lane 2) -->
        <path d="M 683 142 L 714 142" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-ml-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="716" y="120" width="154" height="44" rx="5" fill="var(--panel)" stroke="var(--blue)" stroke-width="1.4"/>
          <text x="724" y="133" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'EVALUACIÓN TEST' : 'TEST EVALUATION'}</text>
          <text x="793" y="146" text-anchor="middle" fill="var(--text)" font-size="8" font-family="DM Mono, monospace" font-weight="600">Acc 91.4% | F1 0.88</text>
          <text x="793" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">ROC-AUC &amp; FPR &lt; 4.8%</text>
        </g>

        <!-- Branch 2: Potential Impact Simulation (Down to Lane 3) -->
        <path d="M 664 161 L 664 232 L 714 232" stroke="var(--rose)" stroke-width="1.6" marker-end="url(#bpmn-ml-arrow-rose)"/>
        <text x="670" y="199" fill="var(--rose)" font-size="6.8" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Simulación' : 'Simulation'}</text>

        <g class="bpmn-node">
          <rect x="716" y="210" width="154" height="44" rx="5" fill="var(--rose)" fill-opacity="0.08" stroke="var(--rose)" stroke-width="1.4"/>
          <text x="724" y="223" fill="var(--rose)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'ESTIMACIÓN V2' : 'V2 ESTIMATE'}</text>
          <text x="793" y="236" text-anchor="middle" fill="var(--rose)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? '−22% Paradas (Est.)' : '−22% Downtime (Est.)'}</text>
          <text x="793" y="247" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Validar IoT en V2' : 'Validate IoT in V2'}</text>
        </g>

        <!-- Converge to End -->
        <path d="M 870 142 L 896 142 L 896 218" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#bpmn-ml-arrow-accent)"/>
        <path d="M 870 232 L 882 232" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#bpmn-ml-arrow-accent)"/>
        <circle cx="896" cy="232" r="13" fill="rgba(var(--accent-rgb), 0.18)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="896" cy="232" r="9" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <path d="M 891 232 L 894.5 235.5 L 901.5 228.5" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="896" y="257" text-anchor="middle" fill="var(--accent)" font-size="7" font-family="DM Mono, monospace">${isEs ? 'GitHub' : 'GitHub'}</text>
      </svg>
    `;
  }

  if (safeId === 'vasmad') {
    const ariaLabel = isEs
      ? 'Diagrama BPMN 2.0 Reingeniería Logística MRP y 5S en VASMAD'
      : 'BPMN 2.0 Supply Chain MRP and 5S Reengineering Diagram at VASMAD';
    const vertTitle = isEs ? 'SUPPLY CHAIN · VASMAD BIZAGI' : 'SUPPLY CHAIN · VASMAD BIZAGI';
    const lane1Title = isEs ? '01 / PLANEAMIENTO DEMANDA' : '01 / DEMAND PLANNING';
    const lane2Title = isEs ? '02 / COMPRAS & MODELO MRP' : '02 / PURCHASING & MRP';
    const lane3Title = isEs ? '03 / ALMACÉN & LEAN 5S' : '03 / WAREHOUSE & LEAN 5S';

    return `
      <svg class="bpmn-svg" viewBox="0 0 940 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">
        ${defs}
        <rect x="8" y="8" width="924" height="264" rx="6" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
        <path d="M 14 8 H 42 V 272 H 14 A 6 6 0 0 1 8 266 V 14 A 6 6 0 0 1 14 8 Z" fill="rgba(var(--accent-rgb), 0.08)" stroke="var(--line)" stroke-width="1.5"/>
        <text x="-140" y="29" transform="rotate(-90)" fill="var(--accent)" font-size="8.5" font-family="Space Grotesk, sans-serif" font-weight="700" letter-spacing="0.14em" text-anchor="middle">${vertTitle}</text>

        <rect x="42" y="8" width="890" height="88" fill="url(#bpmn-vasmad-lane-1)"/>
        <line x1="42" y1="96" x2="932" y2="96" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="14" width="166" height="19" rx="3" fill="var(--panel2)" stroke="var(--line)"/>
        <text x="58" y="27" fill="var(--muted)" font-size="7.5" font-family="DM Mono, monospace" font-weight="600">${lane1Title}</text>

        <rect x="42" y="96" width="890" height="88" fill="url(#bpmn-vasmad-lane-2)"/>
        <line x1="42" y1="184" x2="932" y2="184" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <rect x="50" y="102" width="166" height="19" rx="3" fill="rgba(var(--accent-rgb), 0.1)" stroke="rgba(var(--accent-rgb), 0.35)"/>
        <text x="58" y="115" fill="var(--accent)" font-size="7.5" font-family="DM Mono, monospace" font-weight="700">${lane2Title}</text>

        <rect x="42" y="184" width="890" height="88" fill="url(#bpmn-vasmad-lane-3)"/>
        <rect x="50" y="190" width="166" height="19" rx="3" fill="var(--panel)" stroke="var(--line)"/>
        <text x="58" y="203" fill="var(--blue)" font-size="7.5" font-family="DM Mono, monospace" font-weight="600">${lane3Title}</text>

        <!-- Start Event -->
        <circle cx="232" cy="56" r="13" fill="rgba(var(--accent-rgb), 0.15)" stroke="var(--accent)" stroke-width="2"/>
        <polygon points="228,50 239,56 228,62" fill="var(--accent)"/>
        <text x="232" y="81" text-anchor="middle" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace">${isEs ? 'Demanda' : 'Demand'}</text>

        <path d="M 245 56 L 266 56" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#bpmn-vasmad-arrow-muted)"/>
        <g class="bpmn-node">
          <rect x="268" y="34" width="156" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
          <text x="276" y="47" fill="var(--faint)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'PRONÓSTICO PAP' : 'PAP FORECAST'}</text>
          <text x="346" y="60" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Consumo &amp; Lead Time' : 'Demand &amp; Lead Time'}</text>
          <text x="346" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Nivel de Servicio 95%' : '95% Service Level'}</text>
        </g>

        <!-- Drop to Lane 2 -->
        <path d="M 346 78 L 346 118" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-vasmad-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="268" y="120" width="156" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="276" y="133" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// MRP / ROP</text>
          <text x="346" y="146" text-anchor="middle" fill="var(--accent)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Punto de Reorden' : 'Reorder Point (ROP)'}</text>
          <text x="346" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '−15% Costo Quiebre' : '−15% Stockout Cost'}</text>
        </g>

        <path d="M 424 142 L 456 142" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-vasmad-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="458" y="120" width="160" height="44" rx="5" fill="var(--panel)" stroke="var(--blue)" stroke-width="1.3"/>
          <text x="466" y="133" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// POWER AUTOMATE</text>
          <text x="538" y="146" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Orden de Compra' : 'Purchase Order'}</text>
          <text x="538" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Flujo Bizagi TO-BE' : 'Bizagi TO-BE Flow'}</text>
        </g>

        <!-- Drop to Lane 3 -->
        <path d="M 618 142 L 648 142 L 648 232 L 664 232" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#bpmn-vasmad-arrow-accent)"/>
        <g class="bpmn-node">
          <rect x="666" y="210" width="174" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="674" y="223" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'LEAN 5S &amp; PATIO' : 'LEAN 5S &amp; BAY'}</text>
          <text x="753" y="236" text-anchor="middle" fill="var(--accent)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Recepción Estandarizada' : '5S Receiving Bay'}</text>
          <text x="753" y="247" text-anchor="middle" fill="var(--muted)" font-size="6.6" font-family="DM Mono, monospace">${isEs ? '−30% Desc. | +25% Rot. | +18% Esp.' : '−30% Unload | +25% Turn | +18% Space'}</text>
        </g>

        <path d="M 840 232 L 870 232" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-vasmad-arrow-accent)"/>
        <circle cx="888" cy="232" r="13" fill="rgba(var(--accent-rgb), 0.18)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="888" cy="232" r="9" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <path d="M 883 232 L 886.5 235.5 L 893.5 228.5" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="888" y="257" text-anchor="middle" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace">${isEs ? '5S OK' : '5S Ready'}</text>
      </svg>
    `;
  }

  // COSMOS ATLAS
  const ariaLabel = isEs
    ? 'Diagrama de arquitectura 3D WebGL para Cosmic Atlas en Three.js'
    : '3D WebGL Architecture Diagram for Cosmic Atlas in Three.js';
  const vertTitle = isEs ? 'COSMIC ATLAS · MOTOR THREE.JS' : 'COSMIC ATLAS · THREE.JS ENGINE';
  const lane1Title = isEs ? '01 / SINGLETON WEBGL & TEXTURAS' : '01 / WEBGL SINGLETON & TEXTURES';
  const lane2Title = isEs ? '02 / EFEMÉRIDES J2000 & ÓRBITAS' : '02 / J2000 EPHEMERIS & ORBITS';
  const lane3Title = isEs ? '03 / RAYCASTER, CÁMARA & HUD' : '03 / RAYCASTER, CAMERA & HUD';

  return `
    <svg class="bpmn-svg" viewBox="0 0 940 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">
      ${defs}
      <rect x="8" y="8" width="924" height="264" rx="6" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
      <path d="M 14 8 H 42 V 272 H 14 A 6 6 0 0 1 8 266 V 14 A 6 6 0 0 1 14 8 Z" fill="rgba(var(--accent-rgb), 0.08)" stroke="var(--line)" stroke-width="1.5"/>
      <text x="-140" y="29" transform="rotate(-90)" fill="var(--accent)" font-size="8.5" font-family="Space Grotesk, sans-serif" font-weight="700" letter-spacing="0.14em" text-anchor="middle">${vertTitle}</text>

      <rect x="42" y="8" width="890" height="88" fill="url(#bpmn-cosmos-lane-1)"/>
      <line x1="42" y1="96" x2="932" y2="96" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
      <rect x="50" y="14" width="174" height="19" rx="3" fill="var(--panel2)" stroke="var(--line)"/>
      <text x="58" y="27" fill="var(--muted)" font-size="7.2" font-family="DM Mono, monospace" font-weight="600">${lane1Title}</text>

      <rect x="42" y="96" width="890" height="88" fill="url(#bpmn-cosmos-lane-2)"/>
      <line x1="42" y1="184" x2="932" y2="184" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
      <rect x="50" y="102" width="174" height="19" rx="3" fill="rgba(var(--accent-rgb), 0.1)" stroke="rgba(var(--accent-rgb), 0.35)"/>
      <text x="58" y="115" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace" font-weight="700">${lane2Title}</text>

      <rect x="42" y="184" width="890" height="88" fill="url(#bpmn-cosmos-lane-3)"/>
      <rect x="50" y="190" width="174" height="19" rx="3" fill="var(--panel)" stroke="var(--line)"/>
      <text x="58" y="203" fill="var(--blue)" font-size="7.2" font-family="DM Mono, monospace" font-weight="600">${lane3Title}</text>

      <!-- Start Event -->
      <circle cx="240" cy="56" r="13" fill="rgba(var(--accent-rgb), 0.15)" stroke="var(--accent)" stroke-width="2"/>
      <polygon points="236,50 247,56 236,62" fill="var(--accent)"/>
      <text x="240" y="81" text-anchor="middle" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace">${isEs ? 'Init()' : 'Init()'}</text>

      <path d="M 253 56 L 274 56" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#bpmn-cosmos-arrow-muted)"/>
      <g class="bpmn-node">
        <rect x="276" y="34" width="164" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="284" y="47" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// WEBGL SINGLETON</text>
        <text x="358" y="60" text-anchor="middle" fill="var(--text-bright)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Renderer Persistente' : 'Persistent Renderer'}</text>
        <text x="358" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'ACESFilmic · DPR ≤ 1.75' : 'ACESFilmic · DPR ≤ 1.75'}</text>
      </g>

      <path d="M 440 56 L 470 56" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-cosmos-arrow-accent)"/>
      <g class="bpmn-node">
        <rect x="472" y="34" width="168" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
        <text x="480" y="47" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// STREAMING WEBP</text>
        <text x="556" y="60" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? '10 Cuerpos CELESTIAL' : '10 CELESTIAL_BODIES'}</text>
        <text x="556" y="71" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'Carga Progresiva lo→mid' : 'Progressive lo→mid Load'}</text>
      </g>

      <!-- Drop to Lane 2 -->
      <path d="M 556 78 L 556 118" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-cosmos-arrow-accent)"/>
      <g class="bpmn-node">
        <rect x="472" y="120" width="168" height="44" rx="5" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="480" y="133" fill="var(--accent)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'EFEMÉRIDES UTC' : 'UTC EPHEMERIS'}</text>
        <text x="556" y="146" text-anchor="middle" fill="var(--accent)" font-size="8.2" font-family="DM Mono, monospace" font-weight="700">${isEs ? 'Ángulo J2000 UTC' : 'J2000 UTC Angles'}</text>
        <text x="556" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? '4 Modos: RT / 1d / 1a / Pausa' : '4 Modes: RT / 1d / 1y / Pause'}</text>
      </g>

      <path d="M 640 142 L 672 142" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-cosmos-arrow-accent)"/>
      <g class="bpmn-node">
        <rect x="674" y="120" width="174" height="44" rx="5" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
        <text x="682" y="133" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// ${isEs ? 'LOOP RAF &amp; ÓRBITAS' : 'RAF LOOP &amp; ORBITS'}</text>
        <text x="761" y="146" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Sol, 8 Planetas + Luna' : 'Sun, 8 Planets + Moon'}</text>
        <text x="761" y="157" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'clamp dt ≤ 0.1 s · 60 FPS' : 'dt clamp ≤ 0.1 s · 60 FPS'}</text>
      </g>

      <!-- Drop to Lane 3 -->
      <path d="M 761 164 L 761 208" stroke="var(--blue)" stroke-width="1.5" marker-end="url(#bpmn-cosmos-arrow-blue)"/>
      <g class="bpmn-node">
        <rect x="674" y="210" width="174" height="44" rx="5" fill="var(--panel)" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="682" y="223" fill="var(--blue)" font-size="6.8" font-family="DM Mono, monospace">// RAYCASTER &amp; HUD</text>
        <text x="761" y="236" text-anchor="middle" fill="var(--text)" font-size="8.2" font-family="DM Mono, monospace" font-weight="600">${isEs ? 'Foco 3D &amp; Eventos HUD' : '3D Picking &amp; HUD Sync'}</text>
        <text x="761" y="247" text-anchor="middle" fill="var(--muted)" font-size="6.8" font-family="DM Mono, monospace">${isEs ? 'OrbitControls + Lerp 0.08' : 'OrbitControls + Lerp 0.08'}</text>
      </g>

      <path d="M 848 232 L 876 232" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#bpmn-cosmos-arrow-accent)"/>
      <circle cx="894" cy="232" r="13" fill="rgba(var(--accent-rgb), 0.18)" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="894" cy="232" r="9" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
      <path d="M 889 232 L 892.5 235.5 L 899.5 228.5" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="894" y="257" text-anchor="middle" fill="var(--accent)" font-size="7.2" font-family="DM Mono, monospace">60 FPS</text>
    </svg>
  `;
}

function getCaseDeliverablesData(caseId, currentLang) {
  const isEs = currentLang === 'es';

  if (caseId === 'primax') {
    const rawCode = isEs
      ? `// 1. Clientes Activos por Asesor y Región (Verificados en Primax Solutions)
Clientes_Por_Asesor =
CALCULATE(
    DISTINCTCOUNT('Cartera_Clientes'[ID_Cliente]),
    'Cartera_Clientes'[Estado_Cartera] = "Activo",
    USERELATIONSHIP('Cartera_Clientes'[ID_Asesor], 'Asesores_Primax_Solutions'[ID_Asesor])
)

// 2. Cobertura Geográfica de Clientes Mapeados por Zona
% Cobertura_Territorial =
DIVIDE(
    CALCULATE(DISTINCTCOUNT('Cartera_Clientes'[ID_Cliente]), 'Cartera_Clientes'[Geolocalizado] = TRUE()),
    CALCULATE(DISTINCTCOUNT('Cartera_Clientes'[ID_Cliente])),
    0
)

// 3. Asesores Activos Habilitados por Región (Frente Comercial)
Asesores_Por_Region =
CALCULATE(
    DISTINCTCOUNT('Asesores_Primax_Solutions'[ID_Asesor]),
    'Asesores_Primax_Solutions'[Estado] = "Activo"
)`
      : `// 1. Active Clients per Advisor & Region (Verified in Primax Solutions)
Clients_By_Advisor =
CALCULATE(
    DISTINCTCOUNT('Client_Portfolio'[Client_ID]),
    'Client_Portfolio'[Portfolio_Status] = "Active",
    USERELATIONSHIP('Client_Portfolio'[Advisor_ID], 'Primax_Solutions_Advisors'[Advisor_ID])
)

// 2. Geographic Coverage Ratio of Mapped Clients by Zone
% Territorial_Coverage =
DIVIDE(
    CALCULATE(DISTINCTCOUNT('Client_Portfolio'[Client_ID]), 'Client_Portfolio'[Geocoded] = TRUE()),
    CALCULATE(DISTINCTCOUNT('Client_Portfolio'[Client_ID])),
    0
)

// 3. Active Advisors Enabled per Region (Commercial Front)
Advisors_By_Region =
CALCULATE(
    DISTINCTCOUNT('Primax_Solutions_Advisors'[Advisor_ID]),
    'Primax_Solutions_Advisors'[Status] = "Active"
)`;

    const content = isEs
      ? `<span class="c-comment">// 1. Clientes Activos por Asesor y Región (Verificados en Primax Solutions)</span>
<span class="c-kw">Clientes_Por_Asesor</span> =
<span class="c-fn">CALCULATE</span>(
    <span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Cartera_Clientes'</span>[ID_Cliente]),
    <span class="c-str">'Cartera_Clientes'</span>[Estado_Cartera] = <span class="c-str">"Activo"</span>,
    <span class="c-fn">USERELATIONSHIP</span>(<span class="c-str">'Cartera_Clientes'</span>[ID_Asesor], <span class="c-str">'Asesores_Primax_Solutions'</span>[ID_Asesor])
)

<span class="c-comment">// 2. Cobertura Geográfica de Clientes Mapeados por Zona</span>
<span class="c-kw">% Cobertura_Territorial</span> =
<span class="c-fn">DIVIDE</span>(
    <span class="c-fn">CALCULATE</span>(<span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Cartera_Clientes'</span>[ID_Cliente]), <span class="c-str">'Cartera_Clientes'</span>[Geolocalizado] = <span class="c-kw">TRUE</span>()),
    <span class="c-fn">CALCULATE</span>(<span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Cartera_Clientes'</span>[ID_Cliente])),
    <span class="c-num">0</span>
)

<span class="c-comment">// 3. Asesores Activos Habilitados por Región (Frente Comercial)</span>
<span class="c-kw">Asesores_Por_Region</span> =
<span class="c-fn">CALCULATE</span>(
    <span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Asesores_Primax_Solutions'</span>[ID_Asesor]),
    <span class="c-str">'Asesores_Primax_Solutions'</span>[Estado] = <span class="c-str">"Activo"</span>
)`
      : `<span class="c-comment">// 1. Active Clients per Advisor &amp; Region (Verified in Primax Solutions)</span>
<span class="c-kw">Clients_By_Advisor</span> =
<span class="c-fn">CALCULATE</span>(
    <span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Client_Portfolio'</span>[Client_ID]),
    <span class="c-str">'Client_Portfolio'</span>[Portfolio_Status] = <span class="c-str">"Active"</span>,
    <span class="c-fn">USERELATIONSHIP</span>(<span class="c-str">'Client_Portfolio'</span>[Advisor_ID], <span class="c-str">'Primax_Solutions_Advisors'</span>[Advisor_ID])
)

<span class="c-comment">// 2. Geographic Coverage Ratio of Mapped Clients by Zone</span>
<span class="c-kw">% Territorial_Coverage</span> =
<span class="c-fn">DIVIDE</span>(
    <span class="c-fn">CALCULATE</span>(<span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Client_Portfolio'</span>[Client_ID]), <span class="c-str">'Client_Portfolio'</span>[Geocoded] = <span class="c-kw">TRUE</span>()),
    <span class="c-fn">CALCULATE</span>(<span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Client_Portfolio'</span>[Client_ID])),
    <span class="c-num">0</span>
)

<span class="c-comment">// 3. Active Advisors Enabled per Region (Commercial Front)</span>
<span class="c-kw">Advisors_By_Region</span> =
<span class="c-fn">CALCULATE</span>(
    <span class="c-fn">DISTINCTCOUNT</span>(<span class="c-str">'Primax_Solutions_Advisors'</span>[Advisor_ID]),
    <span class="c-str">'Primax_Solutions_Advisors'</span>[Status] = <span class="c-str">"Active"</span>
)`;

    return {
      kpis: [
        {
          title: isEs ? 'Consulta territorial' : 'Territory lookup',
          val: 'Power BI',
          sub: isEs ? 'Mapa por asesor, cantón y región' : 'Map by advisor, canton & region',
          highlight: true,
          kind: 'verified'
        },
        {
          title: isEs ? 'Fuente comercial' : 'Commercial source',
          val: isEs ? 'Verificada' : 'Verified',
          sub: isEs ? 'Carteras validadas en Primax Solutions' : 'Portfolios checked in Primax Solutions',
          kind: 'verified'
        },
        {
          title: isEs ? 'Cumplimiento SLA SAP' : 'SAP SLA compliance',
          val: '100% SLA',
          sub: isEs ? 'Frente paralelo sin hallazgos' : 'Parallel front with zero findings',
          fill: '100%',
          highlight: true,
          kind: 'measured'
        },
        {
          title: isEs ? 'Volumen documental' : 'Document volume',
          val: '100–200',
          sub: isEs ? 'Facturas semanales en SAP ERP' : 'Weekly invoices in SAP ERP',
          kind: 'measured'
        }
      ],
      comparison: [
        {
          dimension: isEs ? 'Consulta de clientes' : 'Client location lookup',
          before: isEs ? 'Listas estáticas sin contexto geográfico' : 'Static spreadsheets without map context',
          after: isEs ? 'Mapa interactivo Power BI por región/asesor' : 'Interactive Power BI map by region/advisor',
          impact: isEs ? 'Ruteo visual directo para asesores' : 'Direct visual route planning for advisors'
        },
        {
          dimension: isEs ? 'Integridad de cartera' : 'Portfolio integrity',
          before: isEs ? 'Nombres de zonas y cantones inconsistentes' : 'Inconsistent canton and province spelling',
          after: isEs ? 'Dimensión normalizada en Power Query + Primax Solutions' : 'Normalized Power Query dim + Primax Solutions',
          impact: isEs ? 'Asignación verificada sin ambigüedad' : 'Verified assignments with zero ambiguity'
        },
        {
          dimension: isEs ? 'Auditoría B2B (paralela)' : 'B2B audit (parallel)',
          before: isEs ? 'Consolidación manual en riesgo de retraso' : 'Manual consolidation risking SLA breaches',
          after: isEs ? 'Flujo de validación semanal en SAP ERP' : 'Structured weekly audit workflow in SAP ERP',
          impact: isEs ? '100% SLA en 100–200 facturas/semana' : '100% SLA across 100–200 invoices/week'
        }
      ],
      code: {
        filename: 'dax_ubicacion_clientes_y_asesores.dax',
        lang: 'DAX / Power BI',
        content,
        rawCode,
        annotations: [
          {
            title: isEs ? 'Activación controlada vía USERELATIONSHIP' : 'Controlled activation via USERELATIONSHIP',
            desc: isEs ? 'Mantiene una relación secundaria limpia entre cartera y maestro de asesores de Primax Solutions, evitando filtros bidireccionales ambiguos en el modelo estrella.' : 'Activates a secondary link between client portfolios and Primax Solutions advisor tables while avoiding ambiguous bidirectional star-schema filters.'
          },
          {
            title: isEs ? 'Normalización geográfica previa en Power Query' : 'Upstream geographic normalization in Power Query',
            desc: isEs ? 'Estandarizar cantones, provincias y abreviaturas antes de cargar al modelo garantiza que la capa cartográfica de Power BI ubique las cuentas sin colisiones.' : 'Standardizing cantons, provinces, and abbreviations prior to model load ensures the Power BI map resolves client coordinates cleanly.'
          },
          {
            title: isEs ? 'Frontera estricta entre BI comercial y SAP ERP' : 'Strict boundary between commercial BI and SAP ERP',
            desc: isEs ? 'El dashboard territorial responde a asignaciones verificadas en Primax Solutions, mientras el SLA del 100% refleja únicamente la auditoría paralela de facturas en SAP ERP.' : 'The territorial map relies strictly on Primax Solutions assignments, keeping the 100% SLA metric scoped exclusively to the parallel SAP ERP invoice audit.'
          }
        ]
      },
      lessons: [
        {
          type: 'normal',
          title: isEs ? 'Normalizar antes de visualizar en mapas' : 'Normalize territory keys before mapping',
          desc: isEs ? 'Un mapa en Power BI falla silenciosamente cuando las provincias o cantones tienen abreviaturas mixtas. Crear una tabla puente normalizada en Power Query resolvió la geocodificación antes de escribir una sola medida DAX.' : 'Power BI maps fail silently when provinces or cantons mix abbreviations. Building a normalized lookup bridge in Power Query fixed geocoding before writing a single DAX measure.'
        },
        {
          type: 'challenge',
          title: isEs ? 'Separar dos frentes reales con sistemas distintos' : 'Separating two real fronts across distinct systems',
          desc: isEs ? 'El reto operativo fue evitar mezclar responsabilidades: las carteras comerciales vivían en Primax Solutions y alimentaban Power BI para asesores, mientras las 100–200 facturas semanales se auditaban en SAP ERP bajo SLA estricto.' : 'The operational challenge was avoiding system conflation: commercial portfolios lived in Primax Solutions feeding Power BI for advisors, whereas the 100–200 weekly invoices were audited separately in SAP ERP under strict SLA.'
        },
        {
          type: 'next-step',
          title: isEs ? 'Qué mejoraría en una V2' : 'What I would build in V2',
          desc: isEs ? 'Integrar registro ligero de check-ins en campo por parte de los asesores para contrastar la cartera asignada teóricamente contra la cobertura real ejecutada semana a semana.' : 'Add lightweight field check-in logs from sales advisors to benchmark planned regional portfolio allocation against actual weekly territory coverage.'
        }
      ]
    };
  }

  if (caseId === 'etl') {
    const rawCode = isEs
      ? `import pandas as pd
from openpyxl import load_workbook

def process_logistics_batch(raw_file_path: str):
    # Ingesta por bloques (chunksize=10000): reduce ~65% el uso de RAM local
    chunks = pd.read_csv(
        raw_file_path,
        chunksize=10000,
        dtype={'ID_Doc': str, 'Monto': float}
    )
    df = pd.concat([clean_chunk(c) for c in chunks], ignore_index=True)

    # Clasificación determinista de 48,833 registros (39,152 cerrados + 9,681 pendientes)
    df['Estado_Normalizado'] = df['Estado_Raw'].apply(
        lambda x: 'CERRADO' if x in [1, 'OK', 'CLOSE'] else 'PENDIENTE'
    )
    resumen = df.groupby('Estado_Normalizado').agg(
        Total_Docs=('ID_Doc', 'count'),
        Volumen_USD=('Monto', 'sum')
    )
    return df, resumen`
      : `import pandas as pd
from openpyxl import load_workbook

def process_logistics_batch(raw_file_path: str):
    # Batch chunked ingestion (chunksize=10000): cuts local RAM usage by ~65%
    chunks = pd.read_csv(
        raw_file_path,
        chunksize=10000,
        dtype={'Doc_ID': str, 'Amount': float}
    )
    df = pd.concat([clean_chunk(c) for c in chunks], ignore_index=True)

    # Deterministic classification of 48,833 records (39,152 closed + 9,681 pending)
    df['Normalized_Status'] = df['Raw_Status'].apply(
        lambda x: 'CLOSED' if x in [1, 'OK', 'CLOSE'] else 'PENDING'
    )
    summary = df.groupby('Normalized_Status').agg(
        Total_Docs=('Doc_ID', 'count'),
        Volume_USD=('Amount', 'sum')
    )
    return df, summary`;

    const content = isEs
      ? `<span class="c-kw">import</span> pandas <span class="c-kw">as</span> pd
<span class="c-kw">from</span> openpyxl <span class="c-kw">import</span> load_workbook

<span class="c-kw">def</span> <span class="c-fn">process_logistics_batch</span>(raw_file_path: <span class="c-str">str</span>):
    <span class="c-comment"># Ingesta por bloques (chunksize=10000): reduce ~65% el uso de RAM local</span>
    chunks = pd.<span class="c-fn">read_csv</span>(
        raw_file_path,
        chunksize=<span class="c-num">10000</span>,
        dtype={<span class="c-str">'ID_Doc'</span>: <span class="c-str">str</span>, <span class="c-str">'Monto'</span>: <span class="c-str">float</span>}
    )
    df = pd.<span class="c-fn">concat</span>([<span class="c-fn">clean_chunk</span>(c) <span class="c-kw">for</span> c <span class="c-kw">in</span> chunks], ignore_index=<span class="c-kw">True</span>)

    <span class="c-comment"># Clasificación determinista de 48,833 registros (39,152 cerrados + 9,681 pendientes)</span>
    df[<span class="c-str">'Estado_Normalizado'</span>] = df[<span class="c-str">'Estado_Raw'</span>].<span class="c-fn">apply</span>(
        <span class="c-kw">lambda</span> x: <span class="c-str">'CERRADO'</span> <span class="c-kw">if</span> x <span class="c-kw">in</span> [<span class="c-num">1</span>, <span class="c-str">'OK'</span>, <span class="c-str">'CLOSE'</span>] <span class="c-kw">else</span> <span class="c-str">'PENDIENTE'</span>
    )
    resumen = df.<span class="c-fn">groupby</span>(<span class="c-str">'Estado_Normalizado'</span>).<span class="c-fn">agg</span>(
        Total_Docs=(<span class="c-str">'ID_Doc'</span>, <span class="c-str">'count'</span>),
        Volumen_USD=(<span class="c-str">'Monto'</span>, <span class="c-str">'sum'</span>)
    )
    <span class="c-kw">return</span> df, resumen`
      : `<span class="c-kw">import</span> pandas <span class="c-kw">as</span> pd
<span class="c-kw">from</span> openpyxl <span class="c-kw">import</span> load_workbook

<span class="c-kw">def</span> <span class="c-fn">process_logistics_batch</span>(raw_file_path: <span class="c-str">str</span>):
    <span class="c-comment"># Batch chunked ingestion (chunksize=10000): cuts local RAM usage by ~65%</span>
    chunks = pd.<span class="c-fn">read_csv</span>(
        raw_file_path,
        chunksize=<span class="c-num">10000</span>,
        dtype={<span class="c-str">'Doc_ID'</span>: <span class="c-str">str</span>, <span class="c-str">'Amount'</span>: <span class="c-str">float</span>}
    )
    df = pd.<span class="c-fn">concat</span>([<span class="c-fn">clean_chunk</span>(c) <span class="c-kw">for</span> c <span class="c-kw">in</span> chunks], ignore_index=<span class="c-kw">True</span>)

    <span class="c-comment"># Deterministic classification of 48,833 records (39,152 closed + 9,681 pending)</span>
    df[<span class="c-str">'Normalized_Status'</span>] = df[<span class="c-str">'Raw_Status'</span>].<span class="c-fn">apply</span>(
        <span class="c-kw">lambda</span> x: <span class="c-str">'CLOSED'</span> <span class="c-kw">if</span> x <span class="c-kw">in</span> [<span class="c-num">1</span>, <span class="c-str">'OK'</span>, <span class="c-str">'CLOSE'</span>] <span class="c-kw">else</span> <span class="c-str">'PENDING'</span>
    )
    summary = df.<span class="c-fn">groupby</span>(<span class="c-str">'Normalized_Status'</span>).<span class="c-fn">agg</span>(
        Total_Docs=(<span class="c-str">'Doc_ID'</span>, <span class="c-str">'count'</span>),
        Volume_USD=(<span class="c-str">'Amount'</span>, <span class="c-str">'sum'</span>)
    )
    <span class="c-kw">return</span> df, summary`;

    return {
      kpis: [
        {
          title: isEs ? 'Registros procesados' : 'Records processed',
          val: '48,833',
          sub: isEs ? '39,152 cerrados + 9,681 pendientes' : '39,152 closed + 9,681 pending',
          highlight: true,
          kind: 'verified'
        },
        {
          title: isEs ? 'Volumen consolidado' : 'Consolidated volume',
          val: '$323M+',
          sub: isEs ? 'Balances operativos (no es ahorro)' : 'Operational balances (not savings)',
          kind: 'verified'
        },
        {
          title: isEs ? 'Reducción de RAM' : 'RAM reduction',
          val: '−65%',
          sub: isEs ? 'Lectura por lotes (chunksize=10000)' : 'Batch ingestion (chunksize=10000)',
          fill: '65%',
          highlight: true,
          kind: 'measured'
        },
        {
          title: isEs ? 'Tiempo total de corrida' : 'End-to-end runtime',
          val: '~18 s',
          sub: isEs ? 'Ingesta, OpenPyXL y envío SMTP' : 'Ingestion, OpenPyXL & SMTP dispatch',
          kind: 'measured'
        }
      ],
      comparison: [
        {
          dimension: isEs ? 'Consolidación y estados' : 'Consolidation & statuses',
          before: isEs ? 'Cruce manual con estados heterogéneos' : 'Manual merges with inconsistent statuses',
          after: isEs ? 'Regla determinista en Pandas (48,833 docs)' : 'Deterministic Pandas rules (48,833 docs)',
          impact: isEs ? '39,152 cerrados + 9,681 pendientes exactos' : 'Exact 39,152 closed + 9,681 pending split'
        },
        {
          dimension: isEs ? 'Huella de memoria local' : 'Local memory footprint',
          before: isEs ? 'Carga monolítica propensa a saturar RAM' : 'Monolithic load saturating workstation RAM',
          after: isEs ? 'Streaming por lotes chunksize=10000' : 'Chunked streaming (chunksize=10000)',
          impact: isEs ? '−65% consumo pico de RAM local' : '−65% peak local RAM usage'
        },
        {
          dimension: isEs ? 'Higiene de fechas (~3%)' : 'Date hygiene (~3%)',
          before: isEs ? 'Formatos mixtos DD/MM vs MM/DD sin alerta' : 'Unchecked mixed DD/MM vs MM/DD dates',
          after: isEs ? 'Validación regex y log de excepciones' : 'Regex date validation & exception log',
          impact: isEs ? '0 fallos silenciosos en $323M+ de volumen' : 'Zero silent errors across $323M+ volume'
        },
        {
          dimension: isEs ? 'Entrega ejecutiva' : 'Executive delivery',
          before: isEs ? 'Formateo manual y adjunto en correo' : 'Manual formatting and email attachment',
          after: isEs ? 'Plantilla OpenPyXL + smtplib automático' : 'OpenPyXL styling + automated smtplib',
          impact: isEs ? 'Ciclo completo en ~18 segundos' : 'Full cycle completed in ~18 seconds'
        }
      ],
      code: {
        filename: 'pipeline_etl_logistica.py',
        lang: 'Python (Pandas / OpenPyXL)',
        content,
        rawCode,
        annotations: [
          {
            title: isEs ? 'Lectura por bloques (chunksize=10000) y dtypes' : 'Chunked reading (chunksize=10000) & explicit dtypes',
            desc: isEs ? 'Procesar y limpiar cada bloque antes de concatenar evita picos de memoria en equipos locales, logrando una reducción medida del 65% en uso de RAM.' : 'Cleaning each 10,000-row chunk before concatenation avoids memory spikes on standard machines, cutting peak RAM usage by 65%.'
          },
          {
            title: isEs ? 'Saneamiento de ~3% fechas mixtas antes de agrupar' : 'Sanitizing ~3% mixed dates prior to grouping',
            desc: isEs ? 'clean_chunk() aísla fechas ambiguas (DD/MM vs MM/DD) y nulos mediante validación con regex y registro de auditoría, protegiendo la integridad del monto consolidado ($323M+).' : 'clean_chunk() catches ~3% ambiguous dates (DD/MM vs MM/DD) and nulls via regex validation and an audit log, safeguarding the $323M+ consolidated totals.'
          },
          {
            title: isEs ? 'Cierre exacto + despacho SMTP en ~18 s' : 'Exact reconciliation + SMTP dispatch in ~18 s',
            desc: isEs ? 'Las reglas deterministas garantizan que 39,152 cerrados + 9,681 pendientes sumen exactamente 48,833 antes de formatear el Excel en OpenPyXL y enviarlo por smtplib.' : 'Deterministic rules guarantee 39,152 closed + 9,681 pending equal 48,833 prior to OpenPyXL formatting and unattended smtplib delivery.'
          }
        ]
      },
      lessons: [
        {
          type: 'normal',
          title: isEs ? 'Escalabilidad local con chunksize=10000' : 'Local memory efficiency with chunksize=10000',
          desc: isEs ? 'Ingestar 48,833 filas con inferencia automática de tipos consumía demasiada RAM. Definir dtypes explícitos y procesar en lotes de 10,000 filas redujo el consumo un 65% y mantuvo el runtime total en ~18 s.' : 'Loading 48,833 rows with automatic type inference strained local RAM. Defining explicit dtypes and 10,000-row chunks reduced memory by 65% while keeping total runtime near ~18 s.'
        },
        {
          type: 'challenge',
          title: isEs ? 'Trade-off frente a ~3% de fechas mixtas' : 'Handling ~3% mixed date formats cleanly',
          desc: isEs ? 'El ~3% de registros mezclaba formatos DD/MM y MM/DD; forzar un único parseo silencioso habría distorsionado cortes mensuales. Opté por validación explícita con regex y un log de excepciones auditable.' : 'Roughly 3% of rows mixed DD/MM and MM/DD formats; silent coercion would corrupt monthly cutoffs. Adding regex parsing plus an exception audit log traded minor preprocessing overhead for traceability.'
        },
        {
          type: 'next-step',
          title: isEs ? 'Qué mejoraría en una V2' : 'What I would build in V2',
          desc: isEs ? 'Empaquetar el flujo en DuckDB/Polars o un trigger serverless (Cloud Run / AWS Lambda) con pruebas de contrato de esquema (Pandera) antes del envío automático por correo.' : 'Migrate the batch stage to Polars/DuckDB or a serverless trigger (Cloud Run / AWS Lambda) backed by Pandera schema contract tests prior to SMTP dispatch.'
        }
      ]
    };
  }

  if (caseId === 'ml') {
    const rawCode = isEs
      ? `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score

# Dataset analítico en GitHub (sin telemetría IoT en producción; eso va en V2)
features = ['temperatura_c', 'torque_nm', 'rpm_eje', 'vibracion_hz']
X_train, X_test, y_train, y_test = train_test_split(
    df[features], df['falla'], test_size=0.2, stratify=df['falla'], random_state=42
)

# Ajuste de escalado SOLO en train para evitar data leakage
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Ponderación de clases ante ~2% de fallas en el dataset
model = LogisticRegression(class_weight='balanced', solver='liblinear', random_state=42)
model.fit(X_train_scaled, y_train)

y_pred = model.predict(X_test_scaled)
y_proba = model.predict_proba(X_test_scaled)[:, 1]
print(f"Accuracy: {accuracy_score(y_test, y_pred):.1%} | F1: {f1_score(y_test, y_pred):.2f} | ROC-AUC: {roc_auc_score(y_test, y_proba):.3f}")`
      : `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score

# Offline GitHub analytical dataset (live production IoT telemetry is scoped for V2)
features = ['temperature_c', 'torque_nm', 'shaft_rpm', 'vibration_hz']
X_train, X_test, y_train, y_test = train_test_split(
    df[features], df['failure'], test_size=0.2, stratify=df['failure'], random_state=42
)

# Fit scaler strictly on training split to prevent data leakage
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Class weighting for ~2% minority failure rate
model = LogisticRegression(class_weight='balanced', solver='liblinear', random_state=42)
model.fit(X_train_scaled, y_train)

y_pred = model.predict(X_test_scaled)
y_proba = model.predict_proba(X_test_scaled)[:, 1]
print(f"Accuracy: {accuracy_score(y_test, y_pred):.1%} | F1: {f1_score(y_test, y_pred):.2f} | ROC-AUC: {roc_auc_score(y_test, y_proba):.3f}")`;

    const content = isEs
      ? `<span class="c-kw">from</span> sklearn.model_selection <span class="c-kw">import</span> train_test_split
<span class="c-kw">from</span> sklearn.linear_model <span class="c-kw">import</span> LogisticRegression
<span class="c-kw">from</span> sklearn.preprocessing <span class="c-kw">import</span> StandardScaler
<span class="c-kw">from</span> sklearn.metrics <span class="c-kw">import</span> accuracy_score, f1_score, roc_auc_score

<span class="c-comment"># Dataset analítico en GitHub (sin telemetría IoT en producción; eso va en V2)</span>
features = [<span class="c-str">'temperatura_c'</span>, <span class="c-str">'torque_nm'</span>, <span class="c-str">'rpm_eje'</span>, <span class="c-str">'vibracion_hz'</span>]
X_train, X_test, y_train, y_test = <span class="c-fn">train_test_split</span>(
    df[features], df[<span class="c-str">'falla'</span>], test_size=<span class="c-num">0.2</span>, stratify=df[<span class="c-str">'falla'</span>], random_state=<span class="c-num">42</span>
)

<span class="c-comment"># Ajuste de escalado SOLO en train para evitar data leakage</span>
scaler = <span class="c-fn">StandardScaler</span>()
X_train_scaled = scaler.<span class="c-fn">fit_transform</span>(X_train)
X_test_scaled = scaler.<span class="c-fn">transform</span>(X_test)

<span class="c-comment"># Ponderación de clases ante ~2% de fallas en el dataset</span>
model = <span class="c-fn">LogisticRegression</span>(class_weight=<span class="c-str">'balanced'</span>, solver=<span class="c-str">'liblinear'</span>, random_state=<span class="c-num">42</span>)
model.<span class="c-fn">fit</span>(X_train_scaled, y_train)

y_pred = model.<span class="c-fn">predict</span>(X_test_scaled)
y_proba = model.<span class="c-fn">predict_proba</span>(X_test_scaled)[:, <span class="c-num">1</span>]
<span class="c-fn">print</span>(f<span class="c-str">"Accuracy: {accuracy_score(y_test, y_pred):.1%} | F1: {f1_score(y_test, y_pred):.2f} | ROC-AUC: {roc_auc_score(y_test, y_proba):.3f}"</span>)`
      : `<span class="c-kw">from</span> sklearn.model_selection <span class="c-kw">import</span> train_test_split
<span class="c-kw">from</span> sklearn.linear_model <span class="c-kw">import</span> LogisticRegression
<span class="c-kw">from</span> sklearn.preprocessing <span class="c-kw">import</span> StandardScaler
<span class="c-kw">from</span> sklearn.metrics <span class="c-kw">import</span> accuracy_score, f1_score, roc_auc_score

<span class="c-comment"># Offline GitHub analytical dataset (live production IoT telemetry is scoped for V2)</span>
features = [<span class="c-str">'temperature_c'</span>, <span class="c-str">'torque_nm'</span>, <span class="c-str">'shaft_rpm'</span>, <span class="c-str">'vibration_hz'</span>]
X_train, X_test, y_train, y_test = <span class="c-fn">train_test_split</span>(
    df[features], df[<span class="c-str">'failure'</span>], test_size=<span class="c-num">0.2</span>, stratify=df[<span class="c-str">'failure'</span>], random_state=<span class="c-num">42</span>
)

<span class="c-comment"># Fit scaler strictly on training split to prevent data leakage</span>
scaler = <span class="c-fn">StandardScaler</span>()
X_train_scaled = scaler.<span class="c-fn">fit_transform</span>(X_train)
X_test_scaled = scaler.<span class="c-fn">transform</span>(X_test)

<span class="c-comment"># Class weighting for ~2% minority failure rate</span>
model = <span class="c-fn">LogisticRegression</span>(class_weight=<span class="c-str">'balanced'</span>, solver=<span class="c-str">'liblinear'</span>, random_state=<span class="c-num">42</span>)
model.<span class="c-fn">fit</span>(X_train_scaled, y_train)

y_pred = model.<span class="c-fn">predict</span>(X_test_scaled)
y_proba = model.<span class="c-fn">predict_proba</span>(X_test_scaled)[:, <span class="c-num">1</span>]
<span class="c-fn">print</span>(f<span class="c-str">"Accuracy: {accuracy_score(y_test, y_pred):.1%} | F1: {f1_score(y_test, y_pred):.2f} | ROC-AUC: {roc_auc_score(y_test, y_proba):.3f}"</span>)`;

    return {
      kpis: [
        {
          title: isEs ? 'Exactitud (Accuracy)' : 'Model Accuracy',
          val: '91.4%',
          sub: isEs ? 'Aciertos globales (≠ ROC-AUC)' : 'Global test hits (≠ ROC-AUC)',
          fill: '91.4%',
          highlight: true,
          kind: 'reported'
        },
        {
          title: isEs ? 'F1-Score (Fallas)' : 'F1-Score (Failures)',
          val: '0.88',
          sub: isEs ? 'Equilibrio Precision / Recall' : 'Precision / Recall balance',
          fill: '88%',
          kind: 'reported'
        },
        {
          title: isEs ? 'Paradas (estimación)' : 'Downtime (estimate)',
          val: '−22%',
          sub: isEs ? 'Estimación potencial; no medida en planta' : 'Potential estimate; not plant-measured',
          fill: '22%',
          kind: 'estimated'
        },
        {
          title: isEs ? 'Tasa falsos positivos' : 'False positive rate',
          val: '< 4.8%',
          sub: isEs ? 'Evaluada junto a curva ROC-AUC' : 'Evaluated alongside ROC-AUC curve',
          kind: 'reported'
        }
      ],
      comparison: [
        {
          dimension: isEs ? 'Criterio ante desbalanceo (~2%)' : 'Imbalance handling (~2% fails)',
          before: isEs ? 'Clasificador ingenuo (~98% accuracy, 0 recall)' : 'Naive majority baseline (~98% acc, 0 recall)',
          after: isEs ? 'Regresión Logística class_weight="balanced"' : 'Logistic Regression class_weight="balanced"',
          impact: isEs ? 'F1-Score 0.88 y 91.4% Accuracy reportados' : 'Reported 0.88 F1-Score & 91.4% Accuracy'
        },
        {
          dimension: isEs ? 'Evaluación estadística' : 'Metric separation',
          before: isEs ? 'Dependencia de una única métrica global' : 'Over-reliance on single accuracy metric',
          after: isEs ? 'Auditoría separada: Accuracy, F1 y ROC-AUC' : 'Separate audit: Accuracy, F1 & ROC-AUC',
          impact: isEs ? '< 4.8% falsos positivos en split de prueba' : '< 4.8% false positives on test split'
        },
        {
          dimension: isEs ? 'Higiene del pipeline' : 'Pipeline hygiene',
          before: isEs ? 'Riesgo de leakage al escalar antes del split' : 'Leakage risk from scaling full dataset',
          after: isEs ? 'Split estratificado + StandardScaler solo en train' : 'Stratified split + train-only StandardScaler',
          impact: isEs ? 'Evaluación limpia sobre dataset GitHub' : 'Unbiased evaluation on GitHub dataset'
        },
        {
          dimension: isEs ? 'Impacto en paradas' : 'Plant downtime impact',
          before: isEs ? 'Sin datos de telemetría IoT en producción' : 'No live production IoT telemetry yet',
          after: isEs ? 'Escenario de alerta preventiva simulado' : 'Simulated preventive alert scenario',
          impact: isEs ? '−22% es estimación potencial (validar en V2)' : '−22% is a potential estimate (validate in V2)'
        }
      ],
      code: {
        filename: 'predictive_maintenance_model.py',
        lang: 'Python (scikit-learn)',
        content,
        rawCode,
        annotations: [
          {
            title: isEs ? 'Split estratificado previo a StandardScaler' : 'Stratified split prior to StandardScaler',
            desc: isEs ? 'Preserva la proporción real (~2%) de fallas entre entrenamiento y prueba, y evita filtrar media/varianza del test hacia el escalador.' : 'Preserves the true ~2% failure ratio across splits and prevents test-set mean/variance leakage into preprocessing.'
          },
          {
            title: isEs ? 'Ponderación balanceada de clases minoritarias' : 'Balanced weighting for minority failure events',
            desc: isEs ? 'Penaliza proporcionalmente los falsos negativos en la clase de falla para evitar la trampa del 98% de Accuracy prediciendo siempre operación normal.' : 'Scales misclassification penalties inversely to class frequency so rare ~2% failures are not ignored by a 98% naive baseline.'
          },
          {
            title: isEs ? 'Separación explícita: Accuracy vs F1 vs ROC-AUC' : 'Explicit separation: Accuracy vs F1 vs ROC-AUC',
            desc: isEs ? 'Reporta 91.4% Accuracy (aciertos globales), 0.88 F1 (Precision/Recall) y ROC-AUC (capacidad de ranking) sobre el dataset de GitHub, dejando −22% como estimación externa.' : 'Outputs 91.4% Accuracy, 0.88 F1, and ROC-AUC on the GitHub analytical dataset while framing −22% downtime strictly as an unmeasured estimate.'
          }
        ]
      },
      lessons: [
        {
          type: 'normal',
          title: isEs ? 'La trampa del 98% de Accuracy y por qué importa ROC-AUC' : 'The 98% Accuracy trap vs F1 and ROC-AUC',
          desc: isEs ? 'Con solo ~2% de fallas, predecir siempre "sin falla" logra 98% de Accuracy con utilidad nula. Medir F1 (0.88), matriz de confusión (<4.8% FPR) y ROC-AUC por separado es indispensable en eventos raros.' : 'At ~2% failure prevalence, predicting "no failure" scores 98% accuracy with zero utility. Auditing F1 (0.88), confusion matrix (<4.8% FPR), and ROC-AUC separately is essential for rare events.'
        },
        {
          type: 'challenge',
          title: isEs ? 'Alcance real: dataset analítico vs planta en vivo' : 'Real scope: analytical dataset vs live plant floor',
          desc: isEs ? 'Un error común es presentar resultados offline como ahorro verificado en fábrica. Este experimento corre sobre un dataset en GitHub sin sensores IoT en producción; el −22% en paradas es solo una estimación potencial.' : 'Offline benchmark metrics cannot be claimed as measured plant savings. This repo uses an analytical GitHub dataset without live IoT streams; −22% downtime remains a potential estimate.'
        },
        {
          type: 'next-step',
          title: isEs ? 'Qué implementaría en una V2 en producción' : 'What I would build in V2 for production',
          desc: isEs ? 'Evaluar modelos basados en árboles (LightGBM/XGBoost) con validación temporal, exponer inferencia en FastAPI conectada a telemetría IoT vía MQTT y medir el impacto real de paradas en piloto.' : 'Benchmark tree ensembles (LightGBM/XGBoost) under time-series validation, serve predictions via FastAPI over live MQTT IoT telemetry, and empirically measure plant downtime.'
        }
      ]
    };
  }

  if (caseId === 'vasmad') {
    const rawCode = isEs
      ? `-- Cálculo dinámico de Punto de Reorden (ROP) y Stock de Seguridad (Nivel Servicio 95%)
WITH Parametros_Logistica AS (
    SELECT
        sku_id,
        AVG(demanda_diaria_unidades) AS d_promedio,
        STDEV(demanda_diaria_unidades) AS d_desv_std,
        AVG(lead_time_dias) AS lt_promedio,
        1.645 AS z_score_95_pct -- Z para nivel de servicio del 95%
    FROM registro_consumo_insumos
    GROUP BY sku_id
)
SELECT
    sku_id,
    ROUND(z_score_95_pct * d_desv_std * SQRT(lt_promedio), 0) AS stock_seguridad,
    ROUND(d_promedio * lt_promedio + (z_score_95_pct * d_desv_std * SQRT(lt_promedio)), 0) AS punto_de_reorden
FROM Parametros_Logistica;`
      : `-- Dynamic Reorder Point (ROP) & Safety Stock Calculation (95% Service Level)
WITH Logistics_Parameters AS (
    SELECT
        sku_id,
        AVG(daily_demand_units) AS avg_demand,
        STDEV(daily_demand_units) AS demand_stddev,
        AVG(lead_time_days) AS avg_lead_time,
        1.645 AS z_score_95_pct -- Z-score for 95% target service level
    FROM material_consumption_log
    GROUP BY sku_id
)
SELECT
    sku_id,
    ROUND(z_score_95_pct * demand_stddev * SQRT(avg_lead_time), 0) AS safety_stock,
    ROUND(avg_demand * avg_lead_time + (z_score_95_pct * demand_stddev * SQRT(avg_lead_time)), 0) AS reorder_point
FROM Logistics_Parameters;`;

    const content = isEs
      ? `<span class="c-comment">-- Cálculo dinámico de Punto de Reorden (ROP) y Stock de Seguridad (Nivel Servicio 95%)</span>
<span class="c-kw">WITH</span> Parametros_Logistica <span class="c-kw">AS</span> (
    <span class="c-kw">SELECT</span>
        sku_id,
        <span class="c-fn">AVG</span>(demanda_diaria_unidades) <span class="c-kw">AS</span> d_promedio,
        <span class="c-fn">STDEV</span>(demanda_diaria_unidades) <span class="c-kw">AS</span> d_desv_std,
        <span class="c-fn">AVG</span>(lead_time_dias) <span class="c-kw">AS</span> lt_promedio,
        <span class="c-num">1.645</span> <span class="c-kw">AS</span> z_score_95_pct <span class="c-comment">-- Z para nivel de servicio del 95%</span>
    <span class="c-kw">FROM</span> registro_consumo_insumos
    <span class="c-kw">GROUP BY</span> sku_id
)
<span class="c-kw">SELECT</span>
    sku_id,
    <span class="c-fn">ROUND</span>(z_score_95_pct * d_desv_std * <span class="c-fn">SQRT</span>(lt_promedio), <span class="c-num">0</span>) <span class="c-kw">AS</span> stock_seguridad,
    <span class="c-fn">ROUND</span>(d_promedio * lt_promedio + (z_score_95_pct * d_desv_std * <span class="c-fn">SQRT</span>(lt_promedio)), <span class="c-num">0</span>) <span class="c-kw">AS</span> punto_de_reorden
<span class="c-kw">FROM</span> Parametros_Logistica;`
      : `<span class="c-comment">-- Dynamic Reorder Point (ROP) &amp; Safety Stock Calculation (95% Service Level)</span>
<span class="c-kw">WITH</span> Logistics_Parameters <span class="c-kw">AS</span> (
    <span class="c-kw">SELECT</span>
        sku_id,
        <span class="c-fn">AVG</span>(daily_demand_units) <span class="c-kw">AS</span> avg_demand,
        <span class="c-fn">STDEV</span>(daily_demand_units) <span class="c-kw">AS</span> demand_stddev,
        <span class="c-fn">AVG</span>(lead_time_days) <span class="c-kw">AS</span> avg_lead_time,
        <span class="c-num">1.645</span> <span class="c-kw">AS</span> z_score_95_pct <span class="c-comment">-- Z-score for 95% target service level</span>
    <span class="c-kw">FROM</span> material_consumption_log
    <span class="c-kw">GROUP BY</span> sku_id
)
<span class="c-kw">SELECT</span>
    sku_id,
    <span class="c-fn">ROUND</span>(z_score_95_pct * demand_stddev * <span class="c-fn">SQRT</span>(avg_lead_time), <span class="c-num">0</span>) <span class="c-kw">AS</span> safety_stock,
    <span class="c-fn">ROUND</span>(avg_demand * avg_lead_time + (z_score_95_pct * demand_stddev * <span class="c-fn">SQRT</span>(avg_lead_time)), <span class="c-num">0</span>) <span class="c-kw">AS</span> reorder_point
<span class="c-kw">FROM</span> Logistics_Parameters;`;

    return {
      kpis: [
        {
          title: isEs ? 'Costos desabastecimiento' : 'Stockout costs',
          val: '−15%',
          sub: isEs ? 'Modelo MRP/ROP (nivel servicio 95%)' : 'MRP/ROP model (95% service level)',
          fill: '15%',
          highlight: true,
          kind: 'reported'
        },
        {
          title: isEs ? 'Tiempo de descarga' : 'Unloading time',
          val: '−30%',
          sub: isEs ? 'Recepción 5S + flujo Power Automate' : '5S receiving + Power Automate POs',
          fill: '30%',
          highlight: true,
          kind: 'reported'
        },
        {
          title: isEs ? 'Rotación de inventario' : 'Inventory turnover',
          val: '+25%',
          sub: isEs ? 'En SKUs de alta criticidad' : 'On high-criticality SKUs',
          fill: '25%',
          kind: 'reported'
        },
        {
          title: isEs ? 'Espacio útil almacén' : 'Usable floor space',
          val: '+18%',
          sub: isEs ? 'Zonificación visual y slotting 5S' : '5S visual zoning & slotting',
          fill: '18%',
          kind: 'reported'
        }
      ],
      comparison: [
        {
          dimension: isEs ? 'Política de reposición' : 'Replenishment policy',
          before: isEs ? 'Pedidos por intuición sin punto fijo' : 'Intuition-driven buying without ROP',
          after: isEs ? 'Cálculo MRP/ROP (z=1.645) + Power Automate' : 'MRP/ROP model (z=1.645) + Power Automate',
          impact: isEs ? '−15% costos por desabastecimiento' : '−15% stockout costs'
        },
        {
          dimension: isEs ? 'Patio y descarga' : 'Receiving bay & unloading',
          before: isEs ? 'Cuellos de botella y espera de proveedores' : 'Unloading bottlenecks & supplier delays',
          after: isEs ? 'Flujo BPMN TO-BE en Bizagi + patio 5S' : 'Bizagi TO-BE workflow + 5S bay layout',
          impact: isEs ? '−30% tiempo de descarga reportado' : '−30% reported unloading time'
        },
        {
          dimension: isEs ? 'Rotación y capacidad física' : 'Turnover & physical space',
          before: isEs ? 'Pasillos obstruidos y sobre-stock selectivo' : 'Blocked aisles and uneven SKU turns',
          after: isEs ? 'Slotting ABC, señalización visual y MRP' : 'ABC slotting, visual tags & MRP control',
          impact: isEs ? '+25% rotación y +18% espacio útil' : '+25% turnover & +18% usable space'
        }
      ],
      code: {
        filename: 'mrp_reorder_point_calculations.sql',
        lang: 'SQL / Supply Chain',
        content,
        rawCode,
        annotations: [
          {
            title: isEs ? 'Stock de seguridad estocástico (95% servicio)' : 'Stochastic safety stock (95% service level)',
            desc: isEs ? 'Usa z = 1.645 sobre la desviación estándar de demanda escalada por sqrt(lead_time) para absorber picos sin inflar capital inmovilizado.' : 'Applies z = 1.645 over demand standard deviation scaled by sqrt(lead_time) to absorb demand spikes without over-buffering capital.'
          },
          {
            title: isEs ? 'CTE legible para auditoría de planeamiento' : 'Readable CTE for planning auditability',
            desc: isEs ? 'Separar la agregación de parámetros históricos de la fórmula final de ROP facilita revisar outliers de demanda o cambios de lead time.' : 'Separating historical parameter aggregation from the final ROP formula makes it easy to inspect demand outliers and supplier lead-time shifts.'
          },
          {
            title: isEs ? 'Puente directo con Bizagi TO-BE y Power Automate' : 'Direct bridge to Bizagi TO-BE & Power Automate',
            desc: isEs ? 'El umbral resultante alimenta la compuerta de decisión de compras: cuando el stock disponible cae debajo del ROP se dispara la solicitud automatizada.' : 'The resulting threshold drives the purchasing decision gate: dropping below ROP automatically triggers a Power Automate purchase request.'
          }
        ]
      },
      lessons: [
        {
          type: 'normal',
          title: isEs ? 'La disciplina 5S habilita al modelo matemático MRP' : 'Physical 5S enables mathematical MRP models',
          desc: isEs ? 'Un cálculo de Punto de Reorden fracasa si el inventario físico está desordenado y genera falsos quiebres. Estandarizar ubicaciones con 5S (+18% espacio útil) fue clave para que el MRP (+25% rotación) funcionara.' : 'Reorder Point math breaks down if physical warehouse locations are disorganized and trigger phantom stockouts. Applying 5S first (+18% usable space) made MRP gains (+25% turnover) reliable.'
        },
        {
          type: 'challenge',
          title: isEs ? 'Adopción por parte de compradores tradicionales' : 'Adoption friction with intuition-based buyers',
          desc: isEs ? 'Reemplazar pedidos empíricos generó resistencia inicial. En lugar de imponer una caja negra, empaqueté la lógica ROP en tableros simples con desglose transparente de demanda y lead time.' : 'Replacing intuition-driven buying faced early skepticism. Rather than imposing a black box, packaging ROP recommendations transparently with visible demand and lead-time inputs built gradual trust.'
        },
        {
          type: 'next-step',
          title: isEs ? 'Qué integraría en una V2' : 'What I would build in V2',
          desc: isEs ? 'Conectar la consulta MRP con webhooks del ERP para recalcular el Z-score dinámicamente según estacionalidad ABC y emitir órdenes pre-aprobadas por umbral.' : 'Connect the MRP query directly to ERP webhooks to adjust target service levels dynamically by ABC seasonality and auto-dispatch pre-approved POs.'
        }
      ]
    };
  }

  // COSMOS ATLAS (grounded strictly in src/vendor/cosmos-engine.js)
  const rawCode = isEs
    ? `// Ephemeris J2000 UTC & Singleton WebGL (src/vendor/cosmos-engine.js)
const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);

function calculatePlanetAngle(bodyData, timeMs) {
  if (!bodyData.orbitPeriodDays || bodyData.orbitPeriodDays === 0) return 0;
  const daysSinceEpoch = (timeMs - J2000_MS) / (1000 * 60 * 60 * 24);
  const meanAnomaly = (daysSinceEpoch / bodyData.orbitPeriodDays) * 2 * Math.PI;
  return meanAnomaly % (2 * Math.PI);
}

// Renderer de alto rendimiento: PixelRatio <= 1.75 y ACESFilmic
renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;`
    : `// J2000 UTC Ephemeris & WebGL Singleton (src/vendor/cosmos-engine.js)
const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);

function calculatePlanetAngle(bodyData, timeMs) {
  if (!bodyData.orbitPeriodDays || bodyData.orbitPeriodDays === 0) return 0;
  const daysSinceEpoch = (timeMs - J2000_MS) / (1000 * 60 * 60 * 24);
  const meanAnomaly = (daysSinceEpoch / bodyData.orbitPeriodDays) * 2 * Math.PI;
  return meanAnomaly % (2 * Math.PI);
}

// High-performance renderer: PixelRatio <= 1.75 & ACESFilmic
renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;`;

  const content = isEs
    ? `<span class="c-comment">// Ephemeris J2000 UTC &amp; Singleton WebGL (src/vendor/cosmos-engine.js)</span>
<span class="c-kw">const</span> J2000_MS = Date.<span class="c-fn">UTC</span>(<span class="c-num">2000</span>, <span class="c-num">0</span>, <span class="c-num">1</span>, <span class="c-num">12</span>, <span class="c-num">0</span>, <span class="c-num">0</span>);

<span class="c-kw">function</span> <span class="c-fn">calculatePlanetAngle</span>(bodyData, timeMs) {
  <span class="c-kw">if</span> (!bodyData.orbitPeriodDays || bodyData.orbitPeriodDays === <span class="c-num">0</span>) <span class="c-kw">return</span> <span class="c-num">0</span>;
  <span class="c-kw">const</span> daysSinceEpoch = (timeMs - J2000_MS) / (<span class="c-num">1000</span> * <span class="c-num">60</span> * <span class="c-num">60</span> * <span class="c-num">24</span>);
  <span class="c-kw">const</span> meanAnomaly = (daysSinceEpoch / bodyData.orbitPeriodDays) * <span class="c-num">2</span> * Math.PI;
  <span class="c-kw">return</span> meanAnomaly % (<span class="c-num">2</span> * Math.PI);
}

<span class="c-comment">// Renderer de alto rendimiento: PixelRatio &lt;= 1.75 y ACESFilmic</span>
renderer = <span class="c-kw">new</span> THREE.<span class="c-fn">WebGLRenderer</span>({ antialias: <span class="c-kw">true</span>, alpha: <span class="c-kw">false</span>, powerPreference: <span class="c-str">'high-performance'</span> });
renderer.<span class="c-fn">setPixelRatio</span>(Math.<span class="c-fn">min</span>(window.devicePixelRatio, <span class="c-num">1.75</span>));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = <span class="c-num">1.12</span>;`
    : `<span class="c-comment">// J2000 UTC Ephemeris &amp; WebGL Singleton (src/vendor/cosmos-engine.js)</span>
<span class="c-kw">const</span> J2000_MS = Date.<span class="c-fn">UTC</span>(<span class="c-num">2000</span>, <span class="c-num">0</span>, <span class="c-num">1</span>, <span class="c-num">12</span>, <span class="c-num">0</span>, <span class="c-num">0</span>);

<span class="c-kw">function</span> <span class="c-fn">calculatePlanetAngle</span>(bodyData, timeMs) {
  <span class="c-kw">if</span> (!bodyData.orbitPeriodDays || bodyData.orbitPeriodDays === <span class="c-num">0</span>) <span class="c-kw">return</span> <span class="c-num">0</span>;
  <span class="c-kw">const</span> daysSinceEpoch = (timeMs - J2000_MS) / (<span class="c-num">1000</span> * <span class="c-num">60</span> * <span class="c-num">60</span> * <span class="c-num">24</span>);
  <span class="c-kw">const</span> meanAnomaly = (daysSinceEpoch / bodyData.orbitPeriodDays) * <span class="c-num">2</span> * Math.PI;
  <span class="c-kw">return</span> meanAnomaly % (<span class="c-num">2</span> * Math.PI);
}

<span class="c-comment">// High-performance renderer: PixelRatio &lt;= 1.75 &amp; ACESFilmic</span>
renderer = <span class="c-kw">new</span> THREE.<span class="c-fn">WebGLRenderer</span>({ antialias: <span class="c-kw">true</span>, alpha: <span class="c-kw">false</span>, powerPreference: <span class="c-str">'high-performance'</span> });
renderer.<span class="c-fn">setPixelRatio</span>(Math.<span class="c-fn">min</span>(window.devicePixelRatio, <span class="c-num">1.75</span>));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = <span class="c-num">1.12</span>;`;

  return {
    kpis: [
      {
        title: isEs ? 'Cuerpos celestes' : 'Celestial bodies',
        val: '10',
        sub: isEs ? 'Sol, 8 planetas y Luna en CELESTIAL_BODIES' : 'Sun, 8 planets & Moon in CELESTIAL_BODIES',
        highlight: true,
        kind: 'architecture'
      },
      {
        title: isEs ? 'Meta de rendimiento' : 'Frame-rate target',
        val: '60 FPS',
        sub: isEs ? 'WebGL Singleton + clamp dt ≤ 0.1 s' : 'WebGL Singleton + dt clamp ≤ 0.1 s',
        highlight: true,
        kind: 'architecture'
      },
      {
        title: isEs ? 'Motor de efemérides' : 'Ephemeris reference',
        val: 'J2000 UTC',
        sub: isEs ? '4 modos: tiempo real, 1d/s, 1a/10s, pausa' : '4 modes: realtime, 1d/s, 1y/10s, pause',
        kind: 'architecture'
      },
      {
        title: isEs ? 'Límite PixelRatio' : 'PixelRatio cap',
        val: '≤ 1.75x',
        sub: isEs ? 'ACESFilmic + streaming lo → mid' : 'ACESFilmic + lo → mid streaming',
        kind: 'architecture'
      }
    ],
    comparison: [
      {
        dimension: isEs ? 'Ciclo de vida WebGL' : 'WebGL lifecycle',
        before: isEs ? 'Reconstruir renderer y shaders al reabrir' : 'Rebuild renderer & shaders on each open',
        after: isEs ? 'Singleton persistente con pause() / resume()' : 'Persistent Singleton with pause() / resume()',
        impact: isEs ? 'Reapertura sin recompilación de shaders' : 'Zero shader-recompile lag on reopen'
      },
      {
        dimension: isEs ? 'Carga de texturas .webp' : '.webp texture loading',
        before: isEs ? 'Esperar mapas pesados antes del render' : 'Block first frame until large textures load',
        after: isEs ? 'Color base instantáneo + streaming lo → mid' : 'Immediate base colors + lo → mid streaming',
        impact: isEs ? 'Escena interactiva desde el primer cuadro' : 'Interactive scene from frame one'
      },
      {
        dimension: isEs ? 'Cálculo orbital' : 'Orbital positioning',
        before: isEs ? 'Incrementos acumulados propensos a deriva' : 'Cumulative frame increments prone to drift',
        after: isEs ? 'Anomalía media exacta desde época J2000 UTC' : 'Deterministic mean anomaly from J2000 UTC',
        impact: isEs ? 'Coherencia en 4 modos y órbita Tierra-Luna' : 'Consistent across 4 modes & Earth-Moon'
      },
      {
        dimension: isEs ? 'Selección y presupuesto GPU' : 'Selection & GPU budget',
        before: isEs ? 'DPR nativo sin techo y cámara rígida' : 'Uncapped DPR and rigid camera jumps',
        after: isEs ? 'Raycaster + OrbitControls + pixelRatio ≤ 1.75' : 'Raycaster + OrbitControls + pixelRatio ≤ 1.75',
        impact: isEs ? 'Seguimiento suave (lerp 0.08) hacia 60 FPS' : 'Smooth tracking (lerp 0.08) toward 60 FPS'
      }
    ],
    code: {
      filename: 'cosmos-engine.js',
      lang: 'JavaScript / Three.js',
      content,
      rawCode,
      annotations: [
        {
          title: isEs ? 'Efemérides deterministas desde J2000 UTC' : 'Deterministic ephemeris from J2000 UTC',
          desc: isEs ? 'calculatePlanetAngle() calcula la posición orbital directamente en función del tiempo UTC transcurrido desde el 1 de enero de 2000 12:00 UTC, evitando deriva numérica entre modos.' : 'calculatePlanetAngle() computes orbital angles purely as a function of UTC milliseconds elapsed since Jan 1, 2000 12:00 UTC, preventing accumulation drift.'
        },
        {
          title: isEs ? 'Presupuesto GPU acotado con pixelRatio <= 1.75' : 'Bounded GPU load via pixelRatio <= 1.75',
          desc: isEs ? 'Limitar el DPR en pantallas Retina/4K reduce drásticamente el fill-rate de fragmentos mientras ACESFilmicToneMapping conserva el rango dinámico del brillo solar.' : 'Capping DPR on Retina/4K screens curbs fragment fill-rate overhead while ACESFilmicToneMapping preserves solar glow and planetary contrast.'
        },
        {
          title: isEs ? 'Streaming progresivo y Singleton sin fuga' : 'Progressive streaming & leak-free Singleton',
          desc: isEs ? 'La bandera isInitialized reutiliza la misma escena, geometrías y OrbitControls en #cosmosModal; las texturas .webp (lo → mid) se suben a GPU de forma asíncrona.' : 'The isInitialized guard reuses the same Three.js scene, meshes, and OrbitControls across #cosmosModal sessions while streaming .webp textures asynchronously.'
        }
      ]
    },
    lessons: [
      {
        type: 'normal',
        title: isEs ? 'Singleton WebGL frente a destruir contextos' : 'WebGL Singleton vs recreating contexts',
        desc: isEs ? 'Cerrar un modal 3D destruyendo el WebGLRenderer obliga a recompilar shaders y liberar/reasignar buffers GPU cada vez. Pausar el loop requestAnimationFrame con pause() mantiene el estado listo al instante.' : 'Tearing down a WebGLRenderer on modal close forces shader recompilation and buffer reallocation on every reopen. Halting requestAnimationFrame via pause() keeps the scene warm with zero rebuild delay.'
      },
      {
        type: 'challenge',
        title: isEs ? 'Balance entre escala astronómica e inspección visual' : 'Balancing astronomical scale vs visual inspection',
        desc: isEs ? 'Las distancias y radios reales del sistema solar harían invisibles a los planetas rocosos frente al Sol. Se escalaron radios y semiejes para legibilidad conservando los períodos orbitales reales en días terrestres.' : 'True solar-system ratios would shrink rocky planets to sub-pixel dots. Visual radii and orbital distances were scaled for inspection clarity while keeping real orbital periods in Earth days.'
      },
      {
        type: 'next-step',
        title: isEs ? 'Qué añadiría en una V2 astronómica' : 'What I would add in an astronomical V2',
        desc: isEs ? 'Incorporar excentricidad e inclinación orbital Kepleriana por planeta, textura de anillos en alta resolución bajo demanda (tier hi) y proyección de trayectorias para fechas futuras.' : 'Add per-planet Keplerian eccentricity and orbital inclination, on-demand high-tier planetary maps on camera zoom, and forward trajectory markers for future UTC dates.'
      }
    ]
  };
}

function normalizeStarCaseId(caseId) {
  const normalized = String(caseId || '').trim().toLowerCase();
  if (normalized === '1' || normalized === 'primax') return 'primax';
  if (normalized === '2' || normalized === 'etl' || normalized === 'pipeline' || normalized === 'logistics_etl') return 'etl';
  if (normalized === '3' || normalized === 'ml' || normalized === 'machine') return 'ml';
  if (normalized === '4' || normalized === 'vasmad' || normalized === 'logistics') return 'vasmad';
  if (normalized === '5' || normalized === 'cosmos' || normalized === 'solar' || normalized === 'atlas' || normalized === '3d') return 'cosmos';
  return 'primax';
}

function normalizeStarTab(tabId) {
  const t = String(tabId || '').trim().toLowerCase();
  if (t === 'results' || t === 'kpis') return 'kpis';
  if (t === 'action' || t === 'code') return 'code';
  if (t === 'arch' || t === 'lessons') return 'lessons';
  if (t === 'bpmn') return 'bpmn';
  return 'context';
}

function renderStarCaseContent(caseId, activeTab = 'context') {
  const validCase = normalizeStarCaseId(caseId);
  const currentTab = normalizeStarTab(activeTab);
  const dict = CASE_DETAILS[lang] || CASE_DETAILS.es;
  const data = dict[validCase] || dict.primax;
  if (!data) return '';

  const deliv = getCaseDeliverablesData(validCase, lang);
  const isEs = lang === 'es';
  const labels = T[lang].starLabels;

  const getTabLabels = (cId, es) => {
    switch (cId) {
      case 'primax':
        return {
          context: es ? 'Contexto &amp; STAR' : 'Context &amp; STAR',
          bpmn: es ? 'Flujo del Proceso (BPMN)' : 'Process Flow (BPMN)',
          kpis: es ? 'Dashboard &amp; KPIs' : 'Dashboard &amp; KPIs',
          code: es ? 'Código &amp; DAX' : 'Code &amp; DAX',
          lessons: es ? 'Lecciones de Campo' : 'Field Lessons'
        };
      case 'etl':
        return {
          context: es ? 'Contexto &amp; STAR' : 'Context &amp; STAR',
          bpmn: es ? 'Arquitectura ETL' : 'ETL Architecture',
          kpis: es ? 'Métricas &amp; Volumen' : 'Metrics &amp; Volume',
          code: es ? 'Pipeline Python' : 'Python Pipeline',
          lessons: es ? 'Lecciones Técnicas' : 'Technical Lessons'
        };
      case 'ml':
        return {
          context: es ? 'Contexto &amp; STAR' : 'Context &amp; STAR',
          bpmn: es ? 'Flujo del Pipeline ML' : 'ML Pipeline Flow',
          kpis: es ? 'Métricas &amp; Evaluación' : 'Metrics &amp; Evaluation',
          code: es ? 'Código Python' : 'Python Code',
          lessons: es ? 'Lecciones Técnicas' : 'Technical Lessons'
        };
      case 'vasmad':
        return {
          context: es ? 'Contexto &amp; STAR' : 'Context &amp; STAR',
          bpmn: es ? 'Flujo BPMN (Bizagi)' : 'BPMN Flow (Bizagi)',
          kpis: es ? 'Impacto &amp; KPIs' : 'Impact &amp; KPIs',
          code: es ? 'Consultas SQL (MRP)' : 'SQL Queries (MRP)',
          lessons: es ? 'Lecciones de Campo' : 'Field Lessons'
        };
      case 'cosmos':
        return {
          context: es ? 'Contexto &amp; STAR' : 'Context &amp; STAR',
          bpmn: es ? 'Arquitectura 3D' : '3D Architecture',
          kpis: es ? 'Métricas &amp; Motor' : 'Metrics &amp; Engine',
          code: es ? 'Motor Three.js' : 'Three.js Engine',
          lessons: es ? 'Lecciones WebGL' : 'WebGL Lessons'
        };
      default:
        return {
          context: es ? 'Contexto &amp; STAR' : 'Context &amp; STAR',
          bpmn: es ? 'Flujo del Proceso' : 'Process Flow',
          kpis: es ? 'Dashboard &amp; KPIs' : 'Dashboard &amp; KPIs',
          code: es ? 'Código &amp; Script' : 'Code &amp; Script',
          lessons: es ? 'Lecciones Aprendidas' : 'Lessons Learned'
        };
    }
  };
  const tabLabels = getTabLabels(validCase, isEs);

  const tabs = [
    { id: 'context', starTab: 'context', num: '01', label: tabLabels.context },
    { id: 'bpmn', starTab: 'bpmn', num: '02', label: tabLabels.bpmn },
    { id: 'kpis', starTab: 'results', num: '03', label: tabLabels.kpis },
    { id: 'code', starTab: 'action', num: '04', label: tabLabels.code },
    { id: 'lessons', starTab: 'arch', num: '05', label: tabLabels.lessons }
  ];

  const getEvidenceBadgeLabel = (kind) => {
    const map = {
      measured: labels.badgeMeasured,
      verified: labels.badgeVerified,
      reported: labels.badgeReported,
      estimated: labels.badgeEstimated,
      architecture: labels.badgeArchitecture
    };
    return map[kind] || labels.badgeReported;
  };

  const getLessonBadgeLabel = (type) => {
    if (type === 'challenge') return labels.lessonChallenge;
    if (type === 'next-step') return labels.lessonNext;
    return labels.lessonInsight;
  };

  let paneHtml = '';

  if (currentTab === 'bpmn') {
    const meta = getBpmnMeta(validCase, isEs);
    const phases = getBpmnPhases(validCase, isEs);
    const exceptionLabel = validCase === 'ml'
      ? (isEs ? 'Simulación / Estimación V2' : 'Simulation / V2 Estimate')
      : (isEs ? 'Excepción / Reenvío SLA' : 'Exception / SLA Resubmission');

    paneHtml = `
      <div class="case-tab-pane">
        <div class="bpmn-diagram-wrap">
          <div class="bpmn-header-bar">
            <div class="bpmn-title-group">
              <span class="bpmn-tag">${escapeHtml(meta.tag)}</span>
              <span class="bpmn-spec-pill">${escapeHtml(meta.specPill)}</span>
            </div>
            <div class="bpmn-header-badges">
              <span class="bpmn-badge">${escapeHtml(meta.badge)}</span>
              <span class="bpmn-badge-sub">${escapeHtml(meta.badgeSub)}</span>
            </div>
          </div>
          <div class="bpmn-canvas-container">
            ${getBpmnSvg(validCase, isEs)}
          </div>
          <div class="bpmn-legend">
            <div class="bpmn-legend-item"><span class="bpmn-legend-box" style="background:var(--accent); box-shadow:0 0 6px var(--accent);"></span> <span>${isEs ? 'Punto Clave / Automatización' : 'Key Milestone / Automation'}</span></div>
            <div class="bpmn-legend-item"><span class="bpmn-legend-box" style="background:var(--panel2); border:1px solid var(--line);"></span> <span>${isEs ? 'Tarea Operativa Estándar' : 'Standard Operational Task'}</span></div>
            ${meta.hasException ? `<div class="bpmn-legend-item"><span class="bpmn-legend-box" style="background:var(--rose); box-shadow:0 0 6px var(--rose);"></span> <span>${escapeHtml(exceptionLabel)}</span></div>` : ''}
            ${meta.hasException ? `<div class="bpmn-legend-item"><span class="bpmn-legend-box bpmn-legend-diamond"></span> <span>${isEs ? 'Compuerta de Decisión XOR' : 'XOR Decision Gateway'}</span></div>` : ''}
          </div>
        </div>

        <div class="bpmn-phases-grid">
          ${phases.map((ph, idx) => `
            <div class="bpmn-phase-card bpmn-phase-${idx + 1}">
              <div class="bpmn-phase-header">
                <span class="bpmn-phase-num">${escapeHtml(labels.phasePrefix)} 0${idx + 1}</span>
                <span class="bpmn-phase-lane">${escapeHtml(ph.lane)}</span>
              </div>
              <h5 class="bpmn-phase-title">${escapeHtml(ph.title)}</h5>
              <p class="bpmn-phase-desc">${escapeHtml(ph.desc)}</p>
              <div class="bpmn-phase-meta">
                ${ph.chips.map(c => `<span class="bpmn-meta-chip"><span class="chip-dot"></span>${escapeHtml(c)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (currentTab === 'kpis') {
    const compareRows = (deliv && deliv.comparison) || [];
    paneHtml = `
      <div class="case-tab-pane">
        <p class="star-section-caption">${escapeHtml(labels.metrics)}</p>
        <div class="kpi-dashboard-grid">
          ${deliv.kpis.map(k => `
            <div class="kpi-card">
              <div class="kpi-card-top">
                <p class="kpi-metric-title">${escapeHtml(k.title)}</p>
                <span class="star-kpi-badge badge-${escapeHtml(k.kind || 'reported')}">${escapeHtml(getEvidenceBadgeLabel(k.kind))}</span>
              </div>
              <h4 class="kpi-metric-num ${k.highlight ? 'highlight' : ''}">${escapeHtml(k.val)}</h4>
              ${k.fill ? `<div class="kpi-progress-track"><div class="kpi-progress-fill" style="width:${escapeHtml(k.fill)};"></div></div>` : ''}
              <p class="kpi-metric-sub">${escapeHtml(k.sub)}</p>
            </div>
          `).join('')}
        </div>
        ${compareRows.length ? `
          <div class="star-compare-wrap">
            <p class="star-section-caption">${escapeHtml(labels.beforeAfterTitle)}</p>
            <div class="star-compare-table-wrap">
              <table class="star-compare-table">
                <thead>
                  <tr>
                    <th scope="col">${escapeHtml(labels.colDimension)}</th>
                    <th scope="col">${escapeHtml(labels.colBefore)}</th>
                    <th scope="col">${escapeHtml(labels.colAfter)}</th>
                    <th scope="col">${escapeHtml(labels.colImpact)}</th>
                  </tr>
                </thead>
                <tbody>
                  ${compareRows.map(row => `
                    <tr>
                      <td data-label="${escapeHtml(labels.colDimension)}">${escapeHtml(row.dimension)}</td>
                      <td data-label="${escapeHtml(labels.colBefore)}">${escapeHtml(row.before)}</td>
                      <td data-label="${escapeHtml(labels.colAfter)}">${escapeHtml(row.after)}</td>
                      <td data-label="${escapeHtml(labels.colImpact)}">${escapeHtml(row.impact)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  } else if (currentTab === 'code') {
    const annotations = (deliv && deliv.code && deliv.code.annotations) || [];
    paneHtml = `
      <div class="case-tab-pane">
        <p class="star-code-note">${escapeHtml(labels.codeNote)}</p>
        <div class="code-snippet-box">
          <div class="code-header">
            <span class="code-filename">${escapeHtml(deliv.code.filename)}</span>
            <div class="code-header-actions">
              <span class="code-lang-pill">${escapeHtml(deliv.code.lang)}</span>
              <button type="button" class="code-copy-btn" data-copy-case-code="${escapeHtml(validCase)}">${escapeHtml(labels.copyCode)}</button>
            </div>
          </div>
          <pre class="code-body"><code>${deliv.code.content}</code></pre>
        </div>
        ${annotations.length ? `
          <div class="code-annotations">
            <p class="star-section-caption">${escapeHtml(labels.codeTakeaways)}</p>
            <div class="code-annotations-grid">
              ${annotations.map((ann, idx) => `
                <div class="code-annotation-card">
                  <span class="code-ann-num">0${idx + 1}</span>
                  <h5 class="code-ann-title">${escapeHtml(ann.title)}</h5>
                  <p class="code-ann-desc">${escapeHtml(ann.desc)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  } else if (currentTab === 'lessons') {
    paneHtml = `
      <div class="case-tab-pane">
        <div class="field-notes-box">
          ${deliv.lessons.map(l => `
            <div class="field-note-item ${escapeHtml(l.type || 'normal')}">
              <span class="field-note-badge">${escapeHtml(getLessonBadgeLabel(l.type))}</span>
              <h5 class="field-note-title">${escapeHtml(l.title)}</h5>
              <p class="field-note-desc">${escapeHtml(l.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    const sLabel = isEs ? 'Situación / Contexto' : 'Situation / Context';
    const tLabel = isEs ? 'Tarea / Objetivo' : 'Task / Objective';
    const aLabel = isEs ? 'Acción / Solución' : 'Action / Solution';
    const rLabel = isEs ? 'Resultado / Impacto' : 'Result / Impact';

    const sCorner = isEs ? '// CONTEXTO AS-IS' : '// AS-IS CONTEXT';
    const tCorner = isEs ? '// OBJETIVO CLAVE' : '// KEY TARGET';
    const aCorner = isEs ? '// IMPLEMENTACIÓN' : '// EXECUTION & TOOLS';
    const rCorner = isEs ? '// RESULTADO & ALCANCE' : '// OUTCOME & SCOPE';

    const kpiStripHtml = (deliv && deliv.kpis && deliv.kpis.length) ? `
      <div class="star-kpi-strip" aria-label="${isEs ? 'Métricas clave del proyecto' : 'Project key metrics'}">
        ${deliv.kpis.map(k => `
          <div class="star-kpi-chip ${k.highlight ? 'highlight' : ''}">
            <div class="star-kpi-chip-header">
              <span class="star-kpi-chip-title">${escapeHtml(k.title)}</span>
              <span class="star-kpi-chip-dot"></span>
            </div>
            <div class="star-kpi-chip-val">${escapeHtml(k.val)}</div>
            ${k.fill ? `<div class="star-kpi-chip-progress"><div class="star-kpi-chip-fill" style="width:${escapeHtml(k.fill)};"></div></div>` : ''}
            <div class="star-kpi-chip-sub">${escapeHtml(k.sub)}</div>
            <span class="star-kpi-badge badge-${escapeHtml(k.kind || 'reported')}">${escapeHtml(getEvidenceBadgeLabel(k.kind))}</span>
          </div>
        `).join('')}
      </div>
    ` : '';

    const renderPoints = (points) => {
      if (!points || !points.length) return '';
      return `
        <ul class="star-card-bullets">
          ${points.map(pt => `<li><span class="bullet-ico" aria-hidden="true">›</span><span>${escapeHtml(pt)}</span></li>`).join('')}
        </ul>
      `;
    };

    const renderBadges = (badges) => {
      if (!badges || !badges.length) return '';
      return `
        <div class="star-card-badges">
          ${badges.map(b => `<span class="star-pill-badge"><span class="pill-check">✓</span> ${escapeHtml(b)}</span>`).join('')}
        </div>
      `;
    };

    paneHtml = `
      <div class="case-tab-pane">
        ${kpiStripHtml}
        <div class="star-grid">
          <div class="star-card star-card-s">
            <div class="star-card-header">
              <h4 class="star-label"><span>S</span> ${sLabel}</h4>
              <span class="star-corner-tag">${sCorner}</span>
            </div>
            <p class="star-card-desc">${escapeHtml(data.situation)}</p>
            ${renderPoints(data.situationPoints)}
          </div>

          <div class="star-card star-card-t">
            <div class="star-card-header">
              <h4 class="star-label"><span>T</span> ${tLabel}</h4>
              <span class="star-corner-tag">${tCorner}</span>
            </div>
            <p class="star-card-desc">${escapeHtml(data.task)}</p>
            ${renderPoints(data.taskPoints)}
          </div>

          <div class="star-card star-card-a">
            <div class="star-card-header">
              <h4 class="star-label"><span>A</span> ${aLabel}</h4>
              <span class="star-corner-tag">${aCorner}</span>
            </div>
            <p class="star-card-desc">${escapeHtml(data.action)}</p>
            ${renderPoints(data.actionPoints)}
          </div>

          <div class="star-card star-card-r">
            <div class="star-card-header">
              <h4 class="star-label"><span>R</span> ${rLabel}</h4>
              <span class="star-corner-tag highlight">${rCorner}</span>
            </div>
            <p class="star-card-desc"><strong>${escapeHtml(data.result)}</strong></p>
            ${renderPoints(data.resultPoints)}
            ${renderBadges(data.resultBadges)}
          </div>
        </div>
      </div>
    `;
  }

  const switcherNames = {
    primax: 'PRIMAX',
    etl: 'ETL',
    ml: 'ML',
    vasmad: 'VASMAD',
    cosmos: 'Cosmic Atlas'
  };

  const switcherHtml = `
    <div class="star-case-switcher" role="navigation" aria-label="${escapeHtml(labels.switcherLabel)}">
      <div class="star-case-pills">
        ${STAR_CASE_ORDER.map((id, idx) => {
          const isCurrent = id === validCase;
          const numLabel = '0' + (idx + 1);
          const shortName = switcherNames[id] || id.toUpperCase();
          return `<button type="button" class="star-case-pill${isCurrent ? ' active' : ''}" data-switch-case="${id}" aria-pressed="${isCurrent ? 'true' : 'false'}"${isCurrent ? ' aria-current="true"' : ''}><span class="star-case-num">${numLabel}</span><span class="star-case-name">${escapeHtml(shortName)}</span></button>`;
        }).join('')}
      </div>
      <div class="star-case-arrows">
        <button type="button" class="star-nav-arrow" data-switch-case="prev" aria-label="${escapeHtml(labels.prevCase)}" title="${escapeHtml(labels.prevCase)}">← ${escapeHtml(labels.prevCase)}</button>
        <button type="button" class="star-nav-arrow" data-switch-case="next" aria-label="${escapeHtml(labels.nextCase)}" title="${escapeHtml(labels.nextCase)}">${escapeHtml(labels.nextCase)} →</button>
      </div>
    </div>
  `;

  const evidenceActions = [
    data.repository ? `<a class="text-link" href="${escapeHtml(data.repository)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.repository)} <span aria-hidden="true">↗</span></a>` : '',
    data.secondaryLink ? `<a class="text-link" href="${escapeHtml(data.secondaryLink)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.linkedinPost)} <span aria-hidden="true">↗</span></a>` : '',
    data.demoAction === 'cosmos' ? `<button type="button" class="text-link star-demo-btn" data-launch-cosmos>${escapeHtml(labels.launchDemo)} <span aria-hidden="true">↗</span></button>` : ''
  ].filter(Boolean).join('');

  return `
    <div class="star-modal-content" data-active-case="${validCase}">
      ${switcherHtml}
      <div class="star-modal-header">
        <p class="star-kicker">${escapeHtml(data.kicker)}</p>
        <h3 class="star-title" id="starCaseTitle">${escapeHtml(data.title)}</h3>
        <p class="star-subtitle" id="starCaseSubtitle">${escapeHtml(data.subtitle)}</p>
      </div>
      <dl class="star-overview" aria-label="${escapeHtml(labels.summary)}">
        <div><dt>${escapeHtml(labels.role)}</dt><dd>${escapeHtml(data.role)}</dd></div>
        <div><dt>${escapeHtml(labels.scope)}</dt><dd>${escapeHtml(data.scope)}</dd></div>
        <div><dt>${escapeHtml(labels.caseType)}</dt><dd>${escapeHtml(data.caseType)}</dd></div>
        <div><dt>${escapeHtml(labels.deliverable)}</dt><dd>${escapeHtml(data.deliverable)}</dd></div>
      </dl>
      <div class="case-tabs-nav" role="tablist" aria-label="${escapeHtml(labels.navigation)}">
        ${tabs.map(t => {
          const isAct = currentTab === t.id;
          return `<button type="button" id="caseTabBtn-${t.id}" class="case-tab-btn${isAct ? ' active' : ''}" role="tab" aria-selected="${isAct ? 'true' : 'false'}" aria-controls="caseTabPanel" tabindex="${isAct ? '0' : '-1'}" data-tab-target="${t.id}" data-star-tab="${t.starTab}"><span class="tab-num">${t.num}</span> ${t.label}</button>`;
        }).join('')}
      </div>
      <div class="case-tab-body" id="caseTabPanel" role="tabpanel" aria-labelledby="caseTabBtn-${currentTab}">
        ${paneHtml}
      </div>
      <aside class="star-evidence">
        <h4>${escapeHtml(labels.evidence)}</h4>
        <p>${escapeHtml(data.evidence)}</p>
        ${evidenceActions ? `<div class="star-evidence-actions">${evidenceActions}</div>` : ''}
      </aside>
      <div class="star-footer">
        <div class="star-footer-header">
          <span class="star-footer-tag">${escapeHtml(labels.stack)}</span>
        </div>
        <ul class="star-tags">
          ${data.tags.map(tag => `<li><span class="tag-glow-dot"></span>${escapeHtml(tag)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

function openCaseModal(caseId, activeTab = 'context') {
  const modal = document.querySelector('#caseModal');
  const modalBody = document.querySelector('#caseModalBody');
  const titleEl = document.querySelector('#caseModalTitle');
  if (!modal || !modalBody) return;

  const validCase = normalizeStarCaseId(caseId);
  if (titleEl) {
    titleEl.textContent = `alessandro@portfolio:~/cases/${validCase}_star.md`;
  }

  modalBody.innerHTML = renderStarCaseContent(validCase, activeTab);
  modalBody.scrollTop = 0;

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
}

function closeCaseModal() {
  const modal = document.querySelector('#caseModal');
  if (!modal) return;
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
}

let copyCodeResetTimer = null;

function initCaseModals() {
  document.addEventListener('click', e => {
    if (!e.target || typeof e.target.closest !== 'function') return;
    const btn = e.target.closest('[data-case]');
    if (btn) {
      e.preventDefault();
      const caseId = btn.getAttribute('data-case');
      openCaseModal(caseId, 'context');
      return;
    }

    const switchBtn = e.target.closest('[data-switch-case]');
    if (switchBtn) {
      e.preventDefault();
      const switchTarget = switchBtn.getAttribute('data-switch-case');
      const container = switchBtn.closest('.star-modal-content');
      const currentCase = normalizeStarCaseId(container ? container.getAttribute('data-active-case') : 'primax');
      const activeTabBtn = container
        ? Array.from(container.querySelectorAll('.case-tab-btn')).find(b => b.classList.contains('active'))
        : null;
      const currentTab = activeTabBtn ? (activeTabBtn.getAttribute('data-tab-target') || 'context') : 'context';

      let nextCaseId;
      if (switchTarget === 'prev' || switchTarget === 'next') {
        const curIdx = STAR_CASE_ORDER.indexOf(currentCase);
        const baseIdx = curIdx >= 0 ? curIdx : 0;
        const offset = switchTarget === 'prev' ? -1 : 1;
        nextCaseId = STAR_CASE_ORDER[(baseIdx + offset + STAR_CASE_ORDER.length) % STAR_CASE_ORDER.length];
      } else {
        nextCaseId = normalizeStarCaseId(switchTarget);
      }

      const modalBody = document.querySelector('#caseModalBody');
      const titleEl = document.querySelector('#caseModalTitle');
      if (titleEl) {
        titleEl.textContent = `alessandro@portfolio:~/cases/${nextCaseId}_star.md`;
      }
      if (modalBody) {
        modalBody.innerHTML = renderStarCaseContent(nextCaseId, currentTab);
        modalBody.scrollTop = 0;
        const focusSelector = (switchTarget === 'prev' || switchTarget === 'next')
          ? `[data-switch-case="${switchTarget}"]`
          : `[data-switch-case="${nextCaseId}"]`;
        const focusTarget = modalBody.querySelector(focusSelector) || modalBody.querySelector('#starCaseTitle');
        focusTarget?.focus({ preventScroll: true });
      }
      return;
    }

    const tabBtn = e.target.closest('.case-tab-btn');
    if (tabBtn) {
      e.preventDefault();
      const targetTab = tabBtn.getAttribute('data-tab-target') || normalizeStarTab(tabBtn.getAttribute('data-star-tab'));
      const container = tabBtn.closest('.star-modal-content');
      const caseId = normalizeStarCaseId(container ? container.getAttribute('data-active-case') : 'primax');
      const modalBody = document.querySelector('#caseModalBody');
      if (modalBody) {
        modalBody.innerHTML = renderStarCaseContent(caseId, targetTab);
        modalBody.querySelector(`[data-tab-target="${targetTab}"]`)?.focus({ preventScroll: true });
      }
      return;
    }

    const copyCodeBtn = e.target.closest('[data-copy-case-code]');
    if (copyCodeBtn) {
      e.preventDefault();
      const container = copyCodeBtn.closest('.star-modal-content');
      const caseId = normalizeStarCaseId(
        copyCodeBtn.getAttribute('data-copy-case-code') || (container ? container.getAttribute('data-active-case') : 'primax')
      );
      const deliv = getCaseDeliverablesData(caseId, lang);
      const labels = T[lang].starLabels;
      const rawCode = (deliv && deliv.code && deliv.code.rawCode) ? deliv.code.rawCode : '';

      if (rawCode) {
        let copiedViaClipboard = false;
        if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          copiedViaClipboard = true;
          try {
            Promise.resolve(navigator.clipboard.writeText(rawCode)).catch(() => {});
          } catch (_) {}
        }
        if (!copiedViaClipboard && typeof document.execCommand === 'function') {
          try {
            const ta = document.createElement('textarea');
            ta.value = rawCode;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            if (typeof ta.select === 'function') ta.select();
            document.execCommand('copy');
            if (typeof document.body.removeChild === 'function') document.body.removeChild(ta);
            else if (typeof ta.remove === 'function') ta.remove();
          } catch (_) {}
        }
      }

      copyCodeBtn.classList.add('copied');
      copyCodeBtn.textContent = labels.copiedCode;
      if (copyCodeResetTimer) clearTimeout(copyCodeResetTimer);
      copyCodeResetTimer = setTimeout(() => {
        if (copyCodeBtn.classList) copyCodeBtn.classList.remove('copied');
        copyCodeBtn.textContent = (T[lang] && T[lang].starLabels) ? T[lang].starLabels.copyCode : labels.copyCode;
      }, 1800);

      showToast(labels.copiedCode);
      return;
    }

    const launchCosmosBtn = e.target.closest('[data-launch-cosmos]');
    if (launchCosmosBtn) {
      e.preventDefault();
      closeCaseModal();
      openCosmosModal();
      return;
    }
  });

  document.addEventListener('keydown', e => {
    if (!e.target || typeof e.target.closest !== 'function') return;
    const tablist = e.target.closest('.case-tabs-nav');
    if (!tablist) return;
    const tabBtns = Array.from(tablist.querySelectorAll('.case-tab-btn'));
    if (!tabBtns.length) return;
    const currentBtn = e.target.closest('.case-tab-btn');
    let idx = currentBtn ? tabBtns.indexOf(currentBtn) : tabBtns.findIndex(b => b.classList.contains('active'));
    if (idx < 0) idx = 0;

    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabBtns.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabBtns.length) % tabBtns.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabBtns.length - 1;
    else return;

    e.preventDefault();
    const targetBtn = tabBtns[nextIdx];
    const targetTab = targetBtn?.getAttribute('data-tab-target');
    const container = tablist.closest('.star-modal-content');
    const caseId = normalizeStarCaseId(container ? container.getAttribute('data-active-case') : 'primax');
    const modalBody = document.querySelector('#caseModalBody');
    if (targetTab && modalBody) {
      modalBody.innerHTML = renderStarCaseContent(caseId, targetTab);
      modalBody.querySelector(`[data-tab-target="${targetTab}"]`)?.focus({ preventScroll: true });
    }
  });

  const closeBtn = document.querySelector('#closeCaseBtn');
  const modal = document.querySelector('#caseModal');
  closeBtn?.addEventListener('click', closeCaseModal);
  modal?.addEventListener('click', e => {
    if (e.target === modal) closeCaseModal();
  });
}

// --- Terms of Use & Privacy Modal Control ---
function renderTermsContent() {
  const data = TERMS_CONTENT[lang] || TERMS_CONTENT.es;
  return `
    <div class="terms-modal-content">
      <div class="terms-header-block">
        <p class="terms-kicker">${escapeHtml(data.kicker)}</p>
        <h3 class="terms-title">${escapeHtml(data.title)}</h3>
        <p class="terms-subtitle">${escapeHtml(data.subtitle)}</p>
      </div>
      <div class="terms-grid">
        ${data.sections.map(sec => `
          <div class="terms-item">
            <h4>${escapeHtml(sec.title)}</h4>
            <p>${sec.text}</p>
          </div>
        `).join('')}
      </div>
      <div class="terms-footer-note">
        ${escapeHtml(data.note)}
      </div>
    </div>
  `;
}

function openTermsModal() {
  const modal = document.querySelector('#termsModal');
  const body = document.querySelector('#termsModalBody');
  if (!modal || !body) return;

  body.innerHTML = renderTermsContent();
  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
}

function closeTermsModal() {
  const modal = document.querySelector('#termsModal');
  if (!modal) return;
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
}

function initTermsModal() {
  const openBtn = document.querySelector('#openTermsBtn');
  const closeBtn = document.querySelector('#closeTermsBtn');
  const modal = document.querySelector('#termsModal');

  openBtn?.addEventListener('click', e => {
    e.preventDefault();
    openTermsModal();
  });
  closeBtn?.addEventListener('click', closeTermsModal);
  modal?.addEventListener('click', e => {
    if (e.target === modal) closeTermsModal();
  });
}

// --- In-Page Credentials Viewer Modal ---
const CREDENTIALS_ORDER = ['python', 'powerbi', 'excel', 'sql', 'nasa', 'claude'];
const CREDENTIALS_DATA = {
  python: {
    id: 'python',
    issuer: 'Santander Open Academy',
    shortLabel: { es: 'Python', en: 'Python' },
    title: { es: 'Python para Análisis de Datos', en: 'Python for Data Analytics' },
    skills: { es: 'Pandas · NumPy · Automatización · Scripting', en: 'Pandas · NumPy · Automation · Scripting' },
    issued: { es: '20 jun. 2025', en: 'Jun 20, 2025' },
    duration: { es: '8 h · 2 módulos', en: '8 h · 2 modules' },
    credentialId: 'OA-2025-0620001259070',
    fileName: 'santander_python.pdf',
    previewImage: 'assets/credentials/santander-python.jpg',
    pdfPath: 'assets/credentials/santander-python.pdf'
  },
  powerbi: {
    id: 'powerbi',
    issuer: 'Santander Open Academy',
    shortLabel: { es: 'Power BI', en: 'Power BI' },
    title: { es: 'Power BI para Business Intelligence', en: 'Power BI for Business Intelligence' },
    skills: { es: 'DAX · Power Query · Modelado Dimensional · Dashboards KPI', en: 'DAX · Power Query · Dimensional Modeling · KPI Dashboards' },
    issued: { es: '22 jun. 2025', en: 'Jun 22, 2025' },
    duration: { es: '8 h · 2 módulos', en: '8 h · 2 modules' },
    credentialId: 'OA-2025-0622001268451',
    fileName: 'santander_powerbi.pdf',
    previewImage: 'assets/credentials/santander-powerbi.jpg',
    pdfPath: 'assets/credentials/santander-powerbi.pdf'
  },
  excel: {
    id: 'excel',
    issuer: 'Fundación Telefónica',
    shortLabel: { es: 'Excel', en: 'Excel' },
    title: { es: 'Excel Avanzado & Automatización', en: 'Advanced Excel & Automation' },
    skills: { es: 'Tablas dinámicas · Fórmulas avanzadas · Macros/VBA · Análisis', en: 'Pivot tables · Advanced formulas · Macros/VBA · Data analysis' },
    issued: { es: '18 jun. 2025', en: 'Jun 18, 2025' },
    duration: { es: '30 h · Conecta Empleo', en: '30 h · Conecta Empleo' },
    credentialId: '9cf59837-900a-4f1b-9855-2443bdd648f3',
    fileName: 'telefonica_excel.pdf',
    previewImage: 'assets/credentials/telefonica-excel.jpg',
    pdfPath: 'assets/credentials/telefonica-excel.pdf'
  },
  sql: {
    id: 'sql',
    issuer: 'DataCamp',
    shortLabel: { es: 'SQL Associate', en: 'SQL Associate' },
    title: { es: 'SQL Associate', en: 'SQL Associate' },
    skills: { es: 'SQL · PostgreSQL · Análisis de datos', en: 'SQL · PostgreSQL · Data analysis' },
    skillTags: {
      es: ['SQL', 'PostgreSQL', 'Análisis de datos', 'Modelado relacional'],
      en: ['SQL', 'PostgreSQL', 'Data analysis', 'Relational modeling']
    },
    issued: { es: '26 ago. 2026', en: 'Aug 26, 2026' },
    expires: { es: 'ago. 2028', en: 'Aug 2028' },
    credentialId: 'SQA0016606348599',
    recipient: 'Alessandro Edward Altamirano Salazar',
    fileName: 'datacamp_sql_associate.pdf',
    previewImage: 'assets/credentials/datacamp-sql-associate.jpg',
    pdfPath: 'assets/credentials/datacamp-sql-associate.pdf',
    verifyUrl: 'https://www.datacamp.com/certificate/SQA0016606348599'
  },
  nasa: {
    id: 'nasa',
    issuer: 'NASA Space Apps',
    shortLabel: { es: 'NASA Space Apps', en: 'NASA Space Apps' },
    title: { es: 'Galactic Problem Solver', en: 'Galactic Problem Solver' },
    skills: { es: 'NASA Space Apps Challenge 2025 · Hackathon Internacional', en: 'NASA Space Apps Challenge 2025 · International Hackathon' },
    issued: { es: '4–5 oct. 2025', en: 'Oct 4–5, 2025' },
    duration: { es: 'Hackathon Internacional', en: 'International Hackathon' },
    credentialId: 'NASA-SPACE-APPS-2025',
    fileName: 'nasa_space_apps_2025.pdf',
    previewImage: 'assets/credentials/nasa-space-apps.jpg',
    pdfPath: 'assets/credentials/nasa-space-apps.pdf'
  },
  claude: {
    id: 'claude',
    issuer: 'Anthropic',
    shortLabel: { es: 'Claude Code', en: 'Claude Code' },
    title: { es: 'Claude Code in Action', en: 'Claude Code in Action' },
    skills: { es: 'Ingeniería de contexto · Automatización con IA · Developer Workflow', en: 'Context Engineering · AI Automation · Developer Workflow' },
    issued: { es: '7 may. 2026', en: 'May 7, 2026' },
    duration: { es: 'Anthropic Academy', en: 'Anthropic Academy' },
    credentialId: 'aeqidtgg2pe2',
    fileName: 'anthropic_claude_code.pdf',
    previewImage: 'assets/credentials/anthropic-claude-code.jpg',
    pdfPath: 'assets/credentials/anthropic-claude-code.pdf'
  }
};

let activeCredentialId = 'python';
let activeCredentialMode = 'preview';
let isCredentialZoomed = false;
const credentialPdfBlobCache = new Map();

function normalizeCredentialId(raw) {
  const key = String(raw || '').trim().toLowerCase();
  if (CREDENTIALS_DATA[key]) return key;
  if (key === 'py' || key === 'santander-python') return 'python';
  if (key === 'bi' || key === 'pbi' || key === 'power-bi') return 'powerbi';
  if (key === 'xlsx' || key === 'telefonica') return 'excel';
  if (key === 'datacamp' || key === 'postgresql' || key === 'sqa') return 'sql';
  if (key === 'space' || key === 'galactic') return 'nasa';
  if (key === 'anthropic' || key === 'skilljar' || key === 'ai') return 'claude';
  return 'python';
}

function renderCredentialModal(credId = activeCredentialId, mode = activeCredentialMode) {
  const modal = document.querySelector('#credentialModal');
  if (!modal) return;

  const id = normalizeCredentialId(credId);
  const item = CREDENTIALS_DATA[id];
  const L = T[lang] || T.es;
  const idx = CREDENTIALS_ORDER.indexOf(id);

  activeCredentialId = id;
  const hasPdf = Boolean(item.pdfPath);
  const hasPreview = Boolean(item.previewImage);
  const resolvedMode = (mode === 'pdf' && hasPdf) ? 'pdf' : 'preview';
  activeCredentialMode = resolvedMode;

  const pathEl = modal.querySelector('#credModalPath');
  if (pathEl) pathEl.textContent = `alessandro@portfolio:~/credentials/${item.fileName}`;

  const viewTabs = modal.querySelector('#credViewTabs');
  const tabPreview = modal.querySelector('#credTabPreview');
  const tabPdf = modal.querySelector('#credTabPdf');
  if (viewTabs) {
    if (hasPreview && hasPdf) {
      viewTabs.removeAttribute('hidden');
    } else {
      viewTabs.setAttribute('hidden', '');
    }
  }
  if (tabPreview) {
    tabPreview.classList.toggle('active', resolvedMode === 'preview');
    tabPreview.setAttribute('aria-selected', resolvedMode === 'preview' ? 'true' : 'false');
  }
  if (tabPdf) {
    tabPdf.classList.toggle('active', resolvedMode === 'pdf');
    tabPdf.setAttribute('aria-selected', resolvedMode === 'pdf' ? 'true' : 'false');
  }

  const dlBtn = modal.querySelector('#credDownloadBtn');
  if (dlBtn) {
    if (hasPdf) {
      dlBtn.setAttribute('href', item.pdfPath);
      dlBtn.setAttribute('download', item.fileName);
      dlBtn.removeAttribute('hidden');
    } else {
      dlBtn.setAttribute('hidden', '');
    }
  }

  const closeBtn = modal.querySelector('#closeCredBtn');
  if (closeBtn && L.credModalClose) closeBtn.setAttribute('aria-label', L.credModalClose);
  const prevBtn = modal.querySelector('#credPrevBtn');
  if (prevBtn && L.credPrevAria) prevBtn.setAttribute('aria-label', L.credPrevAria);
  const nextBtn = modal.querySelector('#credNextBtn');
  if (nextBtn && L.credNextAria) nextBtn.setAttribute('aria-label', L.credNextAria);
  const switcherBar = modal.querySelector('#credSwitcherBar');
  if (switcherBar && L.credSwitchAria) switcherBar.setAttribute('aria-label', L.credSwitchAria);

  const counterEl = modal.querySelector('#credCounter');
  if (counterEl) counterEl.textContent = `${idx + 1} / ${CREDENTIALS_ORDER.length}`;

  const pillsWrap = modal.querySelector('#credSwitcherPills');
  if (pillsWrap) {
    pillsWrap.innerHTML = CREDENTIALS_ORDER.map((cid, i) => {
      const c = CREDENTIALS_DATA[cid];
      const isCurrent = cid === id;
      const label = c.shortLabel[lang] || c.shortLabel.es;
      return `<button type="button" class="cred-pill-btn${isCurrent ? ' active' : ''}" data-cred-switch="${cid}" aria-pressed="${isCurrent ? 'true' : 'false'}"><span class="cred-pill-idx">0${i + 1}</span><span>${escapeHtml(label)}</span></button>`;
    }).join('');
  }

  const issuerEl = modal.querySelector('#credMetaIssuer');
  const titleEl = modal.querySelector('#credModalHeading');
  const skillsEl = modal.querySelector('#credMetaSkills');
  const badgesEl = modal.querySelector('#credMetaBadges');
  const titleText = item.title[lang] || item.title.es;
  const skillsText = item.skills[lang] || item.skills.es;

  if (issuerEl) issuerEl.textContent = item.issuer;
  if (titleEl) titleEl.textContent = titleText;
  if (skillsEl) skillsEl.textContent = skillsText;
  if (badgesEl) {
    const chips = [];
    if (item.issued) {
      chips.push(`<span class="cred-meta-chip">${escapeHtml(L.credIssuedLabel || 'Expedida')}: ${escapeHtml(item.issued[lang] || item.issued.es)}</span>`);
    }
    if (item.expires) {
      chips.push(`<span class="cred-meta-chip">${escapeHtml(L.credExpiresLabel || 'Vence')}: ${escapeHtml(item.expires[lang] || item.expires.es)}</span>`);
    } else if (item.duration) {
      chips.push(`<span class="cred-meta-chip">${escapeHtml(item.duration[lang] || item.duration.es)}</span>`);
    }
    if (item.credentialId) {
      chips.push(`<button type="button" class="cred-meta-chip cred-chip-copy" data-copy="${escapeHtml(item.credentialId)}" title="${escapeHtml(L.credCopyId || 'Copiar ID')}">ID: ${escapeHtml(item.credentialId)}</button>`);
    }
    badgesEl.innerHTML = chips.join('');
  }

  const stage = modal.querySelector('#credStage');
  if (!stage) return;

  if (resolvedMode === 'pdf' && hasPdf) {
    const cachedBlob = credentialPdfBlobCache.get(item.pdfPath);
    const iframeSrc = cachedBlob || item.pdfPath;
    stage.innerHTML = `<iframe class="cred-pdf-iframe" id="credPdfIframe" src="${escapeHtml(iframeSrc)}" title="${escapeHtml(titleText + ' — ' + item.issuer)}"></iframe>`;
    if (!cachedBlob && typeof fetch === 'function' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const targetPath = item.pdfPath;
      fetch(targetPath)
        .then(res => {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.blob();
        })
        .then(blob => {
          const pdfBlob = new Blob([blob], { type: 'application/pdf' });
          const blobUrl = URL.createObjectURL(pdfBlob);
          credentialPdfBlobCache.set(targetPath, blobUrl);
          const liveIframe = modal.querySelector('#credPdfIframe');
          if (liveIframe && activeCredentialId === id && activeCredentialMode === 'pdf') {
            liveIframe.src = blobUrl;
          }
        })
        .catch(() => {});
    }
    return;
  }

  if (hasPreview) {
    const zoomLabel = isCredentialZoomed ? (L.credZoomOut || '− Ajustar') : (L.credZoomIn || '+ Ampliar');
    stage.innerHTML = `
      <div class="cred-preview-wrap${isCredentialZoomed ? ' is-zoomed' : ''}" id="credPreviewWrap">
        <img class="cred-preview-img" id="credPreviewImg" src="${escapeHtml(item.previewImage)}" alt="${escapeHtml(titleText + ' — ' + item.issuer)}" loading="eager" decoding="async" />
        <button type="button" class="cred-zoom-btn" id="credZoomBtn" aria-pressed="${isCredentialZoomed ? 'true' : 'false'}">${escapeHtml(zoomLabel)}</button>
      </div>
    `;
    return;
  }

  // Native verified certificate card (e.g., DataCamp when provider blocks third-party iframes)
  const tags = (item.skillTags && (item.skillTags[lang] || item.skillTags.es)) || [];
  stage.innerHTML = `
    <article class="cred-native-card" data-credential-native="${escapeHtml(item.id)}">
      <div class="cred-native-top">
        <span class="cred-native-issuer-badge">${escapeHtml(item.issuer)}</span>
        <span class="cred-native-seal">${escapeHtml(L.credVerifiedBadge || '● CREDENCIAL VERIFICADA')}</span>
      </div>
      <p class="cred-native-kicker">${escapeHtml(L.credNativeKicker || 'CERTIFICACIÓN OFICIAL VERIFICADA')}</p>
      <h3 class="cred-native-title">${escapeHtml(titleText)}</h3>
      <p class="cred-native-recipient">${escapeHtml(item.recipient || 'Alessandro Edward Altamirano Salazar')}</p>
      <div class="cred-native-grid">
        <div class="cred-native-cell">
          <span>${escapeHtml(L.credIdLabel || 'ID Credencial')}</span>
          <code>${escapeHtml(item.credentialId || '')}</code>
        </div>
        <div class="cred-native-cell">
          <span>${escapeHtml(L.credIssuedLabel || 'Expedida')}</span>
          <strong>${escapeHtml(item.issued ? (item.issued[lang] || item.issued.es) : '')}</strong>
        </div>
        <div class="cred-native-cell">
          <span>${escapeHtml(L.credExpiresLabel || 'Vence')}</span>
          <strong>${escapeHtml(item.expires ? (item.expires[lang] || item.expires.es) : '')}</strong>
        </div>
      </div>
      <div class="cred-native-skills">
        ${tags.map(tag => `<span class="cred-native-skill">${escapeHtml(tag)}</span>`).join('')}
      </div>
      <div class="cred-native-footer">
        <p class="cred-native-note">${escapeHtml(L.credNativeNote || '')}</p>
        <div class="cred-native-actions">
          <button type="button" class="button ghost cred-dl-btn" data-copy="${escapeHtml(item.credentialId || '')}">${escapeHtml(L.credCopyId || 'Copiar ID')}</button>
          ${item.verifyUrl ? `<button type="button" class="button primary cred-dl-btn" data-copy="${escapeHtml(item.verifyUrl)}">${escapeHtml(L.credCopyUrl || 'Copiar enlace de verificación')}</button>` : ''}
        </div>
      </div>
    </article>
  `;
}

function syncCredentialModalLanguage() {
  const modal = document.querySelector('#credentialModal');
  if (modal && modal.open) {
    renderCredentialModal(activeCredentialId, activeCredentialMode);
  }
}

function openCredentialModal(credId = 'python') {
  const modal = document.querySelector('#credentialModal');
  if (!modal) return;
  isCredentialZoomed = false;
  renderCredentialModal(credId, 'preview');
  if (!modal.open) {
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
  }
}

function closeCredentialModal() {
  const modal = document.querySelector('#credentialModal');
  if (!modal) return;
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
}

function stepCredentialModal(delta) {
  const idx = CREDENTIALS_ORDER.indexOf(activeCredentialId);
  const nextIdx = (idx + delta + CREDENTIALS_ORDER.length) % CREDENTIALS_ORDER.length;
  isCredentialZoomed = false;
  renderCredentialModal(CREDENTIALS_ORDER[nextIdx], 'preview');
}

function initCredentialsModal() {
  const modal = document.querySelector('#credentialModal');
  if (!modal) return;

  document.querySelectorAll('.credential-card[data-credential]').forEach(card => {
    card.addEventListener('click', e => {
      e.preventDefault();
      openCredentialModal(card.getAttribute('data-credential') || 'python');
    });
  });

  modal.querySelector('#closeCredBtn')?.addEventListener('click', closeCredentialModal);
  modal.querySelector('#credPrevBtn')?.addEventListener('click', () => stepCredentialModal(-1));
  modal.querySelector('#credNextBtn')?.addEventListener('click', () => stepCredentialModal(1));

  modal.querySelector('#credTabPreview')?.addEventListener('click', () => {
    isCredentialZoomed = false;
    renderCredentialModal(activeCredentialId, 'preview');
  });
  modal.querySelector('#credTabPdf')?.addEventListener('click', () => {
    renderCredentialModal(activeCredentialId, 'pdf');
  });

  modal.addEventListener('click', e => {
    const pill = e.target.closest('[data-cred-switch]');
    if (pill) {
      isCredentialZoomed = false;
      renderCredentialModal(pill.getAttribute('data-cred-switch'), 'preview');
      return;
    }
    if (e.target.closest('#credZoomBtn') || e.target.id === 'credPreviewImg') {
      isCredentialZoomed = !isCredentialZoomed;
      renderCredentialModal(activeCredentialId, activeCredentialMode);
    }
  });

  modal.addEventListener('keydown', e => {
    if (!modal.open) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepCredentialModal(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepCredentialModal(1);
    }
  });

  // Progressive-enhancement fallback for browsers without native <dialog closedby="any"> (e.g., Safari)
  const supportsClosedBy = typeof HTMLDialogElement !== 'undefined' && ('closedBy' in HTMLDialogElement.prototype);
  if (!supportsClosedBy) {
    const isOutsideDialog = (ev) => {
      if (typeof ev.clientX !== 'number' || typeof ev.clientY !== 'number') return ev.target === modal;
      const r = modal.getBoundingClientRect();
      return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
    };
    let pressedOutside = false;
    modal.addEventListener('pointerdown', ev => {
      pressedOutside = isOutsideDialog(ev);
    });
    modal.addEventListener('pointerup', ev => {
      if (pressedOutside && isOutsideDialog(ev)) {
        closeCredentialModal();
      }
      pressedOutside = false;
    });
    modal.addEventListener('click', ev => {
      if (ev.target === modal && isOutsideDialog(ev)) {
        closeCredentialModal();
      }
    });
  }

  if (typeof window !== 'undefined') {
    window.__openCredentialModal = openCredentialModal;
    window.__closeCredentialModal = closeCredentialModal;
  }
}

// --- Toast & Copy to Clipboard ---
let toastTimeout = null;
function showToast(msg) {
  const toast = document.querySelector('#toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

function initCopyButtons() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const textToCopy = btn.getAttribute('data-copy');
    if (!textToCopy) return;

    if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(textToCopy).catch(() => {});
    }
    showToast(T[lang].copiedToast || (lang === 'es' ? '✓ Copiado al portapapeles' : '✓ Copied to clipboard'));
  });
}

// --- CLI Interactive Process & ROI Simulator ---
function calculateSimulatorCli(vol = 150, min = 12, autoPct = 75) {
  const ar = autoPct / 100;
  const tmh = (vol * (min / 60) * 4.333);
  const hs = tmh * ar;
  const sf = 1 / Math.max(0.05, (1 - ar * 0.9));
  const cs = Math.round(hs * 10);
  const ws = Math.max(1, Math.round(hs / 8));
  
  if (lang === 'es') {
    return `
      <div class="cli-simulator-box">
        <p class="cli-sim-title">⚡ <strong>CALCULADORA DE IMPACTO OPERATIVO (ROI)</strong></p>
        <div class="cli-sim-params">
          <span>📦 <b>Volumen:</b> ${vol} docs/sem</span>
          <span>⏱ <b>Tiempo manual:</b> ${min} min/doc</span>
          <span>⚙ <b>Automatización:</b> ${autoPct}%</span>
        </div>
        <div class="cli-sim-metrics">
          <div class="cli-sim-stat">
            <span class="cli-label">HORAS AHORRADAS / MES</span>
            <strong class="green">${hs.toFixed(1)} hrs</strong>
            <small>≈ ${ws} jornadas laborales recuperadas</small>
          </div>
          <div class="cli-sim-stat">
            <span class="cli-label">VELOCIDAD DE PROCESO</span>
            <strong class="green">${sf.toFixed(1)}x</strong>
            <small>Reducción del ${autoPct}% en tiempo de ciclo</small>
          </div>
          <div class="cli-sim-stat">
            <span class="cli-label">AHORRO OPERATIVO EST.</span>
            <strong class="green">$ ${cs.toLocaleString()} / mes</strong>
            <small>Base estándar $10/hora</small>
          </div>
        </div>
        <div class="cli-sim-presets">
          <span class="muted">Probar escenarios rápidos:</span>
          <button class="quick-run" type="button" data-run="simulate 150 12 75">Caso PRIMAX (150 facturas)</button>
          <button class="quick-run" type="button" data-run="simulate 300 10 70">Operación Logística (300 docs)</button>
          <button class="quick-run" type="button" data-run="simulate 500 15 85">Alta Escala (500 docs)</button>
        </div>
        <p class="cli-sim-hint"><small class="muted">Tip: También puedes escribir <code>simulate [volumen] [minutos] [%auto]</code> (ej. <code>simulate 250 15 80</code>)</small></p>
      </div>
    `;
  } else {
    return `
      <div class="cli-simulator-box">
        <p class="cli-sim-title">⚡ <strong>OPERATIONAL IMPACT &amp; ROI CALCULATOR</strong></p>
        <div class="cli-sim-params">
          <span>📦 <b>Volume:</b> ${vol} docs/wk</span>
          <span>⏱ <b>Manual Time:</b> ${min} min/doc</span>
          <span>⚙ <b>Automation:</b> ${autoPct}%</span>
        </div>
        <div class="cli-sim-metrics">
          <div class="cli-sim-stat">
            <span class="cli-label">MAN-HOURS SAVED / MO</span>
            <strong class="green">${hs.toFixed(1)} hrs</strong>
            <small>≈ ${ws} work shifts recovered</small>
          </div>
          <div class="cli-sim-stat">
            <span class="cli-label">PROCESSING SPEEDUP</span>
            <strong class="green">${sf.toFixed(1)}x</strong>
            <small>${autoPct}% cycle time reduction</small>
          </div>
          <div class="cli-sim-stat">
            <span class="cli-label">ESTIMATED SAVINGS</span>
            <strong class="green">$ ${cs.toLocaleString()} / mo</strong>
            <small>$10/hr baseline</small>
          </div>
        </div>
        <div class="cli-sim-presets">
          <span class="muted">Quick scenarios:</span>
          <button class="quick-run" type="button" data-run="simulate 150 12 75">PRIMAX Case (150 invoices)</button>
          <button class="quick-run" type="button" data-run="simulate 300 10 70">Logistics Flow (300 docs)</button>
          <button class="quick-run" type="button" data-run="simulate 500 15 85">Heavy Scale (500 docs)</button>
        </div>
        <p class="cli-sim-hint"><small class="muted">Tip: You can also type <code>simulate [volume] [minutes] [%auto]</code> (e.g. <code>simulate 250 15 80</code>)</small></p>
      </div>
    `;
  }
}



// --- 3D Tilt Card Effects ---
function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      
      const shiftX = ((x - centerX) / centerX) * 8;
      const shiftY = ((y - centerY) / centerY) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.setProperty('--shift-x', `${shiftX.toFixed(2)}px`);
      card.style.setProperty('--shift-y', `${shiftY.toFixed(2)}px`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.setProperty('--shift-x', '0px');
      card.style.setProperty('--shift-y', '0px');
    });
  });
}

// --- Scrollspy Navigation Indicator ---
function initScrollspy() {
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  if (!navLinks.length || typeof IntersectionObserver !== 'function') return;

  const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-10% 0px -40% 0px' });

  sections.forEach(sec => observer.observe(sec));
}

// --- Event Listeners with Null Guards ---
document.querySelector('#language')?.addEventListener('click', () => {
  lang = lang === 'es' ? 'en' : 'es';
  translate();
});

document.querySelector('#view')?.addEventListener('click', () => {
  setView(recruiter?.classList.contains('show') ? 'terminal' : 'recruiter', true);
});

// ==========================================================================
// Web Audio Terminal Sound Effects Engine
// Ultra-low latency synthetic mechanical keystroke clicks, space, and enter feedback
// ==========================================================================
let audioCtx = null;
let isAudioEnabled = true;
let audioGestureUnlocked = false;
if (typeof window !== 'undefined') {
  window.__isAudioEnabled = () => isAudioEnabled;
}

function hasAudioUserGesture() {
  if (audioGestureUnlocked) return true;
  try {
    if (typeof navigator !== 'undefined' && navigator.userActivation &&
        (navigator.userActivation.hasBeenActive || navigator.userActivation.isActive)) {
      audioGestureUnlocked = true;
      return true;
    }
  } catch (_) {}
  return false;
}

function unlockPortfolioAudio() {
  audioGestureUnlocked = true;
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  if (typeof window !== 'undefined' && window.removeEventListener) {
    window.removeEventListener('pointerdown', unlockPortfolioAudio, true);
    window.removeEventListener('keydown', unlockPortfolioAudio, true);
    window.removeEventListener('touchstart', unlockPortfolioAudio, true);
    window.removeEventListener('click', unlockPortfolioAudio, true);
  }
}

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('pointerdown', unlockPortfolioAudio, { capture: true, passive: true });
  window.addEventListener('keydown', unlockPortfolioAudio, { capture: true, passive: true });
  window.addEventListener('touchstart', unlockPortfolioAudio, { capture: true, passive: true });
  window.addEventListener('click', unlockPortfolioAudio, { capture: true, passive: true });
}

function getAudioContext() {
  if (!hasAudioUserGesture()) return null;
  if (!audioCtx && (typeof window !== 'undefined')) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playKeySound(type = 'char') {
  if (!isAudioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.connect(ctx.destination);

    if (type === 'enter') {
      // Enter Key: Satisfying dual mechanical latch + confirmation tone
      masterGain.gain.setValueAtTime(0.065, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.05);
      osc.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.06);

      const clickOsc = ctx.createOscillator();
      clickOsc.type = 'square';
      clickOsc.frequency.setValueAtTime(680, now);
      clickOsc.frequency.exponentialRampToValueAtTime(220, now + 0.03);
      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(0.03, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.03);

    } else if (type === 'space') {
      // Space Bar: Deeper acoustic resonance
      masterGain.gain.setValueAtTime(0.05, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.03);
      osc.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.035);

    } else if (type === 'backspace') {
      // Backspace / Delete: Muted hollow click
      masterGain.gain.setValueAtTime(0.045, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.025);
      osc.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.028);

    } else if (type === 'tab') {
      // Tab Autocomplete: Quick high-frequency micro chirp
      masterGain.gain.setValueAtTime(0.04, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(1450, now + 0.02);
      osc.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.025);

    } else {
      // Standard Keypress: Tactile mechanical switch click (randomized pitch ± 40Hz)
      const baseFreq = 340 + (Math.random() * 80 - 40);
      masterGain.gain.setValueAtTime(0.042, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, now + 0.018);
      osc.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.022);

      const clickOsc = ctx.createOscillator();
      clickOsc.type = 'square';
      const clickFreq = 1100 + (Math.random() * 200 - 100);
      clickOsc.frequency.setValueAtTime(clickFreq, now);
      clickOsc.frequency.exponentialRampToValueAtTime(300, now + 0.012);
      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(0.02, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.012);
    }
  } catch (e) {}
}

function playCrtBootSound() {
  if (!isAudioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    // Degauss magnetic pulse
    const thumpGain = ctx.createGain();
    thumpGain.connect(ctx.destination);
    thumpGain.gain.setValueAtTime(0.08, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    const thumpOsc = ctx.createOscillator();
    thumpOsc.type = 'sine';
    thumpOsc.frequency.setValueAtTime(95, now);
    thumpOsc.frequency.exponentialRampToValueAtTime(30, now + 0.32);
    thumpOsc.connect(thumpGain);
    thumpOsc.start(now);
    thumpOsc.stop(now + 0.35);

    // Flyback transformer gentle high whine
    const whineGain = ctx.createGain();
    whineGain.connect(ctx.destination);
    whineGain.gain.setValueAtTime(0.012, now + 0.04);
    whineGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.65);

    const whineOsc = ctx.createOscillator();
    whineOsc.type = 'sawtooth';
    whineOsc.frequency.setValueAtTime(2800, now + 0.04);
    whineOsc.frequency.exponentialRampToValueAtTime(8000, now + 0.65);
    whineOsc.connect(whineGain);
    whineOsc.start(now + 0.04);
    whineOsc.stop(now + 0.7);
  } catch (_) {}
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-run], [data-view], [data-command]');
  if (!b) return;
  if (b.dataset.view) {
    e.preventDefault();
    setView(b.dataset.view, true);
    return;
  }
  const cmd = b.dataset.run || b.dataset.command;
  if (cmd) {
    e.preventDefault();
    playKeySound('enter');
    runCommand(cmd);
    if (b.dataset.command) {
      document.querySelector('#terminal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
});

document.querySelector('#command')?.addEventListener('submit', e => {
  e.preventDefault();
  playKeySound('enter');
  if (input) {
    const val = input.value;
    input.value = '';
    const ghost = document.querySelector('#ghostText');
    if (ghost) ghost.textContent = '';
    runCommand(val);
  }
});

// Ghost Text Real-time Matching
function updateGhostText() {
  const ghost = document.querySelector('#ghostText');
  if (!ghost || !input) return;
  const val = input.value;
  if (!val || isAiMode) {
    ghost.textContent = '';
    return;
  }
  const lower = val.toLowerCase();
  const match = names.find(n => n.startsWith(lower));
  if (match && match !== lower) {
    ghost.textContent = val + match.slice(val.length);
  } else {
    ghost.textContent = '';
  }
}

input?.addEventListener('input', updateGhostText);

input?.addEventListener('keydown', e => {
  const ghost = document.querySelector('#ghostText');
  const isAtEnd = (input.selectionStart === input.value.length);

  // Play synthetic tactile keystroke sound
  if (e.key === 'Enter') {
    playKeySound('enter');
  } else if (e.key === ' ') {
    playKeySound('space');
  } else if (e.key === 'Backspace' || e.key === 'Delete') {
    playKeySound('backspace');
  } else if (e.key === 'Tab') {
    playKeySound('tab');
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    playKeySound('backspace');
  } else if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
    playKeySound('char');
  }
  
  if (keyMatch(e, 'Tab') || (e.key === 'ArrowRight' && isAtEnd)) {
    const q = input.value.trim().toLowerCase();
    if (q) {
      const match = names.find(n => n.startsWith(q));
      if (match) {
        e.preventDefault();
        input.value = match;
        if (ghost) ghost.textContent = '';
      }
    }
  }
  if (!history.length) return;
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (index === -1) {
      draftInput = input.value;
    }
    index = Math.min(index + 1, history.length - 1);
    input.value = history[index];
    if (ghost) ghost.textContent = '';
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (index > -1) {
      index--;
      if (index === -1) {
        input.value = draftInput;
      } else {
        input.value = history[index];
      }
      if (ghost) ghost.textContent = '';
    }
  }
});

function keyMatch(e, key) {
  return e.key === key;
}

// Bitácora / AI Mode Toggle in Terminal Bar
document.querySelectorAll('#terminalAiToggle, #terminalLogToggle').forEach(btn => {
  btn.addEventListener('click', () => {
    isAiMode = !isAiMode;
    updateTerminalAiState();
    playKeySound('enter');
    addOutput(
      isAiMode ? '[MODO BITÁCORA ACTIVADO]' : '[MODO BASH]',
      '<p><span class="green">' + (isAiMode 
        ? (lang === 'es' ? 'Bitácora técnica y notas de campo activadas. Escribe consultas o comandos <code>cat [archivo]</code> (o escribe <code>exit</code> para volver).' : 'Engineering log and dev notes activated. Type queries or <code>cat [file]</code> (or type <code>exit</code> to return).')
        : (lang === 'es' ? 'Modo Bash estándar activo. Escribe <code>help</code> para ver comandos disponibles.' : 'Standard Bash mode active. Type <code>help</code> to see available commands.')) + '</span></p>'
    );
    input?.focus();
  });
});

// Terminal Audio Toggle Action
document.querySelector('#terminalAudioToggle')?.addEventListener('click', () => {
  isAudioEnabled = !isAudioEnabled;
  const btn = document.querySelector('#terminalAudioToggle');
  if (btn) {
    btn.textContent = isAudioEnabled ? 'SND' : 'MUTE';
    btn.title = isAudioEnabled ? (lang === 'es' ? 'Sonido: Activado' : 'Sound: Enabled') : (lang === 'es' ? 'Sonido: Silenciado' : 'Sound: Muted');
    btn.classList.toggle('active', isAudioEnabled);
  }
  if (isAudioEnabled) playKeySound('tab');
  showToast(isAudioEnabled ? (lang === 'es' ? 'Sonido de teclado activado' : 'Keyboard sound enabled') : (lang === 'es' ? 'Sonido de teclado silenciado' : 'Keyboard sound muted'));
  input?.focus();
});

// Terminal Copy Log Action
document.querySelector('#terminalCopyBtn')?.addEventListener('click', () => {
  playKeySound('enter');
  if (!out) return;
  const text = out.innerText || out.textContent || '';
  if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  const btn = document.querySelector('#terminalCopyBtn');
  if (btn) {
    const origHtml = btn.innerHTML;
    btn.innerHTML = '<span class="btn-text">✓</span>';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.innerHTML = origHtml;
      btn.classList.remove('copied');
    }, 1500);
  }
  showToast(lang === 'es' ? 'Log de terminal copiado' : 'Terminal log copied');
});

// Click anywhere in terminal to focus input (unless selecting text or clicking buttons)
document.querySelector('#terminalWindow')?.addEventListener('click', (e) => {
  if (e.target.closest('button, a, input, textarea, pre')) return;
  const selection = window.getSelection();
  if (selection && selection.toString().length > 0) return;
  input?.focus();
});

// Terminal Maximize / Restore Action
document.querySelector('#terminalMaximizeBtn')?.addEventListener('click', () => {
  playKeySound('enter');
  const term = document.querySelector('#terminalWindow') || document.querySelector('#terminal');
  if (term) {
    term.classList.toggle('maximized');
    const isMax = term.classList.contains('maximized');
    const btn = document.querySelector('#terminalMaximizeBtn');
    if (btn) btn.textContent = isMax ? 'MIN' : 'MAX';
    input?.focus();
  }
});

// AI Quick Question Chips Handler
document.addEventListener('click', e => {
  const chip = (e.target && typeof e.target.closest === 'function') ? e.target.closest('.ai-chip[data-ai-query]') : null;
  if (!chip) return;
  if (typeof e.preventDefault === 'function') e.preventDefault();
  const query = chip.getAttribute('data-ai-query');
  if (query) {
    if (input) input.value = '';
    const ghost = document.querySelector('#ghostText');
    if (ghost) ghost.textContent = '';
    runCommand(query);
    document.querySelector('#terminal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

document.querySelector('#clear')?.addEventListener('click', () => {
  if (out) out.innerHTML = '';
  input?.focus();
});

// Brand Link Click Interaction (Smooth Scroll + Cyber Pulse Wave)
document.querySelector('#brandLink')?.addEventListener('click', e => {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  const brand = document.querySelector('#brandLink');
  if (brand) {
    brand.classList.add('brand-active-pulse');
    setTimeout(() => brand.classList.remove('brand-active-pulse'), 600);
  }
  if (typeof playKeySound === 'function') playKeySound('tab');
  if (typeof window !== 'undefined' && typeof window.__triggerRipple === 'function') {
    const rect = (brand && typeof brand.getBoundingClientRect === 'function')
      ? brand.getBoundingClientRect()
      : { left: 40, top: 40 };
    window.__triggerRipple(rect.left + 20, rect.top + 20, 1.4);
  }
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const terminal = document.querySelector('#terminalWindow');
  if (terminal) {
    terminal.classList.add('term-executing');
    setTimeout(() => terminal.classList.remove('term-executing'), 400);
  }
});

// Theme Selector Definition
const themes = ['', 'cyan', 'amber'];

function cycleTheme() {
  theme = (theme + 1) % themes.length;
  if (body) body.dataset.theme = themes[theme];
  updateThemeButtonLabel();
}

document.querySelector('#theme')?.addEventListener('click', cycleTheme);
document.querySelector('#crtPhosphorBtn')?.addEventListener('click', () => {
  if (typeof playKeySound === 'function') playKeySound('tab');
  cycleTheme();
});

// Retro CRT Monitor Physical Hardware Controls Initializer
function initCrtMonitorHardware() {
  const casing = document.querySelector('#crtMonitorCasing');
  const powerBtn = document.querySelector('#crtPowerBtn');
  const powerLed = document.querySelector('#crtPowerLed');
  const fullscreenBtn = document.querySelector('#crtFullscreenBtn');
  const fullscreenIcon = document.querySelector('#crtFullscreenIcon');
  const fullscreenLabel = document.querySelector('#crtFullscreenLabel');
  const viewport = document.querySelector('#crtScreenViewport');

  if (powerBtn && casing) {
    powerBtn.addEventListener('click', () => {
      const isOff = casing.classList.toggle('crt-powered-off');
      powerBtn.setAttribute('aria-pressed', isOff ? 'false' : 'true');
      if (typeof playKeySound === 'function') playKeySound('enter');
      if (powerLed) {
        powerLed.classList.toggle('standby', isOff);
      }
    });
  }

  if (fullscreenBtn && casing) {
    fullscreenBtn.addEventListener('click', () => {
      const isFs = casing.classList.toggle('crt-fullscreen-mode');
      fullscreenBtn.setAttribute('aria-pressed', isFs ? 'true' : 'false');
      if (typeof playKeySound === 'function') playKeySound('tab');
      if (fullscreenIcon) {
        fullscreenIcon.textContent = isFs ? '❐' : '⛶';
      }
      if (fullscreenLabel) {
        fullscreenLabel.textContent = isFs 
          ? (lang === 'es' ? 'MODO MONITOR' : 'MONITOR MODE')
          : (lang === 'es' ? 'PANTALLA COMPLETA' : 'FULLSCREEN');
      }
    });
  }

  // Smooth scroll support inside CRT Screen Viewport for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target && viewport) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}
initCrtMonitorHardware();

// Contact Form Handler — Supabase Edge Function + Cloudflare Turnstile verification
const CONTACT_ENDPOINT = 'https://vrwcaeujnxdiseczbqvu.supabase.co/functions/v1/submit-contact';
const CONTACT_PUBLIC_KEY = 'sb_publishable_DHAx8BkXL7spiePICKNkcQ_80YLDaFU';
const TURNSTILE_SITE_KEY = '0x4AAAAAAGgiGMms4rkCMrHo';

let turnstileWidgetId = null;
let turnstileToken = '';
let turnstileLoadFailed = false;
let turnstileRenderedLang = lang;

function setTurnstileToken(token) {
  turnstileToken = typeof token === 'string' ? token.trim() : '';
  const hiddenInput = document.querySelector('#turnstileResponse');
  if (hiddenInput) hiddenInput.value = turnstileToken;
}

function renderTurnstileWidget() {
  const container = document.querySelector('#contactTurnstile');
  if (!container || typeof window === 'undefined' || !window.turnstile || typeof window.turnstile.render !== 'function') {
    return;
  }
  if (turnstileWidgetId !== null) return;
  const sitekey = (container.getAttribute && container.getAttribute('data-sitekey')) || TURNSTILE_SITE_KEY;
  turnstileRenderedLang = lang === 'en' ? 'en' : 'es';
  try {
    turnstileWidgetId = window.turnstile.render(container, {
      sitekey,
      theme: 'dark',
      size: 'flexible',
      language: turnstileRenderedLang,
      callback: token => {
        setTurnstileToken(token);
        const statusEl = document.querySelector('#contactStatus');
        if (statusEl && statusEl.dataset && statusEl.dataset.state === 'error') {
          statusEl.hidden = true;
        }
      },
      'expired-callback': () => setTurnstileToken(''),
      'timeout-callback': () => setTurnstileToken(''),
      'error-callback': () => setTurnstileToken('')
    });
  } catch (_err) {
    turnstileLoadFailed = true;
  }
}

function resetTurnstileWidget() {
  setTurnstileToken('');
  if (turnstileWidgetId !== null && typeof window !== 'undefined' && window.turnstile && typeof window.turnstile.reset === 'function') {
    try { window.turnstile.reset(turnstileWidgetId); } catch (_err) { /* ignore reset errors */ }
  }
}

function syncTurnstileLanguage() {
  const targetLang = lang === 'en' ? 'en' : 'es';
  if (turnstileWidgetId === null || turnstileRenderedLang === targetLang || turnstileToken) return;
  if (typeof window === 'undefined' || !window.turnstile || typeof window.turnstile.remove !== 'function') return;
  try {
    window.turnstile.remove(turnstileWidgetId);
    turnstileWidgetId = null;
    renderTurnstileWidget();
  } catch (_err) { /* keep existing widget */ }
}

function initContactTurnstile() {
  if (typeof window !== 'undefined') {
    window.__onTurnstileLoad = () => {
      turnstileLoadFailed = false;
      renderTurnstileWidget();
    };
  }
  const scriptEl = document.querySelector('#turnstileScript');
  if (scriptEl && typeof scriptEl.addEventListener === 'function') {
    scriptEl.addEventListener('error', () => { turnstileLoadFailed = true; });
    scriptEl.addEventListener('load', () => {
      turnstileLoadFailed = false;
      renderTurnstileWidget();
    });
  }
  if (typeof window !== 'undefined' && window.turnstile) {
    renderTurnstileWidget();
  }
}

async function sendContactMessage(payload) {
  if (typeof fetch !== 'function') return { ok: false, reason: 'no-fetch' };
  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: CONTACT_PUBLIC_KEY
      },
      body: JSON.stringify(payload)
    });
    let body = null;
    if (typeof res.json === 'function') {
      try { body = await res.json(); } catch (_err) { body = null; }
    }
    return {
      ok: res.ok,
      status: res.status,
      error: body && typeof body.error === 'string' ? body.error : ''
    };
  } catch (error) {
    return { ok: false, reason: 'network' };
  }
}

if (typeof window !== 'undefined') {
  window.__sendContactMessage = sendContactMessage;
  window.__contactEndpoint = CONTACT_ENDPOINT;
  window.__turnstileSiteKey = TURNSTILE_SITE_KEY;
  window.__setTurnstileToken = setTurnstileToken;
}

initContactTurnstile();

const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  const contactStatus = contactForm.querySelector('#contactStatus');
  const contactSubmit = contactForm.querySelector('button[type="submit"]');

  const setContactStatus = (key, state) => {
    if (!contactStatus) return;
    const L = T[lang] || T.es;
    contactStatus.textContent = L[key] || '';
    if (contactStatus.dataset) contactStatus.dataset.state = state;
    contactStatus.hidden = false;
  };

  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const d = new FormData(contactForm);

    // Honeypot: only bots fill a hidden field, so drop the submission silently.
    if (String(d.get('company_website') || '').trim()) return;

    const activeToken = String(turnstileToken || d.get('cf-turnstile-response') || '').trim();
    const payload = {
      name: String(d.get('name') || '').trim().slice(0, 120),
      email: String(d.get('email') || '').trim().slice(0, 200),
      message: String(d.get('message') || '').trim().slice(0, 4000),
      locale: lang,
      page_url: (typeof location !== 'undefined' && location.href ? String(location.href) : '').slice(0, 300),
      user_agent: (typeof navigator !== 'undefined' && navigator.userAgent ? String(navigator.userAgent) : '').slice(0, 400),
      turnstileToken: activeToken
    };

    if (payload.name.length < 2 || payload.message.length < 10 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)) {
      setContactStatus('formError', 'error');
      return;
    }

    if (payload.turnstileToken.length < 10) {
      setContactStatus(turnstileLoadFailed ? 'formCaptchaUnavailable' : 'formCaptchaRequired', 'error');
      return;
    }

    if (contactSubmit) { contactSubmit.disabled = true; contactSubmit.setAttribute('aria-busy', 'true'); }
    setContactStatus('formSending', 'pending');

    const result = await sendContactMessage(payload);

    if (contactSubmit) { contactSubmit.disabled = false; contactSubmit.setAttribute('aria-busy', 'false'); }
    resetTurnstileWidget();

    if (result.ok) {
      if (typeof contactForm.reset === 'function') contactForm.reset();
      setContactStatus('formSent', 'ok');
    } else if (result.error === 'turnstile_failed' || result.error === 'turnstile_required') {
      setContactStatus('formCaptchaFailed', 'error');
    } else if (result.status === 429 || result.error === 'rate_limited') {
      setContactStatus('formRateLimited', 'error');
    } else {
      setContactStatus('formError', 'error');
      // Degraded fallback: without fetch support, hand the message to the mail client instead.
      if (result.reason === 'no-fetch') {
        const subject = encodeURIComponent('Contacto desde tu portafolio — ' + payload.name);
        const text = encodeURIComponent('Nombre: ' + payload.name + '\nCorreo: ' + payload.email + '\n\n' + payload.message);
        location.href = 'mailto:alessandro.altamirano23@gmail.com?subject=' + subject + '&body=' + text;
      }
    }
  });
}

// Real-time Clock & Footer Year Initialization
function updateClock() {
  const clockEl = document.querySelector('#clock');
  if (clockEl) {
    clockEl.textContent = new Intl.DateTimeFormat('es-PE', {
      timeZone: 'America/Lima',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  }
}

updateClock();
setInterval(updateClock, 30000);

const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ==========================================================================
// ReactBits Depth-Text 3D Preloader Controller
// Multi-layer 3D extrusion, mouse-driven parallax and system boot progression
// ==========================================================================
let preloaderCompleted = false;
const preloaderDoneCallbacks = [];

function onPreloaderComplete(cb) {
  if (typeof cb !== 'function') return;
  if (preloaderCompleted) {
    cb();
    return;
  }
  preloaderDoneCallbacks.push(cb);
}

function notifyPreloaderComplete() {
  if (preloaderCompleted) return;
  preloaderCompleted = true;
  const cbs = preloaderDoneCallbacks.splice(0, preloaderDoneCallbacks.length);
  for (let i = 0; i < cbs.length; i++) {
    try { cbs[i](); } catch (_) {}
  }
}

function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) {
    notifyPreloaderComplete();
    return;
  }

  const stage = document.getElementById('depthTextStage');
  const container = document.getElementById('depthTextContainer');
  const statusEl = document.getElementById('preloaderStatus');
  const barEl = document.getElementById('preloaderBar');
  const pctEl = document.getElementById('preloaderPct');
  const skipBtn = document.getElementById('preloaderSkip');

  let progress = 0;
  let isDone = false;
  let animFrame = null;
  let floatAngle = 0;

  const steps = [
    { threshold: 0, textEs: 'ALESSANDRO SYSTEM BOOT // DATA & OPS ARCHITECTURE...', textEn: 'ALESSANDRO SYSTEM BOOT // DATA & OPS ARCHITECTURE...' },
    { threshold: 24, textEs: 'CARGANDO POWER BI, PYTHON & PIPELINES ETL ..... [ OK ]', textEn: 'LOADING POWER BI, PYTHON & ETL PIPELINES ..... [ OK ]' },
    { threshold: 52, textEs: 'CONECTANDO SUPPLY CHAIN, SAP ERP & BIZAGI .... [ ONLINE ]', textEn: 'CONNECTING SUPPLY CHAIN, SAP ERP & BIZAGI .... [ ONLINE ]' },
    { threshold: 78, textEs: 'CALIBRANDO SISTEMAS & TELEMETRÍA INDUSTRIAL ... [ READY ]', textEn: 'CALIBRATING INDUSTRIAL TELEMETRY & METRICS ... [ READY ]' },
    { threshold: 95, textEs: 'MONITOR CRT ONLINE. DESPLEGANDO PORTAFOLIO ... [ 100% ]', textEn: 'CRT MONITOR ONLINE. LAUNCHING PORTFOLIO ... [ 100% ]' }
  ];

  function updateStatus(val) {
    const matched = steps.slice().reverse().find(s => val >= s.threshold);
    if (matched && statusEl) {
      statusEl.textContent = lang === 'es' ? matched.textEs : matched.textEn;
    }
  }

  function setProgress(val) {
    progress = Math.min(100, Math.max(0, val));
    if (barEl) barEl.style.width = progress + '%';
    if (pctEl) pctEl.textContent = Math.round(progress) + '%';
    updateStatus(progress);
  }

  function completePreloader() {
    if (isDone) return;
    isDone = true;
    setProgress(100);
    if (animFrame && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(animFrame);

    preloader.classList.add('preloader-hidden');
    setTimeout(() => {
      if (preloader) {
        preloader.style.display = 'none';
      }
      notifyPreloaderComplete();
    }, 700);
  }

  // Mouse move 3D tilt tracking
  function handlePointer(clientX, clientY) {
    if (!stage || isDone) return;
    const rect = typeof stage.getBoundingClientRect === 'function' ? stage.getBoundingClientRect() : { left: 0, top: 0, width: 600, height: 200 };
    const winW = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1200;
    const winH = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 800;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (clientX - centerX) / (winW / 2);
    const normY = (clientY - centerY) / (winH / 2);

    const rotY = (normX * 18).toFixed(2);
    const rotX = (-normY * 15).toFixed(2);
    const depthX = (normX * 12).toFixed(2);
    const depthY = (normY * 12).toFixed(2);

    if (container && typeof container.style?.setProperty === 'function') {
      container.style.setProperty('--rot-x', `${rotX}deg`);
      container.style.setProperty('--rot-y', `${rotY}deg`);
      container.style.setProperty('--depth-x', `${depthX}px`);
      container.style.setProperty('--depth-y', `${depthY}px`);
    }
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('mousemove', e => handlePointer(e.clientX, e.clientY), { passive: true });
    window.addEventListener('touchmove', e => {
      if (e.touches && e.touches[0]) {
        handlePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });
  }

  // Subtle ambient float animation when idle
  function ambientFloat() {
    if (isDone) return;
    floatAngle += 0.035;
    const floatX = Math.sin(floatAngle) * 3;
    const floatY = Math.cos(floatAngle * 0.8) * 2.5;
    
    if (container && typeof container.style?.setProperty === 'function') {
      container.style.setProperty('--depth-x', `${floatX.toFixed(2)}px`);
      container.style.setProperty('--depth-y', `${floatY.toFixed(2)}px`);
    }
    if (typeof requestAnimationFrame === 'function') {
      animFrame = requestAnimationFrame(ambientFloat);
    }
  }
  if (typeof requestAnimationFrame === 'function') {
    animFrame = requestAnimationFrame(ambientFloat);
  }

  // Progressive simulation ticker (approx 1.8s total)
  const startTime = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
  const totalDuration = 1800;

  function tickProgress(now) {
    if (isDone) return;
    const currentTime = now || ((typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now());
    const elapsed = currentTime - startTime;
    const rawProgress = Math.min(1, elapsed / totalDuration);
    const eased = 1 - Math.pow(1 - rawProgress, 2.5);
    setProgress(eased * 100);

    if (rawProgress < 1) {
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(tickProgress);
      } else {
        setTimeout(() => tickProgress(), 50);
      }
    } else {
      completePreloader();
    }
  }
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(tickProgress);
  } else {
    setTimeout(completePreloader, 100);
  }

  // Skip handlers
  skipBtn?.addEventListener('click', completePreloader);
  preloader.addEventListener('click', e => {
    if (e.target !== skipBtn) completePreloader();
  });
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        completePreloader();
      }
    });
  }

  // Expose global replay function
  if (typeof window !== 'undefined') {
    window.__replayPreloader = function() {
      preloader.style.display = 'flex';
      preloader.classList.remove('preloader-hidden');
      isDone = false;
      setProgress(0);
      const start = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
      function tickReplay(now) {
        if (isDone) return;
        const cur = now || ((typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now());
        const elapsed = cur - start;
        const raw = Math.min(1, elapsed / 1400);
        setProgress((1 - Math.pow(1 - raw, 2.5)) * 100);
        if (raw < 1) {
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(tickReplay);
          } else {
            setTimeout(() => tickReplay(), 50);
          }
        } else {
          completePreloader();
        }
      }
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(tickReplay);
      } else {
        setTimeout(completePreloader, 100);
      }
    };
  }
}

// ==========================================================================
// ReactBits Interactive 3D Physics Lanyard Badge
// Pendulum physics, cubic Bezier cloth ribbon, dynamic tilt & D-ring anchoring
// ==========================================================================
function initLanyard() {
  const stage = document.getElementById('lanyardStage');
  const canvas = document.getElementById('lanyardCanvas');
  const card = document.getElementById('lanyardCard');
  if (!stage || !canvas || !card) return;

  const ctx = (canvas && typeof canvas.getContext === 'function') ? canvas.getContext('2d') : null;

  let width = stage.clientWidth || 320;
  let height = stage.clientHeight || 520;
  let dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1, 2);

  function resizeCanvas() {
    width = stage.clientWidth || 320;
    height = stage.clientHeight || 520;
    dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    if (ctx && typeof ctx.setTransform === 'function') {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  resizeCanvas();
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('resize', resizeCanvas, { passive: true });
  }

  // Anchor and Geometry Constants
  const anchor = { x: width / 2, y: 0 };
  const cardAttachmentOffsetY = 46; // Distance from card top edge up to D-ring bar center
  const restAttachmentY = 125;      // Resting Y distance for ribbon attachment point
  const restCardTop = restAttachmentY + cardAttachmentOffsetY; // Resting card top (171px)

  let posX = width / 2;
  let posY = restCardTop;
  let velX = 0;
  let velY = 0;
  let angle = 0;
  let angleVel = 0;
  let rotX = 0;
  let rotY = 0;

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragCardStartX = 0;
  let dragCardStartY = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let pointerVelX = 0;
  let pointerVelY = 0;
  let lastTime = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
  let idleTime = 0;
  let isFlipped = false;

  function updatePhysics(dt) {
    anchor.x = width / 2;
    anchor.y = 0;

    if (isDragging) {
      idleTime = 0;
    } else {
      idleTime += dt;

      // Natural idle ambient breeze
      const breezeX = Math.sin(idleTime * 1.5) * 1.2;
      const breezeY = Math.cos(idleTime * 1.1) * 0.6;

      const currentAttachX = posX;
      const currentAttachY = posY - cardAttachmentOffsetY;

      // Spring restoring force pulling back to resting hanging point
      const fx = (anchor.x + breezeX - currentAttachX) * 0.055;
      const fy = (restAttachmentY + breezeY - currentAttachY) * 0.055 + 0.42;

      velX = (velX + fx) * 0.92;
      velY = (velY + fy) * 0.92;

      posX += velX;
      posY += velY;

      // Pendulum angular restoration
      const dx = currentAttachX - anchor.x;
      const dy = Math.max(30, currentAttachY - anchor.y);
      const targetAngle = Math.atan2(dx, dy) * 0.85;
      const angleForce = (targetAngle - angle) * 0.065;
      angleVel = (angleVel + angleForce) * 0.88;
      angle += angleVel;

      // 3D dynamic card tilt
      rotY = velX * 1.8 + dx * 0.06;
      rotX = -(velY * 1.5 + (currentAttachY - restAttachmentY) * 0.06);
    }

    // Safety boundary clamping inside stage
    posX = Math.max(30, Math.min(width - 30, posX));
    posY = Math.max(cardAttachmentOffsetY + 20, Math.min(height - 50, posY));

    // Update DOM Card Position and 3D Transform
    const cardHalfW = 115;
    const cardLeft = posX - cardHalfW;
    const cardTop = posY;

    const angleDeg = (angle * 180 / Math.PI).toFixed(2);
    const rotXDeg = Math.max(-30, Math.min(30, rotX)).toFixed(2);
    const rotYDeg = Math.max(-30, Math.min(30, rotY)).toFixed(2);

    if (card && card.style) {
      card.style.transform = `translate3d(${cardLeft - (width / 2 - cardHalfW)}px, ${cardTop - 130}px, 0px) rotateZ(${angleDeg}deg) rotateX(${rotXDeg}deg) rotateY(${rotYDeg}deg)`;
      const glareAngle = (125 + rotY * 2).toFixed(1);
      if (typeof card.style.setProperty === 'function') {
        card.style.setProperty('--glare-angle', `${glareAngle}deg`);
      }
    }

    // Render ribbon canvas
    drawRibbon();
  }

  function drawRibbon() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    const P0x = anchor.x;
    const P0y = 0;
    const P3x = posX;
    const P3y = posY - cardAttachmentOffsetY; // Attachment point inside top of D-ring

    const chordDx = P3x - P0x;
    const chordDy = P3y - P0y;
    const chordDist = Math.hypot(chordDx, chordDy) || 1;

    // Cubic Bezier Control Points
    // Top control point: drops vertically from anchor
    const cp1Dist = chordDist * 0.38;
    const cp1x = P0x;
    const cp1y = P0y + cp1Dist;

    // Bottom control point: smoothly aligns with the card/clip tilt angle (angle)
    const cp2Dist = chordDist * 0.35;
    const cp2x = P3x - Math.sin(angle) * cp2Dist;
    const cp2y = P3y - Math.cos(angle) * cp2Dist;

    // Cubic Bezier evaluation function
    function getBezier(t) {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;

      const bx = uuu * P0x + 3 * uu * t * cp1x + 3 * u * tt * cp2x + ttt * P3x;
      const by = uuu * P0y + 3 * uu * t * cp1y + 3 * u * tt * cp2y + ttt * P3y;

      // Derivative (tangent)
      const tx = 3 * uu * (cp1x - P0x) + 6 * u * t * (cp2x - cp1x) + 3 * tt * (P3x - cp2x);
      const ty = 3 * uu * (cp1y - P0y) + 6 * u * t * (cp2y - cp1y) + 3 * tt * (P3y - cp2y);
      const tLen = Math.hypot(tx, ty) || 1;

      // Normal vector (-ty, tx)
      const nx = -ty / tLen;
      const ny = tx / tLen;
      const tanAngle = Math.atan2(ty, tx);

      return { x: bx, y: by, nx, ny, tx: tx / tLen, ty: ty / tLen, angle: tanAngle };
    }

    const W = 28; // 28px strap width (matches D-ring loop width)
    const halfW = W / 2;
    const segments = 32;

    const leftPts = [];
    const rightPts = [];

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const pt = getBezier(t);
      leftPts.push({ x: pt.x + pt.nx * halfW, y: pt.y + pt.ny * halfW });
      rightPts.push({ x: pt.x - pt.nx * halfW, y: pt.y - pt.ny * halfW });
    }

    // 1. Soft Drop Shadow
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i <= segments; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
    for (let i = segments; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
    ctx.closePath();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fill();
    ctx.restore();

    // 2. Base Ribbon Body (Matte Black Webbing with Lateral Shading)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i <= segments; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
    for (let i = segments; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
    ctx.closePath();

    // Longitudinal & Cross Gradient
    if (typeof ctx.createLinearGradient === 'function') {
      const strapGrad = ctx.createLinearGradient(P0x - halfW, 0, P0x + halfW, 0);
      strapGrad.addColorStop(0, '#060807');
      strapGrad.addColorStop(0.12, '#141815');
      strapGrad.addColorStop(0.5, '#1e2420');
      strapGrad.addColorStop(0.88, '#141815');
      strapGrad.addColorStop(1, '#060807');
      ctx.fillStyle = strapGrad;
    } else {
      ctx.fillStyle = '#141815';
    }
    ctx.fill();

    // Outer Edge Piping / Stitches
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.stroke();
    ctx.restore();

    // 3. Longitudinal Subtle Texture Lines (Woven Webbing Feel)
    ctx.save();
    for (const offset of [-6, 6]) {
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const pt = getBezier(t);
        const px = pt.x + pt.nx * offset;
        const py = pt.y + pt.ny * offset;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.stroke();
    }
    ctx.restore();

    // 4. White Geometric Atom Emblem (Centered at t = 0.50)
    const midPt = getBezier(0.50);
    ctx.save();
    ctx.translate(midPt.x, midPt.y);
    ctx.rotate(midPt.angle - Math.PI / 2);

    ctx.shadowColor = 'rgba(255, 255, 255, 0.3)';
    ctx.shadowBlur = 8;

    const embR = 9.5;
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 4 Intersecting Rotated Loops (forming 8 lobes)
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 4);
      ctx.beginPath();
      if (typeof ctx.ellipse === 'function') {
        ctx.ellipse(0, 0, embR * 0.42, embR, 0, 0, Math.PI * 2);
      } else {
        ctx.arc(0, 0, embR, 0, Math.PI * 2);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Core bright circle
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // 5. Bottom Hem Loop wrapping through D-Ring
    ctx.save();
    ctx.translate(P3x, P3y);
    ctx.rotate(angle);

    // Hem wrap rectangle
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(-halfW, -3, W, 7, 2);
    } else {
      ctx.rect(-halfW, -3, W, 7);
    }
    ctx.fillStyle = '#0a0d0b';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.stroke();

    // Bar-tack safety stitch across hem
    ctx.beginPath();
    ctx.moveTo(-halfW + 3, 0);
    ctx.lineTo(halfW - 3, 0);
    if (typeof ctx.setLineDash === 'function') {
      ctx.setLineDash([2.5, 2]);
    }
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.stroke();
    if (typeof ctx.setLineDash === 'function') {
      ctx.setLineDash([]);
    }

    ctx.restore();
  }

  // Animation Frame Loop
  let lanyardRaf = 0;
  function loop(now) {
    lanyardRaf = 0;
    const curTime = now || ((typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now());
    const dt = Math.min(0.05, (curTime - lastTime) / 1000);
    lastTime = curTime;
    updatePhysics(dt);
    if (!document.hidden && typeof requestAnimationFrame === 'function') {
      lanyardRaf = requestAnimationFrame(loop);
    }
  }
  if (typeof requestAnimationFrame === 'function') {
    lanyardRaf = requestAnimationFrame(loop);
  }
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (lanyardRaf && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(lanyardRaf);
          lanyardRaf = 0;
        }
      } else if (!lanyardRaf && typeof requestAnimationFrame === 'function') {
        lastTime = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
        lanyardRaf = requestAnimationFrame(loop);
      }
    });
  }

  // Pointer / Drag Interaction Handlers with Elastic Tension Constraint
  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    isDragging = true;
    dragStartX = e.clientX || 0;
    dragStartY = e.clientY || 0;
    dragCardStartX = posX;
    dragCardStartY = posY;
    lastPointerX = e.clientX || 0;
    lastPointerY = e.clientY || 0;
    pointerVelX = 0;
    pointerVelY = 0;

    const hint = document.getElementById('lanyardHint');
    if (hint) hint.style.opacity = '0';

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    }
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const clientX = e.clientX || 0;
    const clientY = e.clientY || 0;
    const dx = clientX - dragStartX;
    const dy = clientY - dragStartY;

    const rawX = dragCardStartX + dx;
    const rawY = dragCardStartY + dy;
    const rawAttachX = rawX;
    const rawAttachY = rawY - cardAttachmentOffsetY;

    // Elastic Ribbon Length Constraint
    const rawDist = Math.hypot(rawAttachX - anchor.x, rawAttachY - anchor.y) || 1;
    const maxStrapLen = 165;

    if (rawDist > maxStrapLen) {
      const excess = rawDist - maxStrapLen;
      const clampedDist = maxStrapLen + excess * 0.22;
      posX = anchor.x + ((rawAttachX - anchor.x) / rawDist) * clampedDist;
      posY = cardAttachmentOffsetY + ((rawAttachY - anchor.y) / rawDist) * clampedDist;
    } else {
      posX = rawX;
      posY = rawY;
    }

    pointerVelX = clientX - lastPointerX;
    pointerVelY = clientY - lastPointerY;
    lastPointerX = clientX;
    lastPointerY = clientY;

    // Smooth responsive angle and tilt during drag
    angle = Math.atan2(posX - anchor.x, Math.max(30, (posY - cardAttachmentOffsetY) - anchor.y)) * 0.82;
    rotY = Math.max(-28, Math.min(28, pointerVelX * 1.8));
    rotX = Math.max(-28, Math.min(28, -pointerVelY * 1.8));
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    // Fling momentum on release
    velX = Math.max(-22, Math.min(22, pointerVelX * 1.4));
    velY = Math.max(-22, Math.min(22, pointerVelY * 1.4));
    angleVel = pointerVelX * 0.018;

    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    }
  }

  card.addEventListener('pointerdown', onPointerDown);

  // Flip Card on Click / Touch Tap
  card.addEventListener('click', e => {
    if (e.target && typeof e.target.closest === 'function' && e.target.closest('.card-flip-btn')) {
      return; // Handled by dedicated button listener
    }
    const clientX = (e.clientX !== undefined) ? e.clientX : dragStartX;
    const clientY = (e.clientY !== undefined) ? e.clientY : dragStartY;
    const dist = Math.hypot(clientX - dragStartX, clientY - dragStartY);
    if (isNaN(dist) || dist < 10) {
      isFlipped = !isFlipped;
      card.classList.toggle('flipped', isFlipped);
    }
  });

  // Explicit Flip Buttons
  const flipBtns = card.querySelectorAll('.card-flip-btn');
  if (flipBtns && flipBtns.forEach) {
    flipBtns.forEach(btn => {
      btn.addEventListener('click', e => {
        if (e.stopPropagation) e.stopPropagation();
        isFlipped = !isFlipped;
        card.classList.toggle('flipped', isFlipped);
      });
    });
  }

  // Keyboard accessibility
  card.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      isFlipped = !isFlipped;
      card.classList.toggle('flipped', isFlipped);
    }
    if (e.key === 'ArrowLeft') {
      velX -= 12;
      angleVel -= 0.15;
    }
    if (e.key === 'ArrowRight') {
      velX += 12;
      angleVel += 0.15;
    }
    if (e.key === 'ArrowUp') {
      velY -= 10;
    }
    if (e.key === 'ArrowDown') {
      velY += 10;
    }
  });
}

// Initialize Interactive Features
initPreloader();
initLanyard();
initCvModal();
initCaseModals();
  initCosmosIntegration();
initTermsModal();
initCredentialsModal();
initCopyButtons();

initTiltCards();
initScrollspy();
initScrollReveal();
initCat3D();

// ==========================================================================
// Cyber-Industrial Dynamic Background Engine
// Quantum Data Grid + Kinetic Particle Physics + Dynamic Shockwaves + LERP Themes
// ==========================================================================
function initCyberBackgroundEngine() {
  const canvas = document.getElementById('cyber-canvas');
  if (!canvas) return;

  const ctx = (typeof canvas.getContext === 'function') ? canvas.getContext('2d', { alpha: true }) : null;
  if (!ctx) return;

  let width = (typeof window !== 'undefined') ? window.innerWidth : 1200;
  let height = (typeof window !== 'undefined') ? window.innerHeight : 800;
  let dpr = 1;

  // Grid & Space Metrics
  let cellSize = 48;
  let cols = 0;
  let rows = 0;
  let scrollY = (typeof window !== 'undefined') ? (window.scrollY || window.pageYOffset || 0) : 0;
  let targetScrollY = scrollY;

  // Animation & Physics Arrays
  let particles = [];
  let shockwaves = [];
  let animId = null;
  let lastTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  let lastInteractionTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  let lastAmbientPulseTime = 0;

  const pointer = {
    x: -9999,
    y: -9999,
    targetX: -9999,
    targetY: -9999,
    active: false,
    radius: 145,
    speed: 0
  };

  // Color & Theme Multi-palette (RGB values for smooth LERP)
  const themeProfiles = {
    '': {
      r: 201, g: 255, b: 98,       // Neon Lime (Default)
      secR: 128, secG: 229, secB: 255,
      gridAlpha: 0.024,
      crossAlpha: 0.08,
      nodeGlow: 0.85
    },
    'cyan': {
      r: 123, g: 238, b: 255,     // Cyber Cyan
      secR: 201, secG: 255, secB: 98,
      gridAlpha: 0.022,
      crossAlpha: 0.07,
      nodeGlow: 0.80
    },
    'amber': {
      r: 255, g: 206, b: 100,     // Industrial Amber
      secR: 255, secG: 133, secB: 109,
      gridAlpha: 0.026,
      crossAlpha: 0.09,
      nodeGlow: 0.90
    }
  };

  let currentColor = { r: 201, g: 255, b: 98, secR: 128, secG: 229, secB: 255, gridAlpha: 0.024, crossAlpha: 0.08, nodeGlow: 0.85 };
  let targetColor = { ...currentColor };

  function updateThemeColors() {
    const activeTheme = (document.body && document.body.dataset.theme) || '';
    const prof = themeProfiles[activeTheme] || themeProfiles[''];
    targetColor = { ...prof };
  }

  // --- Kinetic Particle Model (Data & Operations) ---
  class KineticNode {
    constructor() {
      this.init(true);
    }

    init(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : (Math.random() > 0.5 ? -20 : height + 20);
      this.originX = this.x;
      this.originY = this.y;

      // Depth layers: 1 = Far, 2 = Mid, 3 = Near
      const depthTier = Math.random();
      if (depthTier < 0.40) {
        this.depth = 1;
        this.radius = 1.0 + Math.random() * 0.6;
        this.baseAlpha = 0.20 + Math.random() * 0.15;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.parallaxFactor = 0.02;
      } else if (depthTier < 0.80) {
        this.depth = 2;
        this.radius = 1.5 + Math.random() * 0.8;
        this.baseAlpha = 0.45 + Math.random() * 0.20;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.parallaxFactor = 0.05;
      } else {
        this.depth = 3;
        this.radius = 2.2 + Math.random() * 1.0;
        this.baseAlpha = 0.75 + Math.random() * 0.25;
        this.vx = (Math.random() - 0.5) * 0.65;
        this.vy = (Math.random() - 0.5) * 0.65;
        this.parallaxFactor = 0.085;
      }

      this.repelVx = 0;
      this.repelVy = 0;
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.pulseSpeed = 0.02 + Math.random() * 0.03;
      this.isSignal = Math.random() < 0.25;
    }

    update(dt, isReducedMotion) {
      const motionRate = isReducedMotion ? 0.12 : 1.0;

      // Natural kinetic drifting
      this.pulsePhase += this.pulseSpeed * motionRate * dt;
      this.x += (this.vx + Math.sin(this.pulsePhase) * 0.12) * motionRate * dt;
      this.y += (this.vy + Math.cos(this.pulsePhase) * 0.12) * motionRate * dt;

      // Magnetic Repulsion from Cursor
      if (pointer.active && !isReducedMotion) {
        const dx = this.x - pointer.x;
        const dy = this.y - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < pointer.radius && dist > 1) {
          const repelForce = (1 - (dist / pointer.radius)) * (this.depth === 3 ? 3.8 : 2.4);
          const angle = Math.atan2(dy, dx);
          this.repelVx += Math.cos(angle) * repelForce * 0.75;
          this.repelVy += Math.sin(angle) * repelForce * 0.75;
        }
      }

      // Physics Shockwave Influence
      for (let i = 0; i < shockwaves.length; i++) {
        const sw = shockwaves[i];
        const sDx = this.x - sw.x;
        const sDy = this.y - sw.y;
        const sDist = Math.hypot(sDx, sDy);
        const waveDelta = Math.abs(sDist - sw.radius);

        if (waveDelta < sw.width) {
          const waveFactor = (1 - (waveDelta / sw.width)) * sw.strength;
          const sAngle = Math.atan2(sDy, sDx);
          const push = waveFactor * 4.5 * (this.depth / 2);
          this.repelVx += Math.cos(sAngle) * push;
          this.repelVy += Math.sin(sAngle) * push;
        }
      }

      // Damping & application of repulsion momentum
      this.x += this.repelVx * dt;
      this.y += this.repelVy * dt;
      this.repelVx *= 0.90;
      this.repelVy *= 0.90;

      // Screen boundary wrapping
      const margin = 40;
      if (this.x < -margin) this.x = width + margin;
      if (this.x > width + margin) this.x = -margin;
      if (this.y < -margin) this.y = height + margin;
      if (this.y > height + margin) this.y = -margin;
    }
  }

  function resize() {
    dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
    width = (typeof window !== 'undefined') ? window.innerWidth : 1200;
    height = (typeof window !== 'undefined') ? window.innerHeight : 800;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    cellSize = width < 768 ? 54 : 48;
    cols = Math.ceil(width / cellSize) + 1;
    rows = Math.ceil(height / cellSize) + 1;

    // Allocate balanced particle count (approx 38 on mobile, 60 on desktop)
    const targetCount = width < 768 ? 36 : 58;
    particles = [];
    for (let i = 0; i < targetCount; i++) {
      particles.push(new KineticNode());
    }
  }

  function addShockwave(x, y, intensity = 1.0) {
    const maxRadius = Math.min(width, height) * 0.65;
    shockwaves.push({
      x,
      y,
      radius: 5,
      maxRadius,
      width: 75,
      speed: 8.2,
      strength: intensity,
      birth: (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now()
    });

    if (shockwaves.length > 5) shockwaves.shift();
  }

  function recordActivity() {
    lastInteractionTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  // Pointer & Scroll Event Handlers
  window.addEventListener('pointermove', e => {
    pointer.targetX = e.clientX;
    pointer.targetY = e.clientY;
    pointer.active = true;
    recordActivity();
  }, { passive: true });

  window.addEventListener('pointerdown', e => {
    addShockwave(e.clientX, e.clientY, 1.15);
    recordActivity();
  }, { passive: true });

  window.addEventListener('scroll', () => {
    targetScrollY = (typeof window !== 'undefined') ? (window.scrollY || window.pageYOffset || 0) : 0;
    recordActivity();
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  // Global Bridge Trigger methods
  window.__triggerRipple = function(x, y, intensity) {
    const posX = x !== undefined ? x : width * 0.5;
    const posY = y !== undefined ? y : height * 0.45;
    addShockwave(posX, posY, intensity || 1.2);
  };

  window.__boostCyberMatrix = function() {
    addShockwave(width * 0.5, height * 0.5, 1.6);
    particles.forEach(p => {
      p.repelVx += (Math.random() - 0.5) * 6;
      p.repelVy += (Math.random() - 0.5) * 6;
    });
  };
  window.__boostBinaryMatrix = window.__boostCyberMatrix;

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 80);
  });

  const themeObs = new MutationObserver(() => updateThemeColors());
  if (document.body) {
    themeObs.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
  }

  resize();
  updateThemeColors();
  currentColor = { ...targetColor };

  // --- Main 60 FPS Render Loop ---
  function render(now) {
    const curTime = now || ((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now());
    const elapsed = Math.max(1, curTime - lastTime);
    lastTime = curTime;
    const dt = Math.min(Math.max(elapsed / 16.667, 0.1), 2.5);

    const isReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Smooth Scroll Parallax tracking
    scrollY += (targetScrollY - scrollY) * 0.12;

    // Smooth LERP Multi-Theme Color Interpolation
    currentColor.r += (targetColor.r - currentColor.r) * 0.08;
    currentColor.g += (targetColor.g - currentColor.g) * 0.08;
    currentColor.b += (targetColor.b - currentColor.b) * 0.08;
    currentColor.secR += (targetColor.secR - currentColor.secR) * 0.08;
    currentColor.secG += (targetColor.secG - currentColor.secG) * 0.08;
    currentColor.secB += (targetColor.secB - currentColor.secB) * 0.08;
    currentColor.gridAlpha += (targetColor.gridAlpha - currentColor.gridAlpha) * 0.08;
    currentColor.crossAlpha += (targetColor.crossAlpha - currentColor.crossAlpha) * 0.08;

    const cr = Math.round(currentColor.r);
    const cg = Math.round(currentColor.g);
    const cb = Math.round(currentColor.b);
    const sr = Math.round(currentColor.secR);
    const sg = Math.round(currentColor.secG);
    const sb = Math.round(currentColor.secB);

    // Pointer smoothing
    if (pointer.active) {
      pointer.x += (pointer.targetX - pointer.x) * 0.28;
      pointer.y += (pointer.targetY - pointer.y) * 0.28;
    } else {
      pointer.x = -9999;
      pointer.y = -9999;
    }

    // Ambient Idle Breathing Pulse (every 5.5s of user inactivity)
    const isIdle = (curTime - lastInteractionTime) > 4200;
    if (isIdle && (curTime - lastAmbientPulseTime > 6500) && !isReducedMotion) {
      lastAmbientPulseTime = curTime;
      const ambX = width * (0.25 + Math.random() * 0.50);
      const ambY = height * (0.25 + Math.random() * 0.50);
      addShockwave(ambX, ambY, 0.45);
    }

    // Clear Canvas Viewport
    ctx.clearRect(0, 0, width, height);

    // -------------------------------------------------------------
    // 1. RENDER QUANTUM COORDINATE GRID & CROSSHAIRS
    // -------------------------------------------------------------
    const gridYOffset = (scrollY * 0.04) % cellSize;

    // Grid Lines
    ctx.beginPath();
    for (let c = 0; c < cols; c++) {
      const gx = c * cellSize;
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
    }
    for (let r = -1; r < rows; r++) {
      const gy = r * cellSize + gridYOffset;
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
    }
    ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${currentColor.gridAlpha.toFixed(4)})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // Intersection Crosshairs `+` and Interactive Elastic / Gravitational Deformation
    const gravRadius = width < 768 ? 120 : 160;
    const gravRadiusSq = gravRadius * gravRadius;
    const maxGravDeflect = isReducedMotion ? 1.8 : 11.5;
    const crossSize = 3.5;

    for (let r = -1; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * cellSize;
        const cy = r * cellSize + gridYOffset;

        let dispX = 0;
        let dispY = 0;
        let crossIntensity = 0;

        // 1. Deformación gravitatoria ante puntero (Move/Touch)
        if (pointer.active) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < gravRadiusSq && distSq > 1) {
            const pDist = Math.sqrt(distSq);
            const factor = Math.sin((1 - (pDist / gravRadius)) * Math.PI * 0.5);
            const pull = factor * maxGravDeflect;
            dispX += (dx / pDist) * pull;
            dispY += (dy / pDist) * pull;
            crossIntensity = Math.max(crossIntensity, factor * 0.48);
          }
        }

        // 2. Deformación elástica dinámica ante ondas de choque (Click/Tap/Ripple)
        for (let i = 0; i < shockwaves.length; i++) {
          const sw = shockwaves[i];
          const sDx = cx - sw.x;
          const sDy = cy - sw.y;
          const sDistSq = sDx * sDx + sDy * sDy;
          const sDist = Math.sqrt(sDistSq) || 1;
          const sDelta = Math.abs(sDist - sw.radius);
          if (sDelta < sw.width) {
            const swFactor = Math.sin((1 - (sDelta / sw.width)) * Math.PI) * sw.strength;
            const push = swFactor * (isReducedMotion ? 1.2 : 8.5);
            dispX += (sDx / sDist) * push;
            dispY += (sDy / sDist) * push;
            if (swFactor * 0.6 > crossIntensity) crossIntensity = swFactor * 0.6;
          }
        }

        const finalX = cx + dispX;
        const finalY = cy + dispY;

        const baseAlpha = (c % 2 === 0 && r % 2 === 0) ? currentColor.crossAlpha : currentColor.crossAlpha * 0.5;
        const finalAlpha = Math.min(0.90, baseAlpha + crossIntensity);

        if (finalAlpha > 0.02) {
          ctx.beginPath();
          ctx.moveTo(finalX - crossSize, finalY);
          ctx.lineTo(finalX + crossSize, finalY);
          ctx.moveTo(finalX, finalY - crossSize);
          ctx.lineTo(finalX, finalY + crossSize);
          ctx.strokeStyle = crossIntensity > 0.15 
            ? `rgba(255, 255, 255, ${finalAlpha.toFixed(3)})` 
            : `rgba(${cr}, ${cg}, ${cb}, ${finalAlpha.toFixed(3)})`;
          ctx.lineWidth = crossIntensity > 0.15 ? 1.15 : 0.75;
          ctx.stroke();
        }
      }
    }

    // -------------------------------------------------------------
    // 2. RENDER SHOCKWAVE EXPANSION RINGS
    // -------------------------------------------------------------
    for (let s = shockwaves.length - 1; s >= 0; s--) {
      const sw = shockwaves[s];
      sw.radius += sw.speed * dt;
      sw.strength = Math.max(0, 1 - (sw.radius / sw.maxRadius));

      if (sw.strength <= 0 || sw.radius > sw.maxRadius) {
        shockwaves.splice(s, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${(sw.strength * 0.28).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, 0.6)`;
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.restore();
    }

    // -------------------------------------------------------------
    // 3. RENDER KINETIC PARTICLES & DATA LINKS
    // -------------------------------------------------------------
    // Update and calculate positions with parallax
    const renderedNodes = [];
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.update(dt, isReducedMotion);
      const renderY = p.y - (scrollY * p.parallaxFactor);
      renderedNodes.push({ node: p, rx: p.x, ry: renderY });
    }

    // Render Data Link & Dynamic Constellation Connections
    const linkDistThreshold = width < 768 ? 80 : 108;
    const linkDistSq = linkDistThreshold * linkDistThreshold;
    const cursorConstellationRadius = width < 768 ? 115 : 155;
    const cursorConstellationRadiusSq = cursorConstellationRadius * cursorConstellationRadius;

    ctx.lineWidth = 0.65;

    // 1. Enlaces reactivos de constelación directos hacia el cursor activo
    if (pointer.active && !isReducedMotion) {
      for (let i = 0; i < renderedNodes.length; i++) {
        const n = renderedNodes[i];
        const dx = n.rx - pointer.x;
        const dy = n.ry - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < cursorConstellationRadiusSq) {
          const dist = Math.sqrt(distSq);
          const cursorLinkAlpha = Math.min(0.35, (1 - (dist / cursorConstellationRadius)) * 0.35 * (n.node.depth / 2));
          if (cursorLinkAlpha > 0.015) {
            ctx.beginPath();
            ctx.moveTo(n.rx, n.ry);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${cursorLinkAlpha.toFixed(3)})`;
            ctx.stroke();
          }
        }
      }
    }

    // 2. Enlaces inter-partículas enriquecidos (constelación de nodos cuánticos)
    for (let i = 0; i < renderedNodes.length; i++) {
      const nA = renderedNodes[i];
      if (nA.node.depth === 1) continue; // Capa lejana no satura con líneas pesadas

      for (let j = i + 1; j < renderedNodes.length; j++) {
        const nB = renderedNodes[j];
        const dx = nA.rx - nB.rx;
        const dy = nA.ry - nB.ry;
        const distSq = dx * dx + dy * dy;

        if (distSq < linkDistSq) {
          const dist = Math.sqrt(distSq);
          const linkFactor = Math.pow(1 - (dist / linkDistThreshold), 1.5);
          const linkAlpha = linkFactor * (nA.node.baseAlpha * nB.node.baseAlpha * 0.42);
          if (linkAlpha > 0.012) {
            ctx.beginPath();
            ctx.moveTo(nA.rx, nA.ry);
            ctx.lineTo(nB.rx, nB.ry);
            ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${linkAlpha.toFixed(3)})`;
            ctx.stroke();
          }
        }
      }
    }

    // Render Nodes (Points & Soft Glows)
    for (let i = 0; i < renderedNodes.length; i++) {
      const { node: p, rx, ry } = renderedNodes[i];

      let hoverExcitation = 0;
      if (pointer.active) {
        const pDist = Math.hypot(rx - pointer.x, ry - pointer.y);
        if (pDist < pointer.radius) {
          hoverExcitation = (1 - (pDist / pointer.radius)) * 0.45;
        }
      }

      const finalAlpha = Math.min(1.0, p.baseAlpha + hoverExcitation);

      // Node Body
      ctx.beginPath();
      ctx.arc(rx, ry, p.radius * (hoverExcitation > 0.2 ? 1.3 : 1.0), 0, Math.PI * 2);
      
      if (p.depth === 3 || hoverExcitation > 0.25) {
        ctx.fillStyle = `rgba(255, 255, 255, ${finalAlpha.toFixed(3)})`;
        ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, 0.8)`;
        ctx.shadowBlur = 6;
      } else {
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${finalAlpha.toFixed(3)})`;
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
      }
      ctx.fill();

      // Outer micro-halo on near signal nodes
      if (p.isSignal && p.depth >= 2 && !isReducedMotion) {
        const haloAlpha = (Math.sin(p.pulsePhase) * 0.5 + 0.5) * 0.18;
        if (haloAlpha > 0.02) {
          ctx.beginPath();
          ctx.arc(rx, ry, p.radius * 3.0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${haloAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(render);
  }

  // Initial welcome ambient shockwave
  setTimeout(() => {
    addShockwave(width * 0.5, height * 0.38, 0.9);
  }, 900);

  // Visibility and Performance throttling
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animId) cancelAnimationFrame(animId);
      animId = null;
    } else {
      lastTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      if (!animId) animId = requestAnimationFrame(render);
    }
  });

  animId = requestAnimationFrame(render);
}

// ==========================================================================
// Asciify ASCII Lens Background (Canvas UI — https://canvasui.dev/docs/components/asciify)
// Background Layer 3: an animated art canvas (aurora gradients, quantum plus
// grid, tech wordmark) that the vendored Canvas UI engine captures and redraws
// as ASCII glyphs inside a soft lens following the cursor.
// Requires vendor/asciify-vanilla.js (window.CanvasUIAsciify) + WebGL2. The
// layer is hidden and the classic cyber background stays untouched when the
// engine or WebGL2 is unavailable (test sandboxes, old browsers).
// ==========================================================================
function initAsciifyBackground() {
  const api = (typeof window !== 'undefined') && window.CanvasUIAsciify;
  const layer = document.getElementById('asciify-layer');
  const content = document.getElementById('asciify-content');
  const artCanvas = document.getElementById('asciify-art');
  const output = document.getElementById('asciify-canvas');
  if (!api || !layer || !content || !artCanvas || !output) return;

  // WebGL2 gate — without it the ASCII lens cannot render; keep the site's
  // existing background untouched instead of adding a partial layer.
  let glAvailable = false;
  try { glAvailable = !!output.getContext('webgl2'); } catch (err) { glAvailable = false; }
  if (!glAvailable) {
    layer.style.display = 'none';
    return;
  }

  const artCtx = (typeof artCanvas.getContext === 'function') ? artCanvas.getContext('2d', { alpha: true }) : null;
  if (!artCtx) {
    layer.style.display = 'none';
    return;
  }

  // --- Theme palettes (RGB, mirrors themeProfiles of the cyber engine) ---
  const artPalettes = {
    '':      { bg: [13, 17, 14],  accent: [201, 255, 98],  secondary: [128, 229, 255] },
    cyan:    { bg: [9, 19, 22],   accent: [123, 238, 255], secondary: [201, 255, 98] },
    amber:   { bg: [22, 18, 13],  accent: [255, 206, 100], secondary: [255, 133, 109] }
  };
  const currentPal = { bg: [13, 17, 14], accent: [201, 255, 98], secondary: [128, 229, 255] };
  let targetPal = artPalettes[''];

  function resolvePalette() {
    const t = (document.body && document.body.dataset && document.body.dataset.theme) || '';
    targetPal = artPalettes[t] || artPalettes[''];
  }

  // --- Art canvas metrics (capped internal resolution; gradients stay soft) ---
  let artW = 0;
  let artH = 0;
  function resizeArt() {
    const vw = (typeof window !== 'undefined' && window.innerWidth) ? window.innerWidth : 1200;
    const vh = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 800;
    const cap = 1280;
    const s = Math.min(1, cap / Math.max(vw, 1));
    artW = Math.max(2, Math.round(vw * s));
    artH = Math.max(2, Math.round(vh * s));
    if (artCanvas.width !== artW || artCanvas.height !== artH) {
      artCanvas.width = artW;
      artCanvas.height = artH;
    }
  }

  // Deterministic decorative layout (stable across frames)
  const artBlobs = [
    { x: 0.24, y: 0.30, r: 0.52, a0: 0.34, a1: 0.12, ax: 0.045, ay: 0.06, sx: 0.11, sy: 0.07, px: 0.0,  py: 1.7,  secondary: false },
    { x: 0.78, y: 0.22, r: 0.42, a0: 0.26, a1: 0.09, ax: 0.06,  ay: 0.05, sx: 0.08, sy: 0.12, px: 2.3,  py: 0.4,  secondary: true },
    { x: 0.62, y: 0.74, r: 0.48, a0: 0.22, a1: 0.08, ax: 0.05,  ay: 0.07, sx: 0.09, sy: 0.06, px: 4.1,  py: 3.0,  secondary: false },
    { x: 0.12, y: 0.82, r: 0.38, a0: 0.16, a1: 0.06, ax: 0.07,  ay: 0.04, sx: 0.13, sy: 0.09, px: 1.2,  py: 5.1,  secondary: true }
  ];
  const artBits = [];
  (function seedBits() {
    let seed = 20260816;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }
    for (let i = 0; i < 14; i++) {
      artBits.push({
        x: 0.04 + rnd() * 0.92,
        y: 0.06 + rnd() * 0.88,
        len: 8 + Math.floor(rnd() * 22),
        alpha: 0.03 + rnd() * 0.05,
        speed: 0.4 + rnd() * 1.2
      });
    }
  })();

  const rgba = (rgb, a) => `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${a})`;
  const lerpPal = () => {
    for (let i = 0; i < 3; i++) {
      currentPal.bg[i] += (targetPal.bg[i] - currentPal.bg[i]) * 0.08;
      currentPal.accent[i] += (targetPal.accent[i] - currentPal.accent[i]) * 0.08;
      currentPal.secondary[i] += (targetPal.secondary[i] - currentPal.secondary[i]) * 0.08;
    }
  };

  function renderArt(tSec) {
    if (!artCtx) return;
    lerpPal();
    const w = artW;
    const h = artH;
    const t = tSec;

    // Base fill — mostly opaque so glyph coverage stays strong inside the lens
    artCtx.clearRect(0, 0, w, h);
    artCtx.fillStyle = rgba(currentPal.bg, 0.82);
    artCtx.fillRect(0, 0, w, h);

    // Drifting aurora gradients
    for (const b of artBlobs) {
      const cx = (b.x + Math.sin(t * b.sx + b.px) * b.ax) * w;
      const cy = (b.y + Math.cos(t * b.sy + b.py) * b.ay) * h;
      const rad = b.r * Math.min(w, h) * (1 + Math.sin(t * 0.07 + b.px) * 0.08);
      const col = b.secondary ? currentPal.secondary : currentPal.accent;
      const g = artCtx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rad, 4));
      g.addColorStop(0, rgba(col, b.a0));
      g.addColorStop(0.5, rgba(col, b.a1));
      g.addColorStop(1, rgba(col, 0));
      artCtx.fillStyle = g;
      artCtx.fillRect(0, 0, w, h);
    }

    // Quantum plus-grid
    artCtx.strokeStyle = rgba(currentPal.accent, 0.055);
    artCtx.lineWidth = 1;
    const cell = 96;
    const arm = 5;
    artCtx.beginPath();
    for (let gx = cell; gx < w; gx += cell) {
      for (let gy = cell; gy < h; gy += cell) {
        artCtx.moveTo(gx - arm, gy);
        artCtx.lineTo(gx + arm, gy);
        artCtx.moveTo(gx, gy - arm);
        artCtx.lineTo(gx, gy + arm);
      }
    }
    artCtx.stroke();

    // Scattered binary telemetry lines
    artCtx.font = `500 ${Math.max(10, Math.round(h * 0.014))}px "DM Mono", monospace`;
    artCtx.textBaseline = 'alphabetic';
    for (const bit of artBits) {
      let s = '';
      for (let i = 0; i < bit.len; i++) s += (((i + Math.floor(t * bit.speed)) % 3) === 0) ? '1' : '0';
      artCtx.fillStyle = rgba(currentPal.accent, bit.alpha);
      artCtx.fillText(s, bit.x * w, bit.y * h);
    }

    // Tech wordmark — becomes crisp readable ASCII inside the lens
    const wm = 'DATA·OPS·AUTOMATION';
    const wm2 = '// SUPPLY CHAIN · AI · BPMN';
    artCtx.textAlign = 'center';
    artCtx.font = `700 ${Math.max(24, Math.round(h * 0.115))}px "DM Mono", monospace`;
    artCtx.fillStyle = rgba(currentPal.accent, 0.11);
    artCtx.fillText(wm, w * 0.5, h * 0.46);
    artCtx.font = `500 ${Math.max(12, Math.round(h * 0.026))}px "DM Mono", monospace`;
    artCtx.fillStyle = rgba(currentPal.secondary, 0.09);
    artCtx.fillText(wm2, w * 0.5, h * 0.545);
    artCtx.textAlign = 'left';
  }

  // --- Asciify engine instance ---
  let asciify = null;
  try {
    const source = document.createElement('canvas');
    asciify = api.createAsciify(
      { source: source, content: content, output: output },
      {
        radius: ((typeof window !== 'undefined' && window.innerWidth < 720) ? 0.26 : 0.34),
        softness: 1,
        scale: 2,
        spacing: 1,
        charset: 'ascii',
        background: 'auto',
        backgroundOpacity: 0.92,
        contrast: 1.15,
        brightness: 0.06,
        strength: 1,
        baseStrength: 0,
        followSpeed: 4,
        glow: 0.8,
        aberration: 0.6
      }
    );
  } catch (err) {
    asciify = null;
  }
  if (!asciify) output.style.display = 'none';

  // --- Render loop (10 fps art; engine refreshes texture on capture) ---
  const ART_INTERVAL = 100;
  const reducedMotion = (typeof window !== 'undefined' && window.matchMedia)
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  const startTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  let lastArt = 0;
  let artRaf = 0;

  function artLoop(now) {
    artRaf = requestAnimationFrame(artLoop);
    if (now - lastArt < ART_INTERVAL) return;
    lastArt = now;
    renderArt((now - startTime) / 1000);
    if (asciify) asciify.refresh();
  }

  function startArtLoop() {
    if (reducedMotion) {
      renderArt(0);
      if (asciify) asciify.refresh();
      return;
    }
    artRaf = requestAnimationFrame(artLoop);
  }

  // Theme shifts: retarget palette and force the engine to re-read the
  // backing color + recapture the art with new colors.
  resolvePalette();
  if (typeof MutationObserver !== 'undefined') {
    const themeObs = new MutationObserver(() => {
      resolvePalette();
      if (asciify) asciify.resize();
    });
    themeObs.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // Debounced window resize
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeArt();
      renderArt(reducedMotion ? 0 : ((performance.now() - startTime) / 1000));
      if (asciify) asciify.resize();
    }, 200);
  }, { passive: true });

  // Visibility throttling (mirrors the cyber engine pattern)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (artRaf) cancelAnimationFrame(artRaf);
      artRaf = 0;
    } else if (!reducedMotion && !artRaf) {
      lastArt = 0;
      artRaf = requestAnimationFrame(artLoop);
    }
  });

  resizeArt();
  startArtLoop();
}

// =========================================================================
// On-Demand Same-Origin Script Loader (CSP script-src 'self' compliant)
// =========================================================================
const dynamicScriptPromises = new Map();
const loadedScriptUrls = new Set();

function loadScriptOnce(src, isReady) {
  if (typeof isReady === 'function') {
    try {
      if (isReady()) {
        loadedScriptUrls.add(src);
        return Promise.resolve();
      }
    } catch (_) {}
  }
  if (loadedScriptUrls.has(src)) {
    return Promise.resolve();
  }
  if (dynamicScriptPromises.has(src)) {
    return dynamicScriptPromises.get(src);
  }
  if (typeof document === 'undefined' || !document.createElement || (!document.head && !document.body)) {
    return Promise.reject(new Error('Document unavailable to load ' + src));
  }

  const promise = new Promise((resolve, reject) => {
    const existing = typeof document.querySelector === 'function'
      ? document.querySelector(`script[data-lazy-src="${src}"]`)
      : null;
    if (existing) {
      if (existing.dataset && existing.dataset.loaded === 'true') {
        loadedScriptUrls.add(src);
        resolve();
        return;
      }
      existing.addEventListener('load', () => {
        if (existing.dataset) existing.dataset.loaded = 'true';
        loadedScriptUrls.add(src);
        resolve();
      }, { once: true });
      existing.addEventListener('error', () => {
        dynamicScriptPromises.delete(src);
        if (existing.parentNode && typeof existing.parentNode.removeChild === 'function') {
          try { existing.parentNode.removeChild(existing); } catch (_) {}
        }
        reject(new Error('Failed to load script: ' + src));
      }, { once: true });
      return;
    }

    const scriptEl = document.createElement('script');
    scriptEl.setAttribute('src', src);
    scriptEl.async = true;
    scriptEl.setAttribute('data-lazy-src', src);

    const onLoad = () => {
      if (scriptEl.dataset) scriptEl.dataset.loaded = 'true';
      loadedScriptUrls.add(src);
      resolve();
    };
    const onError = () => {
      dynamicScriptPromises.delete(src);
      if (scriptEl.parentNode && typeof scriptEl.parentNode.removeChild === 'function') {
        try { scriptEl.parentNode.removeChild(scriptEl); } catch (_) {}
      }
      reject(new Error('Failed to load script: ' + src));
    };

    scriptEl.addEventListener('load', onLoad, { once: true });
    scriptEl.addEventListener('error', onError, { once: true });
    (document.head || document.body).appendChild(scriptEl);
  });

  dynamicScriptPromises.set(src, promise);
  return promise;
}

function loadScriptsInOrder(descriptors) {
  let chain = Promise.resolve();
  for (let i = 0; i < descriptors.length; i++) {
    const { src, isReady } = descriptors[i];
    chain = chain.then(() => loadScriptOnce(src, isReady));
  }
  return chain;
}

function getMountThreeUiCrtFn() {
  if (typeof mountThreeUiCrt === 'function') return mountThreeUiCrt;
  if (typeof window !== 'undefined' && typeof window.mountThreeUiCrt === 'function') {
    return window.mountThreeUiCrt;
  }
  return null;
}

function loadCrtEngine() {
  return loadScriptOnce('vendor/crt-engine.js', () => Boolean(getMountThreeUiCrtFn()));
}

function loadCosmosEngines() {
  if (typeof window !== 'undefined' && window.CosmicAtlas) {
    return Promise.resolve();
  }
  return loadScriptsInOrder([
    { src: 'vendor/three.min.js', isReady: () => typeof window !== 'undefined' && typeof window.THREE !== 'undefined' },
    { src: 'vendor/OrbitControls.js', isReady: () => typeof window !== 'undefined' && Boolean(window.THREE && window.THREE.OrbitControls) },
    { src: 'vendor/cosmos-engine.js', isReady: () => typeof window !== 'undefined' && Boolean(window.CosmicAtlas) }
  ]);
}

function loadCat3DEngines() {
  if (typeof window !== 'undefined' && window.Cat3DMini && typeof window.Cat3DMini.mount === 'function') {
    return Promise.resolve();
  }
  return loadScriptsInOrder([
    { src: 'vendor/three.min.js', isReady: () => typeof window !== 'undefined' && typeof window.THREE !== 'undefined' },
    { src: 'cat3d-mini.js', isReady: () => typeof window !== 'undefined' && Boolean(window.Cat3DMini && typeof window.Cat3DMini.mount === 'function') }
  ]);
}

// =========================================================================
// ThreeUI CRT Fullscreen Optical Lens & WebGL Background Controller
// Fallout / RobCo Terminal Mode: Permanent authentic CRT experience
// =========================================================================
function initThreeUiCrtSystem() {
  const overlay = document.getElementById('crtScreenOverlay');
  const toggleBtn = document.getElementById('crtToggle');
  const powerBtn = document.getElementById('crtPowerBtn');
  const statusEl = document.getElementById('crtStatus');
  const host = document.getElementById('threeuiCrtBackground');
  const canvas = document.getElementById('threeuiCrtCanvas');
  const bootFlash = document.getElementById('crtBootFlash');

  // El modo visual CRT siempre inicia en OFF (vista moderna limpia con pantalla encendida).
  // Limpia cualquier clave heredada en localStorage (p. ej. guardada por una versión previa)
  // para que ningún navegador quede atrapado en modo CRT ON; solo se activa en sesión vía "crt on" / __toggleCrt(true).
  let isEnabled = false;

  try {
    localStorage.removeItem('portfolio_crt_enabled');
  } catch (_) {}

  // Update theme colors and dynamic phosphor hue for images & 3D canvases
  const updateThemeHues = () => {
    const curTheme = (typeof document !== 'undefined' && document.body) ? (document.body.getAttribute('data-theme') || '') : '';
    let imgHue = '80deg';
    let hueDeg = 0;
    if (curTheme === 'cyan') {
      imgHue = '140deg';
      hueDeg = 180;
    } else if (curTheme === 'amber') {
      imgHue = '10deg';
      hueDeg = 45;
    }
    if (typeof document !== 'undefined' && document.body) {
      document.body.style.setProperty('--crt-img-hue', imgHue);
    }
    return hueDeg;
  };

  // Lazy-load and mount ThreeUI CrtBackground only when CRT mode is enabled
  let crtInstance = null;
  const pendingCrtOptions = {};

  function mountCrtInstance() {
    if (crtInstance || !isEnabled) return crtInstance;
    const mountFn = getMountThreeUiCrtFn();
    if (host && canvas && mountFn) {
      const mountOptions = Object.assign({
        variant: 'terminal',
        showLog: false,
        speed: 1.00,
        typeSpeed: 1.00,
        motion: 1.00,
        hue: updateThemeHues(),
        saturation: 1.00,
        brightness: 1.00,
        opacity: 0.85
      }, pendingCrtOptions);
      if (!Object.prototype.hasOwnProperty.call(pendingCrtOptions, 'hue')) {
        mountOptions.hue = updateThemeHues();
      }
      crtInstance = mountFn(host, canvas, mountOptions);
    }
    return crtInstance;
  }

  function ensureCrtMounted() {
    if (crtInstance || !isEnabled) return crtInstance;
    if (getMountThreeUiCrtFn()) {
      return mountCrtInstance();
    }
    if (!host || !canvas) return null;
    loadCrtEngine()
      .then(() => {
        if (!isEnabled || crtInstance) return;
        mountCrtInstance();
        updateUiState();
      })
      .catch(() => {
        // Keep CSS CRT overlays active when WebGL engine cannot be loaded
      });
    return crtInstance;
  }

  // React to theme changes dynamically
  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.body) {
    const themeObserver = new MutationObserver(() => {
      const hue = updateThemeHues();
      pendingCrtOptions.hue = hue;
      if (crtInstance) {
        crtInstance.update({ hue });
      }
    });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
  }

  function triggerCrtBoot() {
    if (!bootFlash) return;
    bootFlash.classList.remove('is-booting');
    void bootFlash.offsetWidth; // Force reflow
    bootFlash.classList.add('is-booting');
    if (typeof playCrtBootSound === 'function') {
      playCrtBootSound();
    }
    setTimeout(() => {
      bootFlash.classList.remove('is-booting');
    }, 1250);
  }

  function updateUiState() {
    if (isEnabled) {
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.add('crt-active');
      }
      if (overlay) overlay.classList.remove('is-off');
      if (host) {
        host.classList.remove('is-off');
        host.style.display = 'block';
      }
      if (crtInstance) {
        crtInstance.resume();
      }
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', 'true');
        toggleBtn.title = lang === 'es' ? 'Desactivar monitor CRT (Vista moderna)' : 'Disable CRT monitor (Modern view)';
      }
      if (toggleBtn && statusEl) statusEl.textContent = 'ON';
    } else {
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('crt-active');
      }
      if (overlay) overlay.classList.add('is-off');
      if (host) {
        host.classList.add('is-off');
      }
      if (crtInstance) {
        crtInstance.pause();
      }
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', 'false');
        toggleBtn.title = lang === 'es' ? 'Activar monitor CRT (Efecto retro)' : 'Enable CRT monitor (Retro effect)';
      }
      if (toggleBtn && statusEl) statusEl.textContent = 'OFF';
    }
  }

  function setCrtState(enable) {
    isEnabled = typeof enable === 'boolean' ? enable : !isEnabled;
    try {
      localStorage.setItem('portfolio_crt_enabled', isEnabled ? 'true' : 'false');
    } catch (_) {}
    if (isEnabled) {
      ensureCrtMounted();
    }
    updateUiState();
    if (statusEl) {
      statusEl.textContent = isEnabled ? 'ON' : 'OFF';
    }
    if (powerBtn) {
      powerBtn.setAttribute('aria-pressed', isEnabled ? 'true' : 'false');
    }
    if (isEnabled) {
      triggerCrtBoot();
    }
    return isEnabled;
  }

  window.__toggleCrt = setCrtState;
  window.__replayCrtBoot = triggerCrtBoot;
  window.__crtSystem = {
    toggle: setCrtState,
    replayBoot: triggerCrtBoot,
    getState: () => isEnabled,
    setVariant: (variant) => {
      pendingCrtOptions.variant = variant;
      if (crtInstance) crtInstance.update({ variant });
    },
    updateOptions: (opts) => {
      if (opts && typeof opts === 'object') {
        Object.assign(pendingCrtOptions, opts);
      }
      if (crtInstance) crtInstance.update(opts);
    },
    getInstance: () => crtInstance
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => setCrtState());
  }

  updateUiState();
  updateThemeHues();
  if (statusEl) {
    statusEl.textContent = 'OFF';
  }
}

const initCrtFullscreenLens = initThreeUiCrtSystem;

// Initialize Cyber Background Engine + Asciify ASCII Lens + Fullscreen CRT Lens on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCyberBackgroundEngine);
  document.addEventListener('DOMContentLoaded', initAsciifyBackground);
  document.addEventListener('DOMContentLoaded', initCrtFullscreenLens);
} else {
  initCyberBackgroundEngine();
  initAsciifyBackground();
  initCrtFullscreenLens();
}


// =========================================================================
// Cosmic Atlas 3D Modal Controller
// =========================================================================
let cosmosOpenToken = 0;

function isCosmosModalOpen(modal) {
  return Boolean(modal && (modal.open || (typeof modal.hasAttribute === 'function' && modal.hasAttribute('open'))));
}

function setCosmosStatusMessage(container, message, isError = false) {
  if (!container) return;
  let statusEl = container.querySelector('.cosmos-lazy-status');
  if (!statusEl && typeof document !== 'undefined' && document.createElement) {
    statusEl = document.createElement('div');
    statusEl.className = 'cosmos-lazy-status';
    container.appendChild(statusEl);
  }
  if (statusEl) {
    statusEl.setAttribute('role', isError ? 'alert' : 'status');
    statusEl.textContent = message;
  }
}

function clearCosmosStatusMessage(container) {
  const statusEl = container && container.querySelector ? container.querySelector('.cosmos-lazy-status') : null;
  if (statusEl && statusEl.parentNode) {
    statusEl.parentNode.removeChild(statusEl);
  }
}

function populateAndInitCosmos(container) {
  clearCosmosStatusMessage(container);
  const rail = document.querySelector('#cosmosPlanetRail');
  if (rail && window.CosmicAtlas) {
    const bodies = window.CosmicAtlas.getBodies();
    rail.innerHTML = bodies.map(b => `
      <button type="button" class="cosmos-chip${b.id === 'sun' ? ' active' : ''}" data-body-id="${b.id}" style="--chip-color: ${b.color}">
        <span class="cosmos-chip-dot"></span>
        <span class="cosmos-chip-name">${lang === 'en' ? (b.enName || b.name) : b.name}</span>
      </button>
    `).join('');
  }
  if (window.CosmicAtlas) {
    window.CosmicAtlas.init(container);
  }
}

function openCosmosModal() {
  const modal = document.querySelector('#cosmosModal');
  const container = document.querySelector('#cosmosCanvasContainer');
  if (!modal || !container) return;

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }

  const openToken = ++cosmosOpenToken;

  if (window.CosmicAtlas) {
    populateAndInitCosmos(container);
    return;
  }

  const cosmosStrings = T[lang] || T.es;
  setCosmosStatusMessage(container, cosmosStrings.cosmosLoading);

  loadCosmosEngines()
    .then(() => {
      if (openToken !== cosmosOpenToken || !isCosmosModalOpen(modal) || !window.CosmicAtlas) {
        return;
      }
      populateAndInitCosmos(container);
    })
    .catch(() => {
      if (openToken !== cosmosOpenToken || !isCosmosModalOpen(modal)) {
        return;
      }
      const errStrings = T[lang] || T.es;
      setCosmosStatusMessage(container, errStrings.cosmosLoadError, true);
    });
}

function closeCosmosModal() {
  cosmosOpenToken++;
  const modal = document.querySelector('#cosmosModal');
  if (!modal) return;
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
  if (window.CosmicAtlas) {
    window.CosmicAtlas.pause();
  }
}

function initCosmosIntegration() {
  const launchBtn = document.querySelector('#openCosmosBtn');
  const closeBtn = document.querySelector('#closeCosmosBtn');
  const modal = document.querySelector('#cosmosModal');

  launchBtn?.addEventListener('click', openCosmosModal);
  closeBtn?.addEventListener('click', closeCosmosModal);

  modal?.addEventListener('click', e => {
    if (e.target === modal) closeCosmosModal();
  });
  modal?.addEventListener('close', () => {
    cosmosOpenToken++;
    if (window.CosmicAtlas) {
      window.CosmicAtlas.pause();
    }
  });

  // Planet selection from rail
  document.querySelector('#cosmosPlanetRail')?.addEventListener('click', e => {
    const chip = e.target.closest('[data-body-id]');
    if (chip && window.CosmicAtlas) {
      const bodyId = chip.getAttribute('data-body-id');
      window.CosmicAtlas.focusBody(bodyId);
      document.querySelectorAll('#cosmosPlanetRail .cosmos-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    }
  });

  // Time Mode Controls (Real-Time, 1 Day/Sec, 1 Year/10Sec, Pause)
  document.querySelectorAll('.cosmos-speed-controls [data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');
      window.CosmicAtlas?.setTimeMode(mode);
      document.querySelectorAll('.cosmos-speed-controls [data-mode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Sync to current second button
  document.querySelector('#cosmosSyncNowBtn')?.addEventListener('click', () => {
    window.CosmicAtlas?.syncToLiveTime();
    document.querySelectorAll('.cosmos-speed-controls [data-mode]').forEach(b => b.classList.remove('active'));
    document.querySelector('.cosmos-speed-controls [data-mode="realtime"]')?.classList.add('active');
  });

  // Listen to live clock updates
  window.addEventListener('cosmos:time-update', e => {
    const textEl = document.querySelector('#cosmosClockText');
    if (textEl && e.detail?.utcString) {
      textEl.textContent = e.detail.utcString;
    }
  });

  // Orbits toggle
  const orbitsBtn = document.querySelector('#cosmosOrbitsBtn');
  const orbitsText = document.querySelector('#cosmosOrbitsText');
  orbitsBtn?.addEventListener('click', () => {
    if (window.CosmicAtlas) {
      const show = window.CosmicAtlas.toggleOrbits();
      const label = lang === 'en'
        ? (show ? 'ORBITS: ON' : 'ORBITS: OFF')
        : (show ? 'ÓRBITAS: ON' : 'ÓRBITAS: OFF');
      if (orbitsText) orbitsText.textContent = label;
      else orbitsBtn.textContent = label;
      orbitsBtn.classList.toggle('active', !show);
    }
  });

  // Listen to body changes from 3D raycaster
  window.addEventListener('cosmos:body-change', e => {
    const b = e.detail?.body;
    if (!b) return;

    const titleEl = document.querySelector('#cosmosBodyName');
    const typeEl = document.querySelector('#cosmosBodyType');
    const descEl = document.querySelector('#cosmosBodyDesc');
    const diamEl = document.querySelector('#cosmosMetricDiameter');
    const tempEl = document.querySelector('#cosmosMetricTemp');
    const orbitEl = document.querySelector('#cosmosMetricOrbit');

    if (titleEl) titleEl.textContent = lang === 'en' ? (b.enName || b.name) : b.name;
    if (typeEl) typeEl.textContent = b.stats?.type || 'CUERPO CELESTE';
    if (descEl) descEl.textContent = lang === 'en' ? (b.enDesc || b.desc) : b.desc;
    if (diamEl) diamEl.textContent = b.stats?.diameter || '—';
    if (tempEl) tempEl.textContent = b.stats?.temp || '—';
    if (orbitEl) orbitEl.textContent = b.stats?.orbit || b.stats?.mass || 'Centro de Masa';

    // Update active chip
    document.querySelectorAll('#cosmosPlanetRail .cosmos-chip').forEach(c => {
      c.classList.toggle('active', c.getAttribute('data-body-id') === b.id);
    });
  });
}

// ==========================================================================
// Scroll Reveal Animations (IntersectionObserver, no deps)
// Adds .is-visible to .reveal elements when entering viewport.
// Stagger is driven by --stagger CSS variable per element.
// ==========================================================================
function initScrollReveal() {
  try {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      revealEls.forEach(el => el.classList.add('is-visible'));
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      revealEls.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -7% 0px' });
    revealEls.forEach(el => io.observe(el));
  } catch (e) { /* silent */ }
}

// ==========================================================================
// Cat 3D Easter Peek — procedural Three.js mini-canvas.
// The renderer lives in cat3d-mini.js; this wrapper keeps the original Easter
// egg behavior: the cat peeks near cards, plays briefly, and can be clicked.
// ==========================================================================
function openCatModal() {
  const modal = document.getElementById('catModal');
  const iframe = document.getElementById('catModalIframe');
  if (!modal) return;
  const curSrc = iframe ? iframe.getAttribute('src') : '';
  if (iframe && iframe.dataset.src && (!curSrc || curSrc === 'about:blank' || curSrc.endsWith('/'))) {
    iframe.src = iframe.dataset.src;
  }
  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
  modal.classList.add('show');
  try {
    if (typeof window.__triggerRipple === 'function') {
      window.__triggerRipple(window.innerWidth / 2, window.innerHeight / 2, 0.85);
    }
  } catch (e) {}
}

function closeCatModal() {
  const modal = document.getElementById('catModal');
  if (!modal) return;
  const iframe = document.getElementById('catModalIframe');
  if (iframe && iframe.getAttribute('src')) {
    iframe.setAttribute('src', '');
  }
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
  modal.classList.remove('show');
}

var cat3DInitialized = Boolean(cat3DInitialized);

function initCat3D() {
  if (cat3DInitialized) return;
  try {
    const stage = document.getElementById('cat3DStage');
    const box = stage ? stage.querySelector('.cat-glyph-box') : null;
    const fallback = stage ? stage.querySelector('#cat3DFallback') : null;
    if (!stage || !box || (!fallback && !window.Cat3DMini)) {
      cat3DInitialized = false;
      return;
    }
    cat3DInitialized = true;

    const CAT_PREFS_KEY = 'cat3d_prefs_v1';
    const DEFAULT_CAT_PREFS = {
      mode: 'ascii',
      asciiCell: 8,
      fur: 'orange',
      customFur: '#db771f',
      eyeColor: 'auto',
      collarColor: 'theme',
      accessory: 'none',
      size: 100,
      speed: 100,
      showBase: false,
      followMouse: true,
      sound: true,
      name: ''
    };

    function loadCatPrefs() {
      const merged = Object.assign({}, DEFAULT_CAT_PREFS);
      try {
        if (typeof localStorage !== 'undefined' && localStorage.getItem) {
          const raw = localStorage.getItem(CAT_PREFS_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
              if (['3d', 'ascii', 'hybrid'].includes(parsed.mode)) merged.mode = parsed.mode;
              if (typeof parsed.asciiCell === 'number' && !isNaN(parsed.asciiCell)) merged.asciiCell = clampVal(Math.round(parsed.asciiCell), 5, 13);
              if (typeof parsed.fur === 'string' && parsed.fur) merged.fur = parsed.fur;
              if (typeof parsed.customFur === 'string' && /^#[0-9a-f]{6}$/i.test(parsed.customFur)) merged.customFur = parsed.customFur;
              if (typeof parsed.eyeColor === 'string' && (parsed.eyeColor === 'auto' || /^#[0-9a-f]{6}$/i.test(parsed.eyeColor))) merged.eyeColor = parsed.eyeColor;
              if (typeof parsed.collarColor === 'string' && (parsed.collarColor === 'theme' || parsed.collarColor === 'none' || /^#[0-9a-f]{6}$/i.test(parsed.collarColor))) merged.collarColor = parsed.collarColor;
              if (typeof parsed.accessory === 'string' && ['none', 'visor', 'crown', 'wizard', 'glasses', 'bowtie', 'halo'].includes(parsed.accessory)) merged.accessory = parsed.accessory;
              if (typeof parsed.size === 'number' && !isNaN(parsed.size)) merged.size = clampVal(Math.round(parsed.size), 75, 135);
              if (typeof parsed.speed === 'number' && !isNaN(parsed.speed)) merged.speed = clampVal(Math.round(parsed.speed), 60, 180);
              if (typeof parsed.showBase === 'boolean') merged.showBase = parsed.showBase;
              if (typeof parsed.followMouse === 'boolean') merged.followMouse = parsed.followMouse;
              if (typeof parsed.sound === 'boolean') merged.sound = parsed.sound;
              if (typeof parsed.name === 'string') merged.name = parsed.name.slice(0, 20);
            }
          }
        }
      } catch (_) {}
      return merged;
    }

    function saveCatPrefs() {
      try {
        if (typeof localStorage !== 'undefined' && localStorage.setItem) {
          localStorage.setItem(CAT_PREFS_KEY, JSON.stringify(catPrefs));
        }
      } catch (_) {}
    }

    function clampVal(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    let catPrefs = loadCatPrefs();
    let mini = null;
    let cat3DMountAttempted = false;

    let timeoutId = null;
    let isVisible = false;
    let isRoaming = false;
    let isReturningHome = false;
    let userDismissedCat = false;
    let isPointerOnStage = false;
    let isPointerOnCustomizer = false;
    let hoverHoldUntil = 0;
    let hoverReleaseTimer = null;
    let followSide = 1;
    let roamFrameId = null;
    let arrivalIntervalId = null;
    let roamState = 'idle'; // 'idle' | 'walking'
    let idleWaitTimer = 0;

    // Viewport position & movement kinematics
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let initialDist = 0;
    const BASE_WALK_SPEED_PX = 135;
    let lastRoamTime = 0;

    function getWalkSpeedPx() {
      return BASE_WALK_SPEED_PX * (catPrefs.speed / 100);
    }

    function applyStageScale() {
      const factor = clampVal(catPrefs.size, 75, 135) / 100;
      const baseW = (typeof window !== 'undefined' && window.innerWidth <= 600) ? 185 : 195;
      const baseH = (typeof window !== 'undefined' && window.innerWidth <= 600) ? 162 : 180;
      stage.style.width = Math.round(baseW * factor) + 'px';
      stage.style.height = Math.round(baseH * factor) + 'px';
      if (mini && typeof mini.resize === 'function') {
        mini.resize();
      }
    }

    function setStageRoamPosition(x, y) {
      stage.style.left = '0px';
      stage.style.top = '0px';
      stage.style.right = 'auto';
      stage.style.bottom = 'auto';
      stage.style.transform = 'translate3d(' + Math.round(x) + 'px, ' + Math.round(y) + 'px, 0)';
    }

    function getParentBounds() {
      const parent = stage.offsetParent || document.querySelector('.crt-glass-screen') || document.body;
      const pr = parent.getBoundingClientRect();
      return {
        left: pr.left,
        top: pr.top,
        width: parent.clientWidth || pr.width || window.innerWidth,
        height: parent.clientHeight || pr.height || window.innerHeight
      };
    }

    function getStageSize() {
      const sr = stage.getBoundingClientRect();
      return {
        w: stage.offsetWidth || sr.width || 195,
        h: stage.offsetHeight || sr.height || 180
      };
    }

    const ASCII_FRAMES = {
      sit: " /\\_/\\ \n( o.o )\n > ^ < ",
      pet: " /\\_/\\  ♥\n( ^.^ )~\n > v < ",
      sleep: " /\\_/\\  Zzz\n( -.- )   \n (   )z   ",
      walk1: " /\\_/\\ \n( o.o )~\n /   \\ ",
      walk2: " /\\_/\\ \n( o.o )~\n \\   / "
    };

    let currentFallbackPose = 'sit';
    function updateFallbackPose(pose, progress) {
      if (!fallback) return;
      currentFallbackPose = pose;
      if (pose === 'walk') {
        const stepIdx = Math.floor((progress !== undefined ? progress * 8 : Date.now() / 240)) % 2;
        fallback.textContent = stepIdx === 0 ? ASCII_FRAMES.walk1 : ASCII_FRAMES.walk2;
      } else if (pose === 'pet') {
        fallback.textContent = ASCII_FRAMES.pet;
      } else if (pose === 'sleep') {
        fallback.textContent = ASCII_FRAMES.sleep;
      } else {
        fallback.textContent = ASCII_FRAMES.sit;
      }
    }

    function isOverlappingCritical(x, y, w, h, pb) {
      const criticalSelectors = [
        '.rail',
        '.utilities',
        '#terminalHeader',
        '#command',
        '.case-btn',
        '.case-link',
        '.quick-run',
        '.action-btn',
        '#catCustomizer[open]'
      ];
      for (let i = 0; i < criticalSelectors.length; i++) {
        const els = document.querySelectorAll(criticalSelectors[i]);
        for (let j = 0; j < els.length; j++) {
          const el = els[j];
          const er = el.getBoundingClientRect();
          if (er.width <= 0 || er.height <= 0) continue;
          const elX = er.left - pb.left;
          const elY = er.top - pb.top;
          const pad = 6;
          if (
            x < elX + er.width + pad &&
            x + w > elX - pad &&
            y < elY + er.height + pad &&
            y + h > elY - pad
          ) {
            return true;
          }
        }
      }
      return false;
    }

    // Stage quick toolbar & customizer DOM references
    const miniToolbar = document.getElementById('catMiniToolbar');
    const customizeBtn = document.getElementById('catCustomizeBtn');
    const walkBtn = document.getElementById('catWalkBtn');
    const followBtn = document.getElementById('catFollowBtn');
    const modeBtn = document.getElementById('catModeBtn');
    const closeStageBtn = document.getElementById('catCloseStageBtn');
    const restorePill = document.getElementById('catRestorePill');
    const restoreBtn = document.getElementById('catRestoreBtn');
    const restoreCustomizeBtn = document.getElementById('catRestoreCustomizeBtn');

    const customizer = document.getElementById('catCustomizer');
    const closeCustomizerBtn = document.getElementById('closeCatCustomizerBtn');
    const randomBtn = document.getElementById('catRandomBtn');
    const resetBtn = document.getElementById('catResetBtn');
    const custRoamBtn = document.getElementById('catCustRoamBtn');
    const petBtn = document.getElementById('catPetBtn');
    const yarnBtn = document.getElementById('catYarnBtn');
    const sleepBtn = document.getElementById('catSleepBtn');
    const asciiDensityRow = document.getElementById('catAsciiDensityRow');
    const asciiCellRange = document.getElementById('catAsciiCellRange');
    const asciiCellVal = document.getElementById('catAsciiCellVal');
    const furCurrentLabel = document.getElementById('catFurCurrentLabel');
    const customFurInput = document.getElementById('catCustomFurInput');
    const sizeRange = document.getElementById('catSizeRange');
    const sizeVal = document.getElementById('catSizeVal');
    const speedRange = document.getElementById('catSpeedRange');
    const speedVal = document.getElementById('catSpeedVal');
    const followToggle = document.getElementById('catFollowToggle');
    const followStateEl = document.getElementById('catFollowState');
    const baseToggle = document.getElementById('catBaseToggle');
    const baseStateEl = document.getElementById('catBaseState');
    const soundToggle = document.getElementById('catSoundToggle');
    const soundStateEl = document.getElementById('catSoundState');
    const nameInput = document.getElementById('catNameInput');
    const expandBtn = document.getElementById('catExpandBtn');
    const toggleVisBtn = document.getElementById('catCustToggleVisBtn');

    const speechBubble = stage.querySelector('#catSpeechBubble');
    const sleepBubble = stage.querySelector('#catSleepBubble');
    const heartContainer = stage.querySelector('#catHeartContainer');
    const glyphStatus = stage.querySelector('#catGlyphStatus');

    const FUR_LABELS_I18N = {
      es: {
        orange: 'Naranja 🍊',
        tuxedo: 'Tuxedo 🤵',
        calico: 'Calicó 🎨',
        siamese: 'Siamés ☕',
        black: 'Negro 🐈‍⬛',
        white: 'Blanco ❄',
        gray: 'Gris 🌫',
        neon: 'Neón CRT ⚡',
        custom: 'Personalizado 🎨'
      },
      en: {
        orange: 'Orange Tabby 🍊',
        tuxedo: 'Tuxedo 🤵',
        calico: 'Calico 🎨',
        siamese: 'Siamese ☕',
        black: 'Black Void 🐈‍⬛',
        white: 'Snow White ❄',
        gray: 'Silver Gray 🌫',
        neon: 'CRT Neon ⚡',
        custom: 'Custom 🎨'
      }
    };

    function getFurDisplayLabel(furKey) {
      const dict = FUR_LABELS_I18N[lang === 'en' ? 'en' : 'es'] || FUR_LABELS_I18N.es;
      return dict[furKey] || furKey;
    }

    function catDisplayName() {
      const clean = (catPrefs.name || '').trim();
      return clean ? clean : (lang === 'en' ? '3D Cat' : 'Gatito');
    }

    let bubbleTimeout = null;
    function say(text, duration = 2400) {
      if (!speechBubble) return;
      speechBubble.textContent = text;
      speechBubble.classList.add('is-active');
      clearTimeout(bubbleTimeout);
      bubbleTimeout = setTimeout(() => {
        speechBubble.classList.remove('is-active');
      }, duration);
    }

    function isCustomizerOpen() {
      return !!(customizer && (customizer.open || customizer.hasAttribute('open')));
    }

    function openCatCustomizer() {
      if (!customizer) return;
      if (!isVisible) {
        showCat(true, { preserveRoaming: true });
        if (!isRoaming) startRoaming();
      } else {
        ensureCat3DMounted();
        if (mini && typeof mini.show === 'function') mini.show();
      }
      syncCustomizerUI();
      if (!isCustomizerOpen()) {
        if (typeof customizer.show === 'function') {
          customizer.show();
        } else {
          customizer.setAttribute('open', '');
        }
      }
      stage.classList.add('cat-toolbar-open');
    }

    function closeCatCustomizer() {
      if (!customizer) return;
      if (isCustomizerOpen()) {
        if (typeof customizer.close === 'function') {
          customizer.close();
        } else {
          customizer.removeAttribute('open');
        }
      }
      stage.classList.remove('cat-toolbar-open');
    }

    function toggleCatCustomizer() {
      if (isCustomizerOpen()) {
        closeCatCustomizer();
      } else {
        openCatCustomizer();
      }
    }

    function applyCatPrefsToMini() {
      if (window.Cat3DMini && typeof window.Cat3DMini.setSoundEnabled === 'function') {
        window.Cat3DMini.setSoundEnabled(catPrefs.sound);
      }
      if (!mini) return;
      if (typeof mini.setSoundEnabled === 'function') mini.setSoundEnabled(catPrefs.sound);
      if (typeof mini.setMode === 'function') mini.setMode(catPrefs.mode);
      if (typeof mini.setAsciiCell === 'function') mini.setAsciiCell(catPrefs.asciiCell);
      if (catPrefs.fur === 'custom' && typeof mini.setCustomFur === 'function') {
        mini.setCustomFur(catPrefs.customFur);
      } else if (typeof mini.setFur === 'function') {
        mini.setFur(catPrefs.fur);
      }
      if (typeof mini.setEyeColor === 'function') mini.setEyeColor(catPrefs.eyeColor);
      if (typeof mini.setCollarColor === 'function') mini.setCollarColor(catPrefs.collarColor);
      if (typeof mini.setAccessory === 'function') mini.setAccessory(catPrefs.accessory);
      if (typeof mini.setShowBase === 'function') mini.setShowBase(catPrefs.showBase);
      if (typeof mini.setWalkSpeed === 'function') mini.setWalkSpeed(catPrefs.speed / 100);
    }

    function syncCustomizerUI() {
      const L = T[lang === 'en' ? 'en' : 'es'] || T.es;
      if (walkBtn) {
        walkBtn.setAttribute('aria-pressed', String(isRoaming));
        walkBtn.title = isRoaming
          ? (lang === 'en' ? 'Stay in corner' : 'Quedarse en esquina')
          : (lang === 'en' ? 'Roam freely' : 'Pasear libremente');
      }
      if (followBtn) {
        followBtn.setAttribute('aria-pressed', String(catPrefs.followMouse));
        followBtn.title = catPrefs.followMouse
          ? (lang === 'en' ? 'Follow mouse: ON' : 'Seguir mouse: ON')
          : (lang === 'en' ? 'Follow mouse: OFF' : 'Seguir mouse: OFF');
      }
      if (restorePill) {
        if (isVisible) restorePill.setAttribute('hidden', '');
        else restorePill.removeAttribute('hidden');
      }
      if (modeBtn) {
        modeBtn.textContent = catPrefs.mode.toUpperCase();
      }
      if (custRoamBtn) {
        custRoamBtn.setAttribute('aria-pressed', String(isRoaming));
        custRoamBtn.textContent = isRoaming ? L.catCustRoamOn : L.catCustRoamOff;
      }
      if (sleepBtn) {
        sleepBtn.setAttribute('aria-pressed', String(isCatSleeping));
        sleepBtn.textContent = isCatSleeping ? L.catCustWake : L.catCustSleep;
      }
      if (toggleVisBtn) {
        toggleVisBtn.textContent = isVisible ? L.catCustHide : L.catCustShow;
      }
      if (customizer) {
        customizer.querySelectorAll('[data-cat-mode]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.dataset.catMode === catPrefs.mode));
        });
        customizer.querySelectorAll('[data-cat-fur]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.dataset.catFur === catPrefs.fur));
        });
        customizer.querySelectorAll('[data-cat-eye]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.dataset.catEye === catPrefs.eyeColor));
        });
        customizer.querySelectorAll('[data-cat-collar]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.dataset.catCollar === catPrefs.collarColor));
        });
        customizer.querySelectorAll('[data-cat-acc]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn.dataset.catAcc === catPrefs.accessory));
        });
      }
      if (furCurrentLabel) {
        furCurrentLabel.textContent = getFurDisplayLabel(catPrefs.fur);
      }
      if (customFurInput) {
        customFurInput.value = catPrefs.customFur || '#db771f';
      }
      if (asciiDensityRow) {
        if (catPrefs.mode === '3d') asciiDensityRow.setAttribute('hidden', '');
        else asciiDensityRow.removeAttribute('hidden');
      }
      if (asciiCellRange) asciiCellRange.value = String(catPrefs.asciiCell);
      if (asciiCellVal) asciiCellVal.textContent = catPrefs.asciiCell + 'px';
      if (sizeRange) sizeRange.value = String(catPrefs.size);
      if (sizeVal) sizeVal.textContent = catPrefs.size + '%';
      if (speedRange) speedRange.value = String(catPrefs.speed);
      if (speedVal) speedVal.textContent = (catPrefs.speed / 100).toFixed(1) + 'x';
      if (followToggle) followToggle.setAttribute('aria-pressed', String(catPrefs.followMouse));
      if (followStateEl) followStateEl.textContent = catPrefs.followMouse ? 'ON' : 'OFF';
      if (baseToggle) baseToggle.setAttribute('aria-pressed', String(catPrefs.showBase));
      if (baseStateEl) baseStateEl.textContent = catPrefs.showBase ? 'ON' : 'OFF';
      if (soundToggle) soundToggle.setAttribute('aria-pressed', String(catPrefs.sound));
      if (soundStateEl) soundStateEl.textContent = catPrefs.sound ? 'ON' : 'OFF';
      if (nameInput && nameInput.value !== catPrefs.name) {
        nameInput.value = catPrefs.name;
      }
    }

    // Roving-tabindex keyboard navigation fallback for #catMiniToolbar when native focusgroup is unavailable
    if (miniToolbar && typeof HTMLElement !== 'undefined' && !('focusGroup' in HTMLElement.prototype)) {
      const tbItems = Array.from(miniToolbar.querySelectorAll('button'));
      tbItems.forEach((b, i) => { b.tabIndex = i === 0 ? 0 : -1; });
      miniToolbar.addEventListener('focusin', (e) => {
        const idx = tbItems.indexOf(e.target);
        if (idx !== -1) {
          tbItems.forEach((b, i) => { b.tabIndex = i === idx ? 0 : -1; });
        }
      });
      miniToolbar.addEventListener('keydown', (e) => {
        const idx = tbItems.indexOf(document.activeElement);
        if (idx === -1) return;
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % tbItems.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tbItems.length) % tbItems.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tbItems.length - 1;
        if (next !== -1) {
          e.preventDefault();
          tbItems[next].focus();
        }
      });
    }

    // Escape closes non-modal customizer cleanly when open
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isCustomizerOpen()) {
          closeCatCustomizer();
        }
      });
    }

    // Mode helper shared across quick toolbar, customizer, CLI & window hook
    let catMode = catPrefs.mode;

    function setCatModeInternal(mode, announce) {
      if (mode !== '3d' && mode !== 'ascii' && mode !== 'hybrid') return null;
      catMode = mode;
      catPrefs.mode = mode;
      saveCatPrefs();
      if (mode === '3d' || mode === 'hybrid') {
        ensureCat3DMounted();
      }
      if (mini && typeof mini.setMode === 'function') {
        mini.setMode(mode);
      }
      syncCustomizerUI();
      if (announce) {
        say((lang === 'en' ? 'Style: ' : 'Estilo: ') + mode.toUpperCase());
      }
      return mode;
    }

    function setCatFurInternal(fur, announce) {
      if (!fur) return null;
      const clean = String(fur).trim();
      if (/^#[0-9a-f]{6}$/i.test(clean)) {
        catPrefs.fur = 'custom';
        catPrefs.customFur = clean;
      } else {
        catPrefs.fur = clean.toLowerCase();
      }
      saveCatPrefs();
      ensureCat3DMounted();
      if (mini) {
        if (catPrefs.fur === 'custom' && typeof mini.setCustomFur === 'function') {
          mini.setCustomFur(catPrefs.customFur);
        } else if (typeof mini.setFur === 'function') {
          mini.setFur(catPrefs.fur);
        }
        if (typeof mini.triggerBounce === 'function') mini.triggerBounce();
        if (announce && typeof mini.playMeow === 'function') mini.playMeow();
      }
      syncCustomizerUI();
      if (announce) {
        say((lang === 'en' ? 'Coat: ' : 'Pelaje: ') + getFurDisplayLabel(catPrefs.fur));
      }
      return catPrefs.fur;
    }

    function setCatAccessoryInternal(acc, announce) {
      const valid = ['none', 'visor', 'crown', 'wizard', 'glasses', 'bowtie', 'halo'];
      const key = valid.includes(String(acc || '').toLowerCase()) ? String(acc).toLowerCase() : 'none';
      catPrefs.accessory = key;
      saveCatPrefs();
      ensureCat3DMounted();
      if (mini && typeof mini.setAccessory === 'function') {
        mini.setAccessory(key);
        if (typeof mini.triggerBounce === 'function') mini.triggerBounce();
      }
      syncCustomizerUI();
      if (announce) {
        say(key === 'none'
          ? (lang === 'en' ? 'Accessory removed' : 'Sin accesorio')
          : (lang === 'en' ? 'Equipped: ' : 'Accesorio: ') + key.toUpperCase());
      }
      return key;
    }

    function setCatShowBaseInternal(bool, announce) {
      catPrefs.showBase = !!bool;
      saveCatPrefs();
      if (mini && typeof mini.setShowBase === 'function') {
        mini.setShowBase(catPrefs.showBase);
      }
      syncCustomizerUI();
      if (announce) {
        say(catPrefs.showBase
          ? (lang === 'en' ? 'Neon dais: ON' : 'Pedestal neón: ON')
          : (lang === 'en' ? 'Neon dais: OFF' : 'Pedestal neón: OFF'));
      }
      return catPrefs.showBase;
    }

    function setCatFollowMouseInternal(bool, announce) {
      catPrefs.followMouse = !!bool;
      saveCatPrefs();
      if (catPrefs.followMouse) {
        if (!isVisible) showCat(true, { preserveRoaming: true });
        if (!isRoaming) startRoaming();
        lastMouseMoveTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        if (isCatSleeping) wakeUpCat();
      }
      syncCustomizerUI();
      if (announce) {
        say(catPrefs.followMouse
          ? (lang === 'en' ? 'Chasing mouse: ON 🖱' : 'Seguir mouse: ON 🖱')
          : (lang === 'en' ? 'Chasing mouse: OFF' : 'Seguir mouse: OFF'));
      }
      return catPrefs.followMouse;
    }

    // Wire quick toolbar buttons
    if (customizeBtn) {
      customizeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCatCustomizer();
      });
    }

    if (followBtn) {
      followBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setCatFollowMouseInternal(!catPrefs.followMouse, true);
      });
    }

    if (restoreBtn) {
      restoreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDismissedCat = false;
        showCat(true, { preserveRoaming: true });
        ensureCat3DMounted();
        if (!isRoaming) startRoaming();
        lastMouseMoveTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        syncCustomizerUI();
      });
    }

    if (restoreCustomizeBtn) {
      restoreCustomizeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDismissedCat = false;
        openCatCustomizer();
      });
    }

    if (modeBtn) {
      modeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = catMode === 'ascii' ? '3d' : catMode === '3d' ? 'hybrid' : 'ascii';
        setCatModeInternal(next, true);
      });
    }

    if (closeCustomizerBtn) {
      closeCustomizerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeCatCustomizer();
      });
    }

    if (randomBtn) {
      randomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const furs = ['orange', 'tuxedo', 'calico', 'siamese', 'black', 'white', 'gray', 'neon'];
        const eyes = ['auto', '#8fe04a', '#63e6ff', '#ffbe42', '#c77dff', '#ff6b9d'];
        const collars = ['theme', '#ff5c8a', '#7beeff', '#ffce64', '#a855f7'];
        const accs = ['none', 'visor', 'crown', 'wizard', 'glasses', 'bowtie', 'halo'];
        const modes = ['3d', 'ascii', 'hybrid'];
        catPrefs.fur = furs[Math.floor(Math.random() * furs.length)];
        catPrefs.eyeColor = eyes[Math.floor(Math.random() * eyes.length)];
        catPrefs.collarColor = collars[Math.floor(Math.random() * collars.length)];
        catPrefs.accessory = accs[Math.floor(Math.random() * accs.length)];
        catPrefs.mode = modes[Math.floor(Math.random() * modes.length)];
        catMode = catPrefs.mode;
        saveCatPrefs();
        ensureCat3DMounted();
        applyCatPrefsToMini();
        if (mini && typeof mini.triggerBounce === 'function') mini.triggerBounce();
        if (mini && typeof mini.playMeow === 'function') mini.playMeow();
        syncCustomizerUI();
        say(lang === 'en' ? 'New random look! 🎲' : '¡Nuevo look aleatorio! 🎲');
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        catPrefs = Object.assign({}, DEFAULT_CAT_PREFS);
        catMode = catPrefs.mode;
        saveCatPrefs();
        applyStageScale();
        applyCatPrefsToMini();
        syncCustomizerUI();
        say(lang === 'en' ? 'Defaults restored ↺' : 'Valores restablecidos ↺');
      });
    }

    if (custRoamBtn) {
      custRoamBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isVisible) showCat(true, { preserveRoaming: true });
        if (isRoaming) stopRoaming(true);
        else startRoaming();
      });
    }

    if (petBtn) {
      petBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isVisible) showCat(true, { preserveRoaming: true });
        petCat(e);
      });
    }

    if (yarnBtn) {
      yarnBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isVisible) showCat(true, { preserveRoaming: true });
        ensureCat3DMounted();
        if (mini && typeof mini.spawnYarn === 'function') {
          mini.spawnYarn();
        }
        say(lang === 'en' ? 'Yarn ball launched! 🧶' : '¡Pateé el ovillo! 🧶');
      });
    }

    if (sleepBtn) {
      sleepBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isVisible) showCat(true, { preserveRoaming: true });
        if (isCatSleeping) {
          wakeUpCat();
        } else {
          putCatToSleep();
        }
      });
    }

    if (customizer) {
      customizer.querySelectorAll('[data-cat-mode]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          setCatModeInternal(btn.dataset.catMode, true);
        });
      });

      customizer.querySelectorAll('[data-cat-fur]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          setCatFurInternal(btn.dataset.catFur, true);
        });
      });

      customizer.querySelectorAll('[data-cat-eye]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          catPrefs.eyeColor = btn.dataset.catEye || 'auto';
          saveCatPrefs();
          ensureCat3DMounted();
          if (mini && typeof mini.setEyeColor === 'function') mini.setEyeColor(catPrefs.eyeColor);
          syncCustomizerUI();
        });
      });

      customizer.querySelectorAll('[data-cat-collar]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          catPrefs.collarColor = btn.dataset.catCollar || 'theme';
          saveCatPrefs();
          ensureCat3DMounted();
          if (mini && typeof mini.setCollarColor === 'function') mini.setCollarColor(catPrefs.collarColor);
          syncCustomizerUI();
        });
      });

      customizer.querySelectorAll('[data-cat-acc]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          setCatAccessoryInternal(btn.dataset.catAcc, true);
        });
      });
    }

    if (customFurInput) {
      customFurInput.addEventListener('input', (e) => {
        setCatFurInternal(e.target.value, false);
      });
    }

    if (asciiCellRange) {
      asciiCellRange.addEventListener('input', (e) => {
        catPrefs.asciiCell = clampVal(parseInt(e.target.value, 10) || 8, 5, 13);
        saveCatPrefs();
        if (mini && typeof mini.setAsciiCell === 'function') mini.setAsciiCell(catPrefs.asciiCell);
        syncCustomizerUI();
      });
    }

    if (sizeRange) {
      sizeRange.addEventListener('input', (e) => {
        catPrefs.size = clampVal(parseInt(e.target.value, 10) || 100, 75, 135);
        saveCatPrefs();
        applyStageScale();
        syncCustomizerUI();
      });
    }

    if (speedRange) {
      speedRange.addEventListener('input', (e) => {
        catPrefs.speed = clampVal(parseInt(e.target.value, 10) || 100, 60, 180);
        saveCatPrefs();
        if (mini && typeof mini.setWalkSpeed === 'function') mini.setWalkSpeed(catPrefs.speed / 100);
        syncCustomizerUI();
      });
    }

    if (followToggle) {
      followToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setCatFollowMouseInternal(!catPrefs.followMouse, true);
      });
    }

    if (baseToggle) {
      baseToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setCatShowBaseInternal(!catPrefs.showBase, true);
      });
    }

    if (soundToggle) {
      soundToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        catPrefs.sound = !catPrefs.sound;
        saveCatPrefs();
        if (window.Cat3DMini && typeof window.Cat3DMini.setSoundEnabled === 'function') {
          window.Cat3DMini.setSoundEnabled(catPrefs.sound);
        }
        if (mini && typeof mini.setSoundEnabled === 'function') {
          mini.setSoundEnabled(catPrefs.sound);
        }
        syncCustomizerUI();
        if (catPrefs.sound && mini && typeof mini.playMeow === 'function') mini.playMeow();
      });
    }

    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        catPrefs.name = String(e.target.value || '').slice(0, 20);
        saveCatPrefs();
      });
    }

    if (toggleVisBtn) {
      toggleVisBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isVisible) {
          hideCat();
        } else {
          showCat(true, { preserveRoaming: true });
          startRoaming();
        }
        syncCustomizerUI();
      });
    }

    // Expand Button to open full 3D interactive laboratory modal
    if (expandBtn) {
      expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCatModal();
      });
    }

    const closeCatBtn = document.getElementById('closeCatBtn');
    if (closeCatBtn) closeCatBtn.addEventListener('click', closeCatModal);
    const catModal = document.getElementById('catModal');
    if (catModal) {
      const supportsClosedBy = typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;
      if (!supportsClosedBy) {
        let pressedOutsideCatModal = false;
        const isOutsideDialog = (ev) => {
          const r = catModal.getBoundingClientRect();
          return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
        };
        catModal.addEventListener('pointerdown', (ev) => {
          pressedOutsideCatModal = ev.target === catModal && isOutsideDialog(ev);
        });
        catModal.addEventListener('pointerup', (ev) => {
          if (pressedOutsideCatModal && ev.target === catModal && isOutsideDialog(ev)) {
            closeCatModal();
          }
          pressedOutsideCatModal = false;
        });
      }
      catModal.addEventListener('close', () => {
        const iframe = document.getElementById('catModalIframe');
        if (iframe && iframe.getAttribute('src')) iframe.setAttribute('src', '');
        catModal.classList.remove('show');
      });
    }

    let currentCardSurface = null;
    let isClimbing = false;
    let mouseX = -9999;
    let mouseY = -9999;
    let lastMouseMoveTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    let isCatSleeping = false;
    let isCatPetting = false;
    let petTimer = 0;
    let zzzTimer = 0;

    function putCatToSleep() {
      isCatSleeping = true;
      currentCardSurface = null;
      if (mini) {
        if (typeof mini.sleep === 'function') mini.sleep();
        else if (typeof mini.setPose === 'function') mini.setPose('sleep');
      }
      updateFallbackPose('sleep');
      if (sleepBubble) sleepBubble.classList.add('is-active');
      if (glyphStatus) glyphStatus.textContent = 'SLEEP // Zzz';
      say('Zzz... ' + (lang === 'en' ? 'cat nap 🐾' : 'siesta gatuna 🐾'));
      zzzTimer = 0.4;
      syncCustomizerUI();
    }

    function wakeUpCat() {
      if (!isCatSleeping) return;
      isCatSleeping = false;
      if (sleepBubble) sleepBubble.classList.remove('is-active');
      if (mini) {
        mini.setPose(isRoaming ? 'walk' : 'sit');
        mini.setHeading(0);
        if (mini.playMeow) mini.playMeow();
      } else if (window.Cat3DMini && typeof window.Cat3DMini.playMeow === 'function') {
        window.Cat3DMini.playMeow();
      }
      updateFallbackPose(isRoaming ? 'walk' : 'sit');
      if (glyphStatus) glyphStatus.textContent = isRoaming ? 'ROAM // ASCII' : 'PLAY // 3D';
      say(lang === 'en' ? 'Awake! 🐾' : '¡Desperté! 🐾');
      idleWaitTimer = 0.8;
      syncCustomizerUI();
    }

    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('pointermove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        lastMouseMoveTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        if (isCatSleeping) {
          wakeUpCat();
        }
        if (mini && typeof mini.trackPointer === 'function' && isVisible) {
          const rect = stage.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 180));
          const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 180));
          mini.trackPointer(nx, ny);
        }
      }, { passive: true });

      window.addEventListener('scroll', () => {
        lastMouseMoveTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        if (isCatSleeping) {
          wakeUpCat();
        }
      }, { passive: true });
    }

    function spawnAsciiParticles(type, count, sourceX, sourceY) {
      if (typeof document === 'undefined' || !document.createElement || !document.body) return;
      const glyphs = type === 'heart' ? ['♥', '♥', '★', '⋆', '✦', 'purr~'] : ['z', 'Z', 'z', 'Zzz'];
      const cls = type === 'heart' ? 'cat-ascii-heart' : 'cat-ascii-sleep';
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = `cat-ascii-particle ${cls}`;
        el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        const ox = (Math.random() - 0.5) * 60;
        const oy = (Math.random() - 0.5) * 20;
        const dx = (Math.random() - 0.5) * 50 + (type === 'sleep' ? 24 : 0);
        const rot = (Math.random() - 0.5) * 35;
        el.style.left = Math.round(sourceX + ox) + 'px';
        el.style.top = Math.round(sourceY + oy) + 'px';
        el.style.setProperty('--dx', Math.round(dx) + 'px');
        el.style.setProperty('--rot', Math.round(rot) + 'deg');
        document.body.appendChild(el);
        setTimeout(() => {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, type === 'heart' ? 1600 : 2300);
      }
    }

    function petCat(e) {
      if (e && e.stopPropagation) e.stopPropagation();
      if (isCatSleeping) wakeUpCat();
      isCatPetting = true;
      petTimer = 2.4;
      if (mini) {
        if (typeof mini.petCat === 'function') {
          mini.petCat();
        } else {
          mini.setPose('pet');
          if (typeof mini.playPurr === 'function') mini.playPurr(2.2);
        }
        if (typeof mini.playMeow === 'function' && Math.random() < 0.45) {
          setTimeout(() => { if (mini) mini.playMeow(); }, 350);
        }
      } else if (window.Cat3DMini) {
        if (typeof window.Cat3DMini.playPurr === 'function') window.Cat3DMini.playPurr(2.2);
        if (typeof window.Cat3DMini.playMeow === 'function' && Math.random() < 0.45) {
          setTimeout(() => { if (window.Cat3DMini && window.Cat3DMini.playMeow) window.Cat3DMini.playMeow(); }, 350);
        }
      }
      updateFallbackPose('pet');
      if (fallback && !mini) fallback.classList.add('fallback-happy');
      if (glyphStatus) glyphStatus.textContent = 'PURR // ♥';
      const rect = stage.getBoundingClientRect();
      const px = rect.left + rect.width * 0.5;
      const py = rect.top + 30;
      spawnAsciiParticles('heart', 6, px, py);

      if (heartContainer) {
        const heartEl = document.createElement('span');
        heartEl.className = 'cat-heart-pop';
        heartEl.textContent = '♥';
        heartEl.style.left = (Math.random() * 60 + 70) + 'px';
        heartEl.style.top = (Math.random() * 40 + 24) + 'px';
        heartContainer.appendChild(heartEl);
        setTimeout(() => {
          if (heartEl.parentNode) heartEl.parentNode.removeChild(heartEl);
        }, 1400);
      }

      const petName = catDisplayName();
      const sweetPhrases = lang === 'en'
        ? [
            `Prrr! ${petName} affection: 100% ♥`,
            `Purr purr! Thanks for the pets 🐾`,
            `Meow! Purr mode active ♥`,
            `${petName} is purring happily ~⋆`
          ]
        : [
            `¡Prrr! Cariño de ${petName}: 100% ♥`,
            '¡Purr purr! Gracias por las caricias 🐾',
            '¡Miau! Modo ronroneo activado ♥',
            `${petName} ronronea feliz ~⋆`
          ];
      say(sweetPhrases[Math.floor(Math.random() * sweetPhrases.length)]);
      try {
        if (typeof window.__triggerRipple === 'function') {
          window.__triggerRipple(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 0.72);
        }
      } catch (_) {}

      // If docked (not roaming), gracefully return to alert sit after petting finishes
      if (!isRoaming) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          isCatPetting = false;
          if (!isRoaming && !isCatSleeping) {
            if (mini && typeof mini.setPose === 'function') mini.setPose('sit');
            updateFallbackPose('sit');
            if (fallback) fallback.classList.remove('fallback-happy');
          }
        }, 2400);
      }
    }

    function getVisibleCards() {
      const cards = Array.from(document.querySelectorAll('.case, .credential-card, .education, #terminalWindow'));
      const vh = window.innerHeight;
      return cards.filter(c => {
        const r = c.getBoundingClientRect();
        return r.top >= -40 && r.top < vh - 100 && r.bottom > 100 && r.width >= 120;
      });
    }

    function getRoamBounds(pb, stageW, stageH) {
      const minX = 12;
      const maxX = Math.max(minX, pb.width - stageW - 12);
      const minY = pb.height > stageH + 64 ? 44 : 12;
      const maxY = Math.max(minY, pb.height - stageH - 12);
      return { minX, maxX, minY, maxY };
    }

    function pickNextWaypoint() {
      const pb = getParentBounds();
      const { w: stageW, h: stageH } = getStageSize();
      const { minX, maxX, minY, maxY } = getRoamBounds(pb, stageW, stageH);
      const visibleCards = getVisibleCards();

      if (visibleCards.length && Math.random() < 0.68) {
        let pool = visibleCards;
        if (currentCardSurface && visibleCards.length > 1) {
          pool = visibleCards.filter(c => c !== currentCardSurface);
          if (!pool.length) pool = visibleCards;
        }
        const card = pool[Math.floor(Math.random() * pool.length)];
        currentCardSurface = card;
        const rect = card.getBoundingClientRect();

        const cardRelLeft = rect.left - pb.left;
        const cardRelTop = rect.top - pb.top;
        const cardRelRight = rect.right - pb.left;

        const shelfY = clampVal(cardRelTop - stageH + 8, minY, maxY);
        const minShelfX = Math.max(minX, cardRelLeft + 8);
        const maxShelfX = Math.min(maxX, cardRelRight - stageW * 0.85);

        let chosenX = minShelfX;
        if (maxShelfX > minShelfX) {
          chosenX = minShelfX + Math.random() * (maxShelfX - minShelfX);
        } else {
          chosenX = clampVal(cardRelLeft + (rect.width - stageW) * 0.5, minX, maxX);
        }

        if (isOverlappingCritical(chosenX, shelfY, stageW, stageH, pb)) {
          chosenX = clampVal(cardRelRight + 12, minX, maxX);
        }

        targetX = Math.round(chosenX);
        targetY = Math.round(shelfY);
        initialDist = Math.hypot(targetX - currentX, targetY - currentY);
        isClimbing = true;
        roamState = 'walking';
        if (mini) mini.setPose('walk');
        updateFallbackPose('walk', 0);
        if (glyphStatus) glyphStatus.textContent = 'CLIMB // ' + catMode.toUpperCase();
      } else {
        currentCardSurface = null;
        isClimbing = false;
        const groundX = minX + Math.random() * (maxX - minX);
        const groundBase = pb.height - stageH - 16;
        const groundY = clampVal(groundBase + (Math.random() - 0.5) * 40, minY, maxY);

        targetX = Math.round(groundX);
        targetY = Math.round(groundY);
        initialDist = Math.hypot(targetX - currentX, targetY - currentY);
        roamState = 'walking';
        if (mini) mini.setPose('walk');
        updateFallbackPose('walk', 0);
        if (glyphStatus) glyphStatus.textContent = 'ROAM // ' + catMode.toUpperCase();
      }
    }

    function isMouseInCatInteractionZone(mouseRelX, mouseRelY, stageW, stageH) {
      if (isPointerOnStage || isPointerOnCustomizer) return true;
      if (mouseX <= 0 && mouseY <= 0) return false;
      const padX = 18;
      const padTop = 48;
      const padBottom = 14;
      return (
        mouseRelX >= currentX - padX &&
        mouseRelX <= currentX + stageW + padX &&
        mouseRelY >= currentY - padTop &&
        mouseRelY <= currentY + stageH + padBottom
      );
    }

    function roamLoop(now) {
      if (!isRoaming || !isVisible) {
        roamFrameId = null;
        return;
      }
      const dt = lastRoamTime ? Math.min((now - lastRoamTime) / 1000, 0.05) : 0.016;
      lastRoamTime = now;

      if (isDraggingCat) {
        stage.classList.remove('cat-hover-lock');
        roamFrameId = requestAnimationFrame(roamLoop);
        return;
      }

      if (isCatPetting) {
        petTimer -= dt;
        if (mini) mini.setPose('pet');
        updateFallbackPose('pet');
        if (petTimer <= 0) {
          isCatPetting = false;
          if (mini) mini.setPose('sit');
          updateFallbackPose('sit');
        }
        roamFrameId = requestAnimationFrame(roamLoop);
        return;
      }

      const idleMs = now - lastMouseMoveTime;
      if (idleMs > 6000 && !isCatSleeping) {
        putCatToSleep();
      }

      if (isCatSleeping) {
        zzzTimer -= dt;
        if (zzzTimer <= 0) {
          zzzTimer = 1.6 + Math.random() * 0.8;
          const pb = getParentBounds();
          spawnAsciiParticles('sleep', 1, currentX + pb.left + 100, currentY + pb.top + 40);
        }
        roamFrameId = requestAnimationFrame(roamLoop);
        return;
      }

      const pb = getParentBounds();
      const { w: stageW, h: stageH } = getStageSize();
      const { minX, maxX, minY, maxY } = getRoamBounds(pb, stageW, stageH);

      const catCenterX = currentX + stageW * 0.5;
      const catCenterY = currentY + stageH * 0.5;
      const mouseRelX = mouseX - pb.left;
      const mouseRelY = mouseY - pb.top;

      // Freeze cat locomotion while cursor is over the cat, its floating toolbar corridor, or customizer
      const inCatZone = isMouseInCatInteractionZone(mouseRelX, mouseRelY, stageW, stageH);
      if (inCatZone) {
        hoverHoldUntil = now + 320;
      }
      const hoverLocked = !isReturningHome && (inCatZone || now < hoverHoldUntil);
      stage.classList.toggle('cat-hover-lock', hoverLocked);

      if (hoverLocked) {
        roamState = 'idle';
        targetX = currentX;
        targetY = currentY;
        const lookAngle = clampVal((mouseRelX - catCenterX) / 140, -0.65, 0.65);
        if (mini) {
          mini.setHeading(lookAngle);
          mini.setPose('sit');
        }
        updateFallbackPose('sit');
        if (glyphStatus) glyphStatus.textContent = 'READY // UI';
        roamFrameId = requestAnimationFrame(roamLoop);
        return;
      }

      let isFollowingMouse = false;

      if (catPrefs.followMouse && !isReturningHome && mouseX > 0 && mouseY > 0 && idleMs < 3500) {
        // Chase cursor anywhere in viewport, stopping cleanly beside the stage box so clicks & hover never jitter
        isFollowingMouse = true;
        const followOffset = Math.round(stageW * 0.5) + 28;
        if (catCenterX - mouseRelX > 36) followSide = 1;
        else if (mouseRelX - catCenterX > 36) followSide = -1;
        if (mouseRelX + followSide * followOffset + stageW * 0.5 > pb.width - 12) followSide = -1;
        else if (mouseRelX + followSide * followOffset - stageW * 0.5 < 12) followSide = 1;

        const desiredCenterX = mouseRelX + followSide * followOffset;
        const desiredCenterY = mouseRelY + 12;
        const nextTX = clampVal(desiredCenterX - stageW * 0.5, minX, maxX);
        const nextTY = clampVal(desiredCenterY - stageH * 0.5, minY, maxY);
        const followDist = Math.hypot(nextTX - currentX, nextTY - currentY);
        if (followDist > 18) {
          targetX = nextTX;
          targetY = nextTY;
          initialDist = Math.max(followDist, 1);
          roamState = 'walking';
          if (glyphStatus) glyphStatus.textContent = 'FOLLOW // MOUSE';
        } else {
          roamState = 'idle';
          const lookAngle = clampVal((mouseRelX - catCenterX) / 140, -0.65, 0.65);
          if (mini) {
            mini.setHeading(lookAngle);
            mini.setPose('sit');
          }
          updateFallbackPose('sit');
          if (glyphStatus) glyphStatus.textContent = 'WATCH // CURSOR';
        }
      }

      if (roamState === 'walking') {
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        const dist = Math.hypot(dx, dy);

        if (dist > 6) {
          const totalD = Math.max(initialDist, dist, 1);
          const progress = clampVal(1 - (dist / totalD), 0, 1);

          const easeFactor = isFollowingMouse
            ? clampVal(dist / 90, 0.38, 1.0)
            : (0.38 + 0.62 * Math.sin(progress * Math.PI));
          const currentSpeed = getWalkSpeedPx() * easeFactor;
          const step = Math.min(dist, currentSpeed * dt);
          const nx = dx / dist;
          const ny = dy / dist;
          currentX += nx * step;
          currentY += ny * step;

          let arcOffset = 0;
          if (!isFollowingMouse && isClimbing && Math.abs(dy) > 18) {
            const maxArc = Math.min(48, Math.max(20, Math.abs(dy) * 0.55));
            arcOffset = -Math.sin(progress * Math.PI) * maxArc;
          }

          setStageRoamPosition(currentX, currentY + arcOffset);

          const headingAngle = Math.atan2(dx, dy * 0.5);
          const targetHeading = clampVal(headingAngle, -0.82, 0.82);
          if (mini) {
            mini.setHeading(targetHeading);
            mini.setPose('walk');
          }
          updateFallbackPose('walk', progress);
        } else {
          currentX = targetX;
          currentY = targetY;
          setStageRoamPosition(currentX, currentY);
          roamState = 'idle';
          idleWaitTimer = 2.8 + Math.random() * 3.8;
          if (mini) {
            mini.setPose('sit');
            mini.setHeading(0);
          }
          updateFallbackPose('sit');
          if (glyphStatus) glyphStatus.textContent = isClimbing ? 'CARD // TOP' : 'REST // ' + catMode.toUpperCase();

          if (!isFollowingMouse && !isReturningHome) {
            if (isClimbing) {
              const climbPhrases = lang === 'en'
                ? ['Climbed the card! 🐾', 'Great view from here 🔭', 'Supervising the portfolio...', 'Watching the projects~']
                : ['¡Trepé a la tarjeta! 🐾', 'Excelente vista desde aquí 🔭', 'Supervisando el portafolio...', 'Observando los proyectos~'];
              say(climbPhrases[Math.floor(Math.random() * climbPhrases.length)]);
              if (mini && Math.random() < 0.6) mini.playMeow();
              else if (!mini && window.Cat3DMini && Math.random() < 0.6) window.Cat3DMini.playMeow();
            } else if (Math.random() < 0.32) {
              const phrases = lang === 'en'
                ? ['Meow!', 'Exploring code 🐾', 'Purr~', 'Nice portfolio!']
                : ['¡Miau!', 'Explorando código 🐾', 'Purr~', '¡Lindo portafolio!'];
              say(phrases[Math.floor(Math.random() * phrases.length)]);
              if (mini) mini.playMeow();
              else if (!mini && window.Cat3DMini) window.Cat3DMini.playMeow();
            }
          }
        }
      } else {
        if (!isFollowingMouse && !isReturningHome) {
          idleWaitTimer -= dt;
          if (idleWaitTimer <= 0) {
            pickNextWaypoint();
          }
        }
      }

      roamFrameId = requestAnimationFrame(roamLoop);
    }

    function startRoaming() {
      if (isRoaming) return;
      if (arrivalIntervalId) {
        clearInterval(arrivalIntervalId);
        arrivalIntervalId = null;
      }
      isRoaming = true;
      isReturningHome = false;
      clearTimeout(timeoutId);
      stage.classList.add('cat-roaming', 'cat-visible');
      stage.classList.remove('cat-peeking');
      stage.setAttribute('aria-hidden', 'false');
      isVisible = true;

      const pb = getParentBounds();
      const rect = stage.getBoundingClientRect();
      const { w: stageW, h: stageH } = getStageSize();
      const { minX, maxX, minY, maxY } = getRoamBounds(pb, stageW, stageH);
      currentX = clampVal(rect.left - pb.left, minX, maxX);
      currentY = clampVal(rect.top - pb.top, minY, maxY);
      setStageRoamPosition(currentX, currentY);

      isCatSleeping = false;
      isCatPetting = false;
      if (sleepBubble) sleepBubble.classList.remove('is-active');
      lastMouseMoveTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      if (mini) {
        mini.setMode(catPrefs.mode);
        mini.setRoaming(true);
        mini.setPose('walk');
        mini.show();
      }
      updateFallbackPose('walk', 0);
      syncCustomizerUI();

      say(lang === 'en' ? 'Exploring cards! 🐾' : '¡A explorar tarjetas! 🐾');
      pickNextWaypoint();
      lastRoamTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      if (!roamFrameId) roamFrameId = requestAnimationFrame(roamLoop);
    }

    function stopRoaming(andDock = true) {
      if (!isRoaming) return;
      if (arrivalIntervalId) {
        clearInterval(arrivalIntervalId);
        arrivalIntervalId = null;
      }
      if (andDock) {
        ensureCat3DMounted();
        isReturningHome = true;
        say(lang === 'en' ? 'Heading home...' : 'Volviendo a la esquina...');
        currentCardSurface = null;
        isClimbing = false;
        const pb = getParentBounds();
        const { w: stageW, h: stageH } = getStageSize();
        targetX = Math.max(12, pb.width - stageW - 24);
        targetY = Math.max(12, pb.height - stageH - 22);
        initialDist = Math.hypot(targetX - currentX, targetY - currentY);
        roamState = 'walking';
        if (mini) mini.setPose('walk');
        updateFallbackPose('walk', 0);

        const dockStartedAt = Date.now();
        const finishDocking = () => {
          if (arrivalIntervalId) {
            clearInterval(arrivalIntervalId);
            arrivalIntervalId = null;
          }
          isReturningHome = false;
          isRoaming = false;
          if (roamFrameId) {
            cancelAnimationFrame(roamFrameId);
            roamFrameId = null;
          }
          stage.classList.remove('cat-roaming');
          stage.style.left = 'auto';
          stage.style.right = '24px';
          stage.style.top = 'auto';
          stage.style.bottom = '22px';
          stage.style.transform = '';

          if (mini) {
            mini.setRoaming(false);
            mini.setHeading(0);
            mini.setPose('sit');
            mini.show();
          }
          updateFallbackPose('sit');
          if (glyphStatus) glyphStatus.textContent = 'SIT // ' + catMode.toUpperCase();
          syncCustomizerUI();
          say(lang === 'en' ? 'Home! 🐾' : '¡Listo! 🐾');
        };

        if (initialDist <= 14) {
          finishDocking();
        } else {
          arrivalIntervalId = setInterval(() => {
            if (
              Math.hypot(targetX - currentX, targetY - currentY) <= 14 ||
              !isRoaming ||
              Date.now() - dockStartedAt > 2600
            ) {
              finishDocking();
            }
          }, 120);
        }
      } else {
        isReturningHome = false;
        isRoaming = false;
        if (roamFrameId) {
          cancelAnimationFrame(roamFrameId);
          roamFrameId = null;
        }
        stage.classList.remove('cat-roaming');
        stage.style.transform = '';
        if (mini) {
          mini.setRoaming(false);
          mini.setPose('sit');
        }
        updateFallbackPose('sit');
        syncCustomizerUI();
      }
    }

    if (walkBtn) {
      walkBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isRoaming) {
          stopRoaming(true);
        } else {
          startRoaming();
        }
      });
    }

    if (closeStageBtn) {
      closeStageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        hideCat();
      });
    }

    const handleStageEnter = () => {
      clearTimeout(hoverReleaseTimer);
      isPointerOnStage = true;
      const nowTs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      hoverHoldUntil = nowTs + 320;
      if (!isDraggingCat) {
        stage.classList.add('cat-hover-lock');
      }
      if (isRoaming && !isReturningHome && !isDraggingCat) {
        roamState = 'idle';
        targetX = currentX;
        targetY = currentY;
      }
      if (!isRoaming) clearTimeout(timeoutId);
    };
    const handleStageLeave = () => {
      isPointerOnStage = false;
      const nowTs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      hoverHoldUntil = nowTs + 280;
      clearTimeout(hoverReleaseTimer);
      hoverReleaseTimer = setTimeout(() => {
        if (!isPointerOnStage && !isRoaming) {
          stage.classList.remove('cat-hover-lock');
        }
      }, 280);
      if (isVisible && !isRoaming) {
        clearTimeout(timeoutId);
      }
    };
    stage.addEventListener('pointerenter', handleStageEnter);
    stage.addEventListener('pointerleave', handleStageLeave);
    stage.addEventListener('mouseenter', handleStageEnter);
    stage.addEventListener('mouseleave', handleStageLeave);
    if (customizer) {
      customizer.addEventListener('pointerenter', () => { isPointerOnCustomizer = true; });
      customizer.addEventListener('pointerleave', () => { isPointerOnCustomizer = false; });
      customizer.addEventListener('mouseenter', () => { isPointerOnCustomizer = true; });
      customizer.addEventListener('mouseleave', () => { isPointerOnCustomizer = false; });
    }

    function showCat(isManual, opts) {
      userDismissedCat = false;
      const keepRoaming = isRoaming && !(opts && opts.forceDock);
      if (!keepRoaming) {
        if (isRoaming) stopRoaming(false);
        stage.style.left = 'auto';
        stage.style.right = '24px';
        stage.style.top = 'auto';
        stage.style.bottom = '22px';
        stage.style.transform = '';
      }
      isVisible = true;
      stage.classList.add('cat-visible');
      stage.setAttribute('aria-hidden', 'false');
      if (box) box.setAttribute('tabindex', '0');
      if (fallback && !mini) {
        fallback.classList.add('is-active');
      }
      if (mini) {
        mini.setRoaming(keepRoaming);
        if (!keepRoaming) {
          mini.setPose(isCatSleeping ? 'sleep' : 'sit');
        }
        mini.show();
      }
      if (!keepRoaming) updateFallbackPose(isCatSleeping ? 'sleep' : 'sit');
      syncCustomizerUI();
      try {
        const r = stage.getBoundingClientRect();
        if (typeof window.__triggerRipple === 'function') {
          window.__triggerRipple(r.left + r.width * 0.5, r.top + r.height * 0.5, 0.68);
        }
      } catch (e) {}
      clearTimeout(timeoutId);
    }

    function hideCat() {
      if (!isVisible) return;
      userDismissedCat = true;
      isPointerOnStage = false;
      hoverHoldUntil = 0;
      clearTimeout(hoverReleaseTimer);
      if (isRoaming) stopRoaming(false);
      isVisible = false;
      stage.classList.remove('cat-visible', 'cat-peeking', 'cat-roaming', 'cat-toolbar-open', 'cat-hover-lock');
      stage.setAttribute('aria-hidden', 'true');
      if (box) box.setAttribute('tabindex', '-1');
      if (mini) mini.hide();
      if (fallback) fallback.classList.remove('is-active', 'fallback-happy');
      syncCustomizerUI();
    }

    // Unified click & double-click on cat box (guarded against drags and toolbar buttons)
    let suppressNextCatClick = false;
    box.addEventListener('click', (e) => {
      if (suppressNextCatClick) {
        suppressNextCatClick = false;
        return;
      }
      if (e && e.target && e.target.closest && e.target.closest('.cat3d-mini-toolbar, button')) return;
      if (!isVisible) showCat(true);
      petCat(e);
    });

    box.addEventListener('dblclick', (e) => {
      if (e && e.target && e.target.closest && e.target.closest('.cat3d-mini-toolbar, button')) return;
      e.stopPropagation();
      openCatCustomizer();
    });

    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        box.click();
      }
    });

    if (fallback) {
      fallback.addEventListener('click', (e) => {
        e.stopPropagation();
        if (suppressNextCatClick) {
          suppressNextCatClick = false;
          return;
        }
        petCat(e);
      });
    }

    window.__onCatWebGLContextLost = function () {
      stage.classList.remove('cat-loading-3d');
      if (fallback) {
        fallback.classList.add('is-active');
        updateFallbackPose(isCatSleeping ? 'sleep' : isCatPetting ? 'pet' : isRoaming ? 'walk' : 'sit');
      }
      say(lang === 'en' ? 'ASCII mode active 🐾' : 'Modo ASCII activo 🐾');
    };

    // Drag & Drop interaction for repositioning the cat (Pointer + Touch + Mouse)
    let isDraggingCat = false;
    let didDragCatMove = false;
    let activeDragPointerId = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    function getDragPoint(e) {
      if (e && e.touches && e.touches.length > 0) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
      if (e && e.changedTouches && e.changedTouches.length > 0) {
        return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
      }
      return {
        x: e && typeof e.clientX === 'number' ? e.clientX : 0,
        y: e && typeof e.clientY === 'number' ? e.clientY : 0
      };
    }

    function onDragStart(e) {
      if (isDraggingCat) return;
      if (e && e.type !== 'touchstart' && e.button !== undefined && e.button !== 0) return;
      if (e && e.target && typeof e.target.closest === 'function' && e.target.closest('.cat3d-mini-toolbar, .cat3d-mini-btn, button')) return;
      isDraggingCat = true;
      didDragCatMove = false;
      activeDragPointerId = e && e.pointerId !== undefined ? e.pointerId : null;
      const pt = getDragPoint(e);
      dragStartX = pt.x;
      dragStartY = pt.y;
      const pb = getParentBounds();
      const rect = stage.getBoundingClientRect();
      dragOffsetX = pt.x - rect.left;
      dragOffsetY = pt.y - rect.top;
      currentX = rect.left - pb.left;
      currentY = rect.top - pb.top;
      stage.style.cursor = 'grabbing';
      if (e && e.type === 'pointerdown' && activeDragPointerId !== null && typeof stage.setPointerCapture === 'function') {
        try { stage.setPointerCapture(activeDragPointerId); } catch (_) {}
      }
    }

    function onDragMove(e) {
      if (!isDraggingCat) return;
      if (activeDragPointerId !== null && e && e.pointerId !== undefined && e.pointerId !== activeDragPointerId) return;
      const pt = getDragPoint(e);
      if (!didDragCatMove && Math.hypot(pt.x - dragStartX, pt.y - dragStartY) < 5) return;
      didDragCatMove = true;
      const pb = getParentBounds();
      const { w: stageW, h: stageH } = getStageSize();
      const { minX, maxX, minY, maxY } = getRoamBounds(pb, stageW, stageH);
      currentX = clampVal(pt.x - pb.left - dragOffsetX, minX, maxX);
      currentY = clampVal(pt.y - pb.top - dragOffsetY, minY, maxY);
      targetX = currentX;
      targetY = currentY;
      setStageRoamPosition(currentX, currentY);
    }

    function onDragEnd(e) {
      if (!isDraggingCat) return;
      if (activeDragPointerId !== null && e && e.pointerId !== undefined && e.pointerId !== activeDragPointerId) return;
      const pointerIdToRelease = activeDragPointerId;
      isDraggingCat = false;
      activeDragPointerId = null;
      stage.style.cursor = '';
      if (pointerIdToRelease !== null && typeof stage.releasePointerCapture === 'function') {
        try {
          if (typeof stage.hasPointerCapture !== 'function' || stage.hasPointerCapture(pointerIdToRelease)) {
            stage.releasePointerCapture(pointerIdToRelease);
          }
        } catch (_) {}
      }
      if (didDragCatMove) {
        suppressNextCatClick = true;
        setTimeout(() => { suppressNextCatClick = false; }, 120);
        if (mini && typeof mini.playMeow === 'function') mini.playMeow();
        else if (window.Cat3DMini && typeof window.Cat3DMini.playMeow === 'function') window.Cat3DMini.playMeow();
      }
      if (isRoaming) {
        roamState = 'idle';
        idleWaitTimer = 1.8;
        if (mini) mini.setPose('sit');
        updateFallbackPose('sit');
      }
    }

    stage.addEventListener('pointerdown', onDragStart);
    stage.addEventListener('touchstart', onDragStart, { passive: true });
    stage.addEventListener('mousedown', onDragStart);
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pointermove', onDragMove);
      window.addEventListener('pointerup', onDragEnd);
      window.addEventListener('pointercancel', onDragEnd);
      window.addEventListener('touchmove', onDragMove, { passive: true });
      window.addEventListener('touchend', onDragEnd, { passive: true });
      window.addEventListener('touchcancel', onDragEnd, { passive: true });
      window.addEventListener('mousemove', onDragMove);
      window.addEventListener('mouseup', onDragEnd);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(timeoutId);
        if (mini) mini.pause();
      } else if (isVisible) {
        if (mini) mini.resume();
      }
    });

    // Footer "gatito 3D" button: keeps cat moving/alive AND opens live customization panel!
    const summonBtn = document.getElementById('summonCatBtn');
    if (summonBtn) {
      summonBtn.addEventListener('click', () => {
        if (!isVisible) {
          showCat(true, { preserveRoaming: true });
          startRoaming();
        } else {
          ensureCat3DMounted();
          if (mini && typeof mini.show === 'function') mini.show();
        }
        toggleCatCustomizer();
      });
    }

    let cat3DLoading = false;

    function mountCat3DInstance() {
      if (mini) return mini;
      if (cat3DMountAttempted) return null;
      if (!stage || !window.Cat3DMini || typeof window.Cat3DMini.mount !== 'function') return null;
      cat3DMountAttempted = true;
      mini = window.Cat3DMini.mount(stage);
      window.__catMini = mini;
      if (mini) {
        stage.classList.remove('cat-loading-3d');
        applyCatPrefsToMini();
        if (typeof mini.setRoaming === 'function') {
          mini.setRoaming(isRoaming);
        }
        if (typeof mini.setPose === 'function') {
          mini.setPose(isCatSleeping ? 'sleep' : isCatPetting ? 'pet' : isRoaming ? (roamState === 'walking' ? 'walk' : 'sit') : 'sit');
        }
        if (isVisible) {
          if (typeof mini.show === 'function') mini.show();
          if (document.hidden && typeof mini.pause === 'function') {
            mini.pause();
          }
        } else if (typeof mini.hide === 'function') {
          mini.hide();
        }
        if (fallback) {
          fallback.classList.remove('is-active', 'fallback-happy');
        }
        syncCustomizerUI();
      } else {
        stage.classList.remove('cat-loading-3d');
      }
      return mini;
    }

    function ensureCat3DMounted() {
      if (mini) return mini;
      if (cat3DMountAttempted) return null;
      if (window.Cat3DMini && typeof window.Cat3DMini.mount === 'function') {
        return mountCat3DInstance();
      }
      if (cat3DLoading || !stage) return null;
      cat3DLoading = true;
      loadCat3DEngines()
        .then(() => {
          cat3DLoading = false;
          mountCat3DInstance();
        })
        .catch(() => {
          cat3DLoading = false;
          stage.classList.remove('cat-loading-3d');
        });
      return mini;
    }

    function scheduleIdleCat3DMount() {
      if (cat3DMountAttempted || mini) return;
      if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(() => {
          ensureCat3DMounted();
        }, { timeout: 60 });
      } else {
        setTimeout(() => {
          ensureCat3DMounted();
        }, 20);
      }
    }

    window.__catMini = mini;
    window.__summonCat = () => showCat(true);
    window.__hideCat = hideCat;
    window.__startCatRoam = startRoaming;
    window.__stopCatRoam = () => stopRoaming(true);
    window.__toggleCatRoaming = () => {
      if (isRoaming) {
        stopRoaming(true);
        return false;
      }
      showCat(true, { forceDock: true });
      startRoaming();
      return true;
    };
    window.__isCatRoaming = () => isRoaming;
    window.__petCat = petCat;
    window.__wakeUpCat = wakeUpCat;
    window.__sleepCat = putCatToSleep;
    window.__spawnYarn = () => {
      ensureCat3DMounted();
      if (mini && typeof mini.spawnYarn === 'function') {
        mini.spawnYarn();
      }
      say(lang === 'en' ? 'Yarn ball launched! 🧶' : '¡Pateé el ovillo! 🧶');
    };
    window.__setCatFur = (fur) => setCatFurInternal(fur, true);
    window.__setCatMode = (mode) => setCatModeInternal(mode, true);
    window.__setCatAccessory = (acc) => setCatAccessoryInternal(acc, true);
    window.__setCatShowBase = (bool) => setCatShowBaseInternal(bool, true);
    window.__setCatFollowMouse = (bool) => setCatFollowMouseInternal(bool, true);
    window.__openCatCustomizer = openCatCustomizer;
    window.__closeCatCustomizer = closeCatCustomizer;
    window.__getCatConfig = () => Object.assign({}, catPrefs, { roaming: isRoaming, visible: isVisible });
    window.__syncCatCustomizerLang = syncCustomizerUI;

    if (typeof IntersectionObserver !== 'undefined') {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting && Math.random() < 0.22 && !isVisible && !userDismissedCat) {
            setTimeout(() => {
              if (!isVisible && !userDismissedCat) {
                showCat(false, { preserveRoaming: true });
                startRoaming();
              }
            }, 650);
          }
        });
      }, { threshold: 0.55 });
      document.querySelectorAll('.case, .credential-card').forEach(c => obs.observe(c));
    }

    applyStageScale();
    syncCustomizerUI();
    showCat(true);
    startRoaming();
    onPreloaderComplete(scheduleIdleCat3DMount);
  } catch (e) {}
}

function tryInitCat3D() {
  if (cat3DInitialized) return;
  initCat3D();
  if (!cat3DInitialized) {
    setTimeout(initCat3D, 250);
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryInitCat3D);
  } else {
    tryInitCat3D();
  }
}
