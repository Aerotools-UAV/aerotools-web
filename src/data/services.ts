import { IMAGES } from './images';
import type { Lang } from './i18n';
import type { ImageMetadata } from 'astro';

export type ServiceIcon =
  | 'solar'
  | 'wind'
  | 'powerline'
  | 'civil'
  | 'photogrammetry'
  | 'agro'
  | 'surveillance';

export interface ServiceCardItem {
  id: string;
  slugEs: string;
  slugEn: string;
  hrefEs: string;
  hrefEn: string;
  icon: ServiceIcon;
  image?: ImageMetadata;
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  shortDescEs: string;
  shortDescEn: string;
  ctaLabelEs: string;
  ctaLabelEn: string;
}

export interface AtomGalleryItem {
  image: ImageMetadata;
  interactive3d?: 'wind' | 'power-tower';
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  captionEs: string;
  captionEn: string;
  altEs: string;
  altEn: string;
}

export interface ServiceDetailContent {
  slugEs: string;
  slugEn: string;
  titleEs: string;
  titleEn: string;
  metaDescEs: string;
  metaDescEn: string;
  pillEs: string;
  pillEn: string;
  heroDescEs: string;
  heroDescEn: string;
  heroImage: ImageMetadata;
  kpisEs: Array<{ label: string; value: string }>;
  kpisEn: Array<{ label: string; value: string }>;
  scopeTitleEs: string;
  scopeTitleEn: string;
  scopeEs: string[];
  scopeEn: string[];
  deliverablesTitleEs: string;
  deliverablesTitleEn: string;
  deliverablesEs: string[];
  deliverablesEn: string[];
  contactServiceEs: string;
  contactServiceEn: string;
  embeddedCase?: 'viaducto' | 'jadraque';
  atomSectionTitleEs?: string;
  atomSectionTitleEn?: string;
  atomSectionDescEs?: string;
  atomSectionDescEn?: string;
  atomGallery?: AtomGalleryItem[];
}

export const SERVICES_CATALOG: ServiceCardItem[] = [
  {
    id: 'solar-pv',
    slugEs: 'inspeccion-plantas-fotovoltaicas',
    slugEn: 'solar-pv-inspection',
    hrefEs: '/inspeccion-plantas-fotovoltaicas/',
    hrefEn: '/en/solar-pv-inspection/',
    icon: 'solar',
    image: IMAGES.heroSolarPlant,
    badgeEs: 'Norma IEC TS 62446-3 · Plataforma ATOM',
    badgeEn: 'IEC TS 62446-3 · ATOM Platform',
    titleEs: 'Plantas Fotovoltaicas',
    titleEn: 'Solar PV Plants',
    shortDescEs:
      'Termografía aérea radiométrica bajo norma IEC TS 62446-3, detección de anomalías con IA, trazabilidad de números de serie y electroluminiscencia con ATOM.',
    shortDescEn:
      'Radiometric aerial thermography under IEC TS 62446-3, AI anomaly classification, module serial-number traceability, and electroluminescence powered by ATOM.',
    ctaLabelEs: 'Ver detalle técnico',
    ctaLabelEn: 'View technical details',
  },
  {
    id: 'wind-farms',
    slugEs: 'parques-eolicos',
    slugEn: 'wind-farms',
    hrefEs: '/servicios/parques-eolicos/',
    hrefEn: '/en/services/wind-farms/',
    icon: 'wind',
    image: IMAGES.atomEolicaParque,
    badgeEs: 'Plataforma ATOM 3D · Palas y torres',
    badgeEn: 'ATOM 3D Platform · Blades & towers',
    titleEs: 'Parques Eólicos',
    titleEn: 'Wind Farms',
    shortDescEs:
      'Inspección visual de alta resolución de palas, bordes de ataque, góndolas y torres con visualización interactiva en nuestra plataforma ATOM 3D.',
    shortDescEn:
      'High-resolution visual inspection of blades, leading edges, nacelles, and towers with interactive 3D visualisation in our ATOM platform.',
    ctaLabelEs: 'Explorar servicio y ATOM 3D',
    ctaLabelEn: 'Explore service & ATOM 3D',
  },
  {
    id: 'power-lines',
    slugEs: 'lineas-electricas',
    slugEn: 'power-lines',
    hrefEs: '/servicios/lineas-electricas/',
    hrefEn: '/en/services/power-lines/',
    icon: 'powerline',
    image: IMAGES.atomLatTrazado,
    badgeEs: 'Plataforma ATOM 3D · Alta tensión',
    badgeEn: 'ATOM 3D Platform · HV grids',
    titleEs: 'Líneas Eléctricas',
    titleEn: 'Power Lines',
    shortDescEs:
      'Inspección termográfica y visual de apoyos, aisladores, subestaciones y empalmes con acceso directo al gemelo digital en ATOM.',
    shortDescEn:
      'Thermographic and visual inspection of transmission towers, insulators, substations, and splices with direct access inside ATOM.',
    ctaLabelEs: 'Explorar servicio y ATOM 3D',
    ctaLabelEn: 'Explore service & ATOM 3D',
  },
  {
    id: 'civil-infrastructure',
    slugEs: 'infraestructuras-civiles',
    slugEn: 'civil-infrastructure',
    hrefEs: '/servicios/infraestructuras-civiles/',
    hrefEn: '/en/services/civil-infrastructure/',
    icon: 'civil',
    image: IMAGES.viaductoNeopreno,
    badgeEs: 'Caso real · Viaducto Mayorazgo A-7',
    badgeEn: 'Case study · Mayorazgo Viaduct A-7',
    titleEs: 'Infraestructuras Civiles',
    titleEn: 'Civil Infrastructure',
    shortDescEs:
      'Inspección técnica de viaductos (apoyos de neopreno, pilas y tableros), carreteras, puentes, grúas portuarias y estructuras industriales sin cortes de tráfico.',
    shortDescEn:
      'Technical inspection of viaducts (elastomeric bearings, piers, and decks), roads, bridges, port cranes, and industrial assets with zero road closures.',
    ctaLabelEs: 'Ver servicio y caso Viaducto',
    ctaLabelEn: 'View service & Viaduct case',
  },
  {
    id: 'photogrammetry',
    slugEs: 'fotogrametria',
    slugEn: 'photogrammetry',
    hrefEs: '/servicios/fotogrametria/',
    hrefEn: '/en/services/photogrammetry/',
    icon: 'photogrammetry',
    image: IMAGES.jadraqueAt8Castillo,
    badgeEs: 'Caso real · Castillo de Jadraque 3D',
    badgeEn: 'Case study · Jadraque Castle 3D',
    titleEs: 'Fotogrametría',
    titleEn: 'Photogrammetry',
    shortDescEs:
      'Levantamientos topográficos, ortomosaicos georreferenciados, nubes de puntos, modelos digitales de elevación y reconstrucciones 3D de alta precisión.',
    shortDescEn:
      'Topographic surveys, georeferenced orthomosaics, dense point clouds, digital elevation models, and high-precision 3D reconstructions.',
    ctaLabelEs: 'Ver servicio y caso 3D',
    ctaLabelEn: 'View service & 3D case',
  },
  {
    id: 'agroforestry',
    slugEs: 'agroforestal',
    slugEn: 'agroforestry',
    hrefEs: '/servicios/agroforestal/',
    hrefEn: '/en/services/agroforestry/',
    icon: 'agro',
    image: IMAGES.heroFixedWing,
    badgeEs: 'Multiespectral e índices NDVI',
    badgeEn: 'Multispectral & NDVI',
    titleEs: 'Aplicaciones Agroforestales',
    titleEn: 'Agroforestry Applications',
    shortDescEs:
      'Cartografía multiespectral, vigor vegetativo, estrés hídrico, inventarios forestales y agricultura de precisión con ala fija y multirrotor.',
    shortDescEn:
      'Multispectral mapping, vegetation vigour, water-stress analysis, forestry inventories, and precision agriculture using fixed-wing and multirotor UAS.',
    ctaLabelEs: 'Explorar servicio',
    ctaLabelEn: 'Explore service',
  },
  {
    id: 'surveillance-conservation',
    slugEs: 'vigilancia-conservacion',
    slugEn: 'surveillance-conservation',
    hrefEs: '/servicios/vigilancia-conservacion/',
    hrefEn: '/en/services/surveillance-conservation/',
    icon: 'surveillance',
    image: IMAGES.vigilanciaDroneDock,
    badgeEs: 'Monitorización ambiental',
    badgeEn: 'Environmental monitoring',
    titleEs: 'Vigilancia y Conservación',
    titleEn: 'Surveillance & Conservation',
    shortDescEs:
      'Monitorización aérea con cámaras térmicas y ópticas de largo alcance para protección ambiental, fauna silvestre, perímetros e incidencias.',
    shortDescEn:
      'Long-range optical and thermal aerial monitoring for environmental protection, wildlife conservation, perimeter security, and incident response.',
    ctaLabelEs: 'Explorar servicio',
    ctaLabelEn: 'Explore service',
  },
];

export const SERVICE_DETAILS: Record<string, ServiceDetailContent> = {
  'parques-eolicos': {
    slugEs: 'parques-eolicos',
    slugEn: 'wind-farms',
    titleEs: 'Inspección de Parques Eólicos con Dron',
    titleEn: 'Wind Farm & Turbine Drone Inspection',
    metaDescEs:
      'Inspección visual de alta resolución de palas, bordes de ataque, bujes y torres en parques eólicos con drones de Aerotools UAV.',
    metaDescEn:
      'High-resolution drone inspection of wind turbine blades, leading edges, hubs, and towers by Aerotools UAV.',
    pillEs: 'Operaciones y Servicios · Energía Eólica',
    pillEn: 'Operations & Services · Wind Energy',
    heroDescEs:
      'Capturamos el estado superficial completo de las tres palas por aerogenerador (borde de ataque, borde de salida, intradós, extradós y punta), además de góndola y fuste, minimizando los tiempos de parada frente a trabajos verticales o plataformas.',
    heroDescEn:
      'We capture the full external surface of all three blades per wind turbine (leading edge, trailing edge, suction/pressure sides, and tip) plus nacelle and tower, cutting downtime compared with rope access or hydraulic platforms.',
    heroImage: IMAGES.dronAerotools,
    kpisEs: [
      { label: 'Elementos clave', value: 'Palas, punta, buje y torre' },
      { label: 'Captura óptica', value: 'Detalle submilimétrico RGB' },
      { label: 'Eficiencia', value: 'Mínima parada de máquina' },
      { label: 'Trazabilidad', value: 'Indexado por pala y metro' },
    ],
    kpisEn: [
      { label: 'Target assets', value: 'Blades, tips, hub & tower' },
      { label: 'Optical capture', value: 'Sub-millimetre RGB detail' },
      { label: 'Efficiency', value: 'Minimal turbine downtime' },
      { label: 'Traceability', value: 'Indexed by blade & span' },
    ],
    scopeTitleEs: 'Qué inspeccionamos en cada aerogenerador',
    scopeTitleEn: 'What we inspect on every turbine',
    scopeEs: [
      'Erosión y delaminación en borde de ataque y punteras de pala.',
      'Fisuras longitudinales/transversales, impactos de rayo y desperfectos en receptores.',
      'Estado de sellado en unión raíz-buje, góndola, anemómetros y balizamiento.',
      'Revisión visual de soldaduras exteriores, bridas y pintado en torre.',
    ],
    scopeEn: [
      'Leading-edge erosion, delamination, and blade-tip wear.',
      'Longitudinal or transverse cracks, lightning strikes, and receptor condition.',
      'Root-to-hub sealing, nacelle exterior, anemometers, and aviation warning lights.',
      'Visual review of external tower welds, flanges, and coating integrity.',
    ],
    deliverablesTitleEs: 'Entregables técnicos para O&M e ingeniería',
    deliverablesTitleEn: 'Engineering & O&M deliverables',
    deliverablesEs: [
      'Acceso directo a nuestra plataforma ATOM 3D para navegar el parque sobre terreno real y gemelo WebGL de cada aerogenerador.',
      'Localización 3D interactiva por pala (A/B/C), cara y distancia desde raíz con filtros de severidad.',
      'Informe técnico clasificado de patologías por urgencia y prioridad de reparación.',
      'Comparativa multianual para seguimiento de progresión de daños y datos exportables O&M.',
    ],
    deliverablesEn: [
      'Direct client access to our ATOM 3D platform to navigate the wind farm terrain and inspect each turbine’s WebGL Digital Twin.',
      'Interactive 3D defect tagging by blade (A/B/C), surface, and distance from root with severity filters.',
      'Technical defect report classified by urgency and repair priority.',
      'Year-on-year comparison to track damage progression alongside exportable O&M datasets.',
    ],
    contactServiceEs: 'Parques Eólicos',
    contactServiceEn: 'Wind Farms',
    atomSectionTitleEs: 'Así visualiza el cliente su parque eólico en ATOM',
    atomSectionTitleEn: 'How clients inspect their wind farm in ATOM',
    atomSectionDescEs:
      'Además de los informes y fotografías de detalle, entregamos acceso completo a ATOM para explorar la implantación sobre terreno 3D y abrir el gemelo interactivo por pala de cada aerogenerador.',
    atomSectionDescEn:
      'In addition to technical reports and high-resolution imagery, clients receive full access to ATOM to navigate the 3D terrain layout and inspect every turbine blade inside the interactive WebGL viewer.',
    atomGallery: [
      {
        image: IMAGES.atomEolicaParque,
        badgeEs: 'Mapa 3D del Parque',
        badgeEn: '3D Wind Farm Map',
        titleEs: 'Implantación orográfica y estado por aerogenerador',
        titleEn: 'Topographic layout and per-turbine health overview',
        captionEs:
          'Vista tridimensional del parque eólico en ATOM mostrando cada WTG con código de color por severidad y enlace al modelo 3D individual.',
        captionEn:
          '3D view of the wind farm inside ATOM showing each WTG colour-coded by defect severity and linked to its individual 3D twin.',
        altEs: 'Vista 3D de parque eólico en la plataforma ATOM de Aerotools',
        altEn: '3D wind farm view inside the Aerotools ATOM platform',
      },
      {
        image: IMAGES.atomEolicaAerogenerador,
        interactive3d: 'wind',
        badgeEs: 'Gemelo 3D Interactivo · Rotor y Palas',
        badgeEn: 'Interactive 3D Twin · Rotor & Blades',
        titleEs: 'Localización exacta de daños en Pala A, B y C',
        titleEn: 'Exact defect pinpointing on Blade A, B & C',
        captionEs:
          'Modelo 3D interactivo real en Three.js WebGL: gira el aerogenerador 360°, haz zoom, pausa el rotor, alterna incidencias sobre las palas o amplía el visor.',
        captionEn:
          'Live Three.js WebGL 3D turbine model: orbit 360°, zoom in, pause rotor blades, toggle blade defect markers, or expand full-screen.',
        altEs: 'Modelo 3D interactivo de aerogenerador en ATOM con incidencias en palas',
        altEn: 'Interactive 3D wind turbine model in ATOM highlighting blade defects',
      },
    ],
  },
  'lineas-electricas': {
    slugEs: 'lineas-electricas',
    slugEn: 'power-lines',
    titleEs: 'Inspección de Líneas Eléctricas con Dron',
    titleEn: 'Power Line & Grid Drone Inspection',
    metaDescEs:
      'Inspección aérea visual y termográfica de líneas eléctricas de alta y media tensión, apoyos, aisladores, empalmes y visualización en plataforma ATOM.',
    metaDescEn:
      'Aerial visual and thermographic inspection of high and medium-voltage power lines, towers, insulators, splices, and ATOM platform access.',
    pillEs: 'Operaciones y Servicios · Redes Eléctricas',
    pillEn: 'Operations & Services · Power Grids',
    heroDescEs:
      'Ejecutamos inspecciones duales (termografía radiométrica + RGB de gran aumento) sobre líneas eléctricas de alta y media tensión y subestaciones, entregando el acceso interactivo a nuestra plataforma ATOM junto con los informes técnicos.',
    heroDescEn:
      'We carry out dual-sensor (radiometric thermal + high-zoom RGB) inspections along high- and medium-voltage corridors and substations, delivering interactive ATOM platform access alongside technical reports.',
    heroImage: IMAGES.atomLatTrazado,
    kpisEs: [
      { label: 'Sensores', value: 'Termografía + Zoom RGB' },
      { label: 'Plataforma', value: 'Acceso a ATOM 3D LAT' },
      { label: 'Servicio', value: 'Inspección en tensión (sin corte)' },
      { label: 'Seguridad', value: 'Cero ascenso en altura' },
    ],
    kpisEn: [
      { label: 'Sensors', value: 'Thermography + Optical Zoom' },
      { label: 'Platform', value: 'ATOM 3D Grid access' },
      { label: 'Availability', value: 'Live-line inspection (no outage)' },
      { label: 'Safety', value: 'Zero tower-climbing risk' },
    ],
    scopeTitleEs: 'Alcance de la inspección en red aérea',
    scopeTitleEn: 'Overhead grid inspection scope',
    scopeEs: [
      'Detección térmica de puntos calientes en grapas, empalmes, puentes flojos y seccionadores.',
      'Inspección óptica cercana de cadenas de aisladores, herrajes, amortiguadores y cable de guarda.',
      'Revisión estructural de celosías, cimentaciones, pasos aéreo-subterráneos (PAS) y subestaciones.',
      'Control de anchura de calle de seguridad y arbolado cercano en tramos forestales.',
    ],
    scopeEn: [
      'Thermal hotspot detection on clamps, compression splices, jumpers, and disconnect switches.',
      'Close-range optical checks of insulator strings, hardware, dampers, and shield wires.',
      'Structural inspection of lattice towers, foundations, overhead-to-underground transitions, and substations.',
      'Vegetation encroachment monitoring along forested transmission rights-of-way.',
    ],
    deliverablesTitleEs: 'Entregables e informes en ATOM',
    deliverablesTitleEn: 'ATOM deliverables & reporting',
    deliverablesEs: [
      'Acceso completo a nuestra plataforma ATOM: mapa interactivo 3D del trazado LAT, vanos, apoyos y SET.',
      'Visor 3D individual por apoyo con imágenes radiométricas IR y RGB, salto térmico (ΔT) y orientación de disparo.',
      'Inventario de anomalías críticas, graves y leves para mantenimiento predictivo.',
      'Cartografía GIS/KML exportable e informe ejecutivo PDF.',
    ],
    deliverablesEn: [
      'Full client access to ATOM: interactive 3D map of the HV corridor, spans, towers, and substation.',
      'Per-tower 3D inspector pairing radiometric IR and RGB frames with ΔT delta values and camera angles.',
      'Prioritised defect inventory (critical, major, minor) for predictive maintenance.',
      'Exportable GIS/KML layers alongside a structured PDF engineering report.',
    ],
    contactServiceEs: 'Líneas Eléctricas',
    contactServiceEn: 'Power Lines',
    atomSectionTitleEs: 'Así visualiza el cliente su línea eléctrica y subestación en ATOM',
    atomSectionTitleEn: 'How clients inspect their power line and substation in ATOM',
    atomSectionDescEs:
      'Junto a los entregables tradicionales, el cliente accede a su trazado completo en ATOM para navegar por apoyos, subestación y fotografías térmicas/RGB posicionadas en 3D.',
    atomSectionDescEn:
      'Alongside traditional engineering reports, clients gain interactive access to their corridor inside ATOM to inspect towers, substations, and 3D-positioned thermal/RGB captures.',
    atomGallery: [
      {
        image: IMAGES.atomLatTrazado,
        badgeEs: 'Trazado 3D LAT',
        badgeEn: '3D HV Corridor',
        titleEs: 'Vista global de subestación, apoyos y vanos',
        titleEn: 'Overview of substation, towers, and spans',
        captionEs:
          'Modelo tridimensional georreferenciado de toda la línea de evacuación con conteo de incidencias y filtros térmicos por tipología.',
        captionEn:
          'Georeferenced 3D model of the full power line corridor with defect counts and thermal gradient filters.',
        altEs: 'Trazado 3D completo de línea eléctrica y subestación en ATOM (anonimizado)',
        altEn: 'Full 3D power line and substation corridor inside ATOM (anonymised)',
      },
      {
        image: IMAGES.atomLatTermica,
        interactive3d: 'power-tower',
        badgeEs: 'Gemelo 3D Interactivo · Apoyos LAT',
        badgeEn: 'Interactive 3D Twin · HV Towers',
        titleEs: 'Modelos 3D interactivos de apoyos: Celosía, PAS y 30 kV',
        titleEn: 'Interactive 3D tower twins: Lattice, OH-UG & 30 kV',
        captionEs:
          'Explora en Three.js WebGL nuestras tres tipologías reales de apoyo (Celosía LAT, Paso Aéreo-Subterráneo PAS y Hormigón 30 kV Bóveda): rota 360°, enfoca aisladores y alterna puntos térmicos ΔT.',
        captionEn:
          'Explore three real overhead tower models in Three.js WebGL (HV Lattice, Overhead-to-Underground PAS, and 30 kV Concrete): orbit 360°, zoom to insulators, and toggle thermal ΔT markers.',
        altEs: 'Visor 3D interactivo de apoyo eléctrico en ATOM',
        altEn: 'Interactive 3D power tower viewer inside ATOM',
      },
      {
        image: IMAGES.atomLatApoyo,
        badgeEs: 'Detalle de Apoyo',
        badgeEn: 'Tower Alignment',
        titleEs: 'Inspección individualizada de celosía y conductores',
        titleEn: 'Individual lattice tower and conductor check',
        captionEs:
          'Navegación fluida sobre terreno para inspeccionar cadenas de aisladores, grapas y conductores con indicador térmico por apoyo.',
        captionEn:
          'Smooth 3D terrain navigation to check insulator strings, clamps, and conductors with per-tower status markers.',
        altEs: 'Detalle 3D de apoyo eléctrico y vanos en ATOM (anonimizado)',
        altEn: '3D view of lattice transmission tower in ATOM (anonymised)',
      },
      {
        image: IMAGES.atomLatSubestacion,
        badgeEs: 'Subestación (SET)',
        badgeEn: 'Substation (SET)',
        titleEs: 'Digitalización 3D e inspección térmica de subestación',
        titleEn: '3D substation model and thermal verification',
        captionEs:
          'Integración conjunta del parque de transformación, transformadores y salida aérea dentro del mismo gemelo digital en ATOM.',
        captionEn:
          'Unified integration of transformers, switchgear, and outgoing HV towers inside the same ATOM Digital Twin.',
        altEs: 'Modelo 3D de subestación eléctrica en plataforma ATOM (anonimizado)',
        altEn: '3D electrical substation twin inside ATOM platform (anonymised)',
      },
      {
        image: IMAGES.atomLatSubestacion3d,
        badgeEs: 'Visor 3D SET + IR',
        badgeEn: '3D Substation + IR',
        titleEs: 'Modelo 3D de subestación con disparos térmicos',
        titleEn: '3D substation twin with radiometric IR frames',
        captionEs:
          'Inspección individualizada de transformadores, botellas terminales y aparamenta en modelo Three.js con los disparos térmicos asociados.',
        captionEn:
          'Detailed verification of power transformers, cable terminations, and switchgear inside the 3D viewer paired with thermal captures.',
        altEs: 'Visor 3D interactivo de subestación eléctrica con termografía en ATOM',
        altEn: 'Interactive 3D substation twin with thermal imagery in ATOM',
      },
    ],
  },
  'infraestructuras-civiles': {
    slugEs: 'infraestructuras-civiles',
    slugEn: 'civil-infrastructure',
    titleEs: 'Inspección de Infraestructuras Civiles con Dron',
    titleEn: 'Civil Infrastructure Drone Inspection',
    metaDescEs:
      'Inspección técnica con dron de viaductos, apoyos de neopreno, puentes, carreteras, grúas portuarias e instalaciones industriales sin cortes de tráfico.',
    metaDescEn:
      'Technical drone inspection of viaducts, elastomeric bearings, bridges, highways, port cranes, and industrial assets with zero road closures.',
    pillEs: 'Operaciones y Servicios · Obra Civil y Viaria',
    pillEn: 'Operations & Services · Civil & Highway Works',
    heroDescEs:
      'Accedemos con precisión a zonas de difícil alcance bajo tableros, estribos, pilas, grúas portuarias y grandes estructuras industriales para documentar patologías y elementos críticos sin montar andamios ni cortar el tráfico.',
    heroDescEn:
      'We gain safe close-range access under bridge decks, piers, abutments, port cranes, and heavy industrial assets to document defects and critical bearings without scaffolding or road closures.',
    heroImage: IMAGES.viaductoNeopreno,
    kpisEs: [
      { label: 'Activos', value: 'Viaductos, puentes y puertos' },
      { label: 'Acceso', value: 'Bajo tablero y zonas confinadas' },
      { label: 'Operativa', value: 'Sin cortes ni camión cesta' },
      { label: 'Caso real', value: 'Viaducto Mayorazgo (A-7)' },
    ],
    kpisEn: [
      { label: 'Assets', value: 'Viaducts, bridges & ports' },
      { label: 'Access', value: 'Under-deck & confined zones' },
      { label: 'Operations', value: 'No closures or access trucks' },
      { label: 'Case study', value: 'Mayorazgo Viaduct (A-7)' },
    ],
    scopeTitleEs: 'Qué resolvemos en infraestructuras civiles',
    scopeTitleEn: 'Civil engineering inspection capabilities',
    scopeEs: [
      'Verificación de aparatos de apoyo de neopreno, juntas de dilatación y asientos en pilas y estribos.',
      'Detección de fisuración en hormigón, eflorescencias, humedades, desconchados y armaduras vistas.',
      'Inspección en altura de grúas portuarias, cubiertas industriales, chimeneas y depósitos.',
      'Apoyo visual y geométrico continuo para ingenierías, constructoras y concesionarias.',
    ],
    scopeEn: [
      'Inspection of elastomeric neoprene bearings, expansion joints, piers, and abutments.',
      'Detection of concrete cracking, efflorescence, seepage, spalling, and exposed rebar.',
      'High-altitude inspection of port cranes, industrial roofs, stacks, and storage tanks.',
      'Repeatable visual and geometric documentation for civil consultancies and concessionaires.',
    ],
    deliverablesTitleEs: 'Entregables trazables',
    deliverablesTitleEn: 'Traceable deliverables',
    deliverablesEs: [
      'Acceso directo a ATOM 3D para navegar por el viaducto sobre el terreno, revisar el tablero inferior y filtrar incidencias estructurales.',
      'Vídeo 4K y fotografía macro indexada por pila, estribo, neopreno y vano.',
      'Ortoimágenes de alzados para medición de fisuras y lesiones superficiales.',
      'Informe técnico de conservación listo para incorporar al expediente de obra.',
    ],
    deliverablesEn: [
      'Direct access to ATOM 3D to navigate the viaduct over real terrain, inspect the bridge soffit, and filter structural findings.',
      '4K inspection footage and macro imagery indexed by pier, abutment, bearing, and span.',
      'Elevation orthoimages for crack-width and surface-defect measurement.',
      'Maintenance engineering report formatted for asset management records.',
    ],
    contactServiceEs: 'Infraestructuras Civiles',
    contactServiceEn: 'Civil Infrastructure',
    embeddedCase: 'viaducto',
    atomSectionTitleEs: 'Así visualiza el cliente un viaducto dentro de ATOM 3D',
    atomSectionTitleEn: 'How clients inspect a viaduct inside ATOM 3D',
    atomSectionDescEs:
      'Además de las grabaciones y fotografías macro de campo, integramos el gemelo estructural 3D en nuestra plataforma ATOM para localizar cada fisura, eflorescencia o deformación de neopreno sobre pilas, vanos y tablero.',
    atomSectionDescEn:
      'Alongside field 4K footage and macro imagery, we integrate the 3D structural twin inside ATOM so engineering teams can pinpoint every crack, spall, or bearing deformation across piers, spans, and soffits.',
    atomGallery: [
      {
        image: IMAGES.atomViaductoGeneral,
        badgeEs: 'Modelo 3D de Entorno',
        badgeEn: '3D Terrain Twin',
        titleEs: 'Viaducto Mayorazgo georreferenciado sobre la A-7',
        titleEn: 'Mayorazgo Viaduct georeferenced over the A-7',
        captionEs:
          'Vista general en ATOM 3D con ubicación de pilas, vanos, estribos y estado general de la estructura sobre ortofoto real.',
        captionEn:
          'Overview inside ATOM 3D displaying piers, spans, abutments, and overall asset status over real terrain imagery.',
        altEs: 'Vista aérea en ATOM 3D del Viaducto Mayorazgo sobre la A-7 en Málaga',
        altEn: 'Aerial view inside ATOM 3D of Mayorazgo Viaduct over the A-7 in Málaga',
      },
      {
        image: IMAGES.atomViaductoBajoTablero,
        badgeEs: 'Vista Bajo Tablero',
        badgeEn: 'Under-Deck Angle',
        titleEs: 'Navegación 3D bajo dinteles y apoyos de neopreno',
        titleEn: '3D navigation beneath pier caps & bearings',
        captionEs:
          'Exploración tridimensional del espacio confinado entre vigas, pilas y apoyos de neopreno sin afección al tráfico inferior.',
        captionEn:
          '3D inspection view beneath girders, pier caps, and elastomeric bearings without disrupting live traffic below.',
        altEs: 'Vista bajo tablero en ATOM 3D mostrando pilas y apoyos de neopreno',
        altEn: 'Under-deck view in ATOM 3D highlighting piers and neoprene bearings',
      },
      {
        image: IMAGES.atomViaductoGemelo,
        badgeEs: 'Gemelo Estructural WebGL',
        badgeEn: 'WebGL Structural Twin',
        titleEs: 'Inventario interactivo de patologías por elemento',
        titleEn: 'Interactive defect log per structural element',
        captionEs:
          'Hotspots 3D sobre fisuras longitudinales en fuste, deformación excesiva de neopreno, eflorescencias o corrosión con nivel de urgencia.',
        captionEn:
          'Interactive 3D hotspots covering shaft cracks, excessive bearing deformation, efflorescence, and rebar corrosion.',
        altEs: 'Gemelo estructural WebGL en ATOM con incidencias detectadas en el Viaducto Mayorazgo',
        altEn: 'WebGL structural twin in ATOM displaying logged viaduct anomalies',
      },
    ],
  },
  fotogrametria: {
    slugEs: 'fotogrametria',
    slugEn: 'photogrammetry',
    titleEs: 'Fotogrametría y Levantamientos 3D con Dron',
    titleEn: 'Drone Photogrammetry & 3D Surveying',
    metaDescEs:
      'Levantamientos topográficos, ortomosaicos, modelos digitales de superficie, nubes de puntos y modelado 3D de alta precisión con drones Aerotools.',
    metaDescEn:
      'Topographic surveys, orthomosaics, digital surface models, dense point clouds, and high-precision 3D modelling with Aerotools drones.',
    pillEs: 'Operaciones y Servicios · Topografía y 3D',
    pillEn: 'Operations & Services · Surveying & 3D',
    heroDescEs:
      'Ejecutamos campañas aéreas nadirales y oblicuas de alta densidad para generar ortofotos verdaderas, modelos digitales del terreno y superficie (MDT/MDS), nubes de puntos y gemelos 3D tanto en entornos naturales y taludes como en patrimonio y obra civil.',
    heroDescEn:
      'We execute high-overlap nadir and oblique drone surveys to produce true orthomosaics, DTM/DSM elevation models, dense point clouds, and textured 3D meshes across natural terrain, slopes, heritage sites, and civil works.',
    heroImage: IMAGES.jadraqueAt8Castillo,
    kpisEs: [
      { label: 'Entregables', value: 'LAS/LAZ, Ortofotos y Malla 3D' },
      { label: 'Georreferenciación', value: 'RTK / Puntos de apoyo (GCP)' },
      { label: 'Aplicación', value: 'Topografía, taludes y patrimonio' },
      { label: 'Caso real', value: 'Castillo de Jadraque (AT8)' },
    ],
    kpisEn: [
      { label: 'Deliverables', value: 'LAS/LAZ, Orthophotos & 3D Mesh' },
      { label: 'Georeferencing', value: 'RTK / Ground Control Points' },
      { label: 'Scope', value: 'Topography, slopes & heritage' },
      { label: 'Case study', value: 'Jadraque Castle (AT8)' },
    ],
    scopeTitleEs: 'Alcance topográfico y de modelado',
    scopeTitleEn: 'Surveying & 3D modelling scope',
    scopeEs: [
      'Levantamientos topográficos completos y obtención de curvas de nivel para proyectos de ingeniería.',
      'Cálculo exacto de cubicaciones, desmontes, acopios y control de avance de obra en canteras y movimiento de tierras.',
      'Vuelos oblicuos de proximidad para fachadas, torres, patrimonio histórico y paramentos verticales.',
      'Auscultación geométrica de taludes y laderas en corredores viarios o ferroviarios.',
    ],
    scopeEn: [
      'Complete topographic surveys and contour generation for engineering design.',
      'Accurate stockpile, cut-and-fill, and earthworks volumetric calculations.',
      'Close-range oblique orbits for facades, towers, historic monuments, and vertical walls.',
      'Geometric monitoring of rock slopes and cuttings along road or rail corridors.',
    ],
    deliverablesTitleEs: 'Formatos y compatibilidad CAD/GIS',
    deliverablesTitleEn: 'CAD & GIS deliverable formats',
    deliverablesEs: [
      'Nube de puntos densa georreferenciada (.LAS / .LAZ / .E57).',
      'Ortomosaico de alta resolución (.GeoTIFF) y modelos MDT / MDS.',
      'Malla 3D texturizada (.OBJ / .FBX) y planos vectoriales listos para CAD y GIS.',
      'Vídeo de recorrido virtual sobre modelo 3D para presentación técnica.',
    ],
    deliverablesEn: [
      'Georeferenced dense point clouds (.LAS / .LAZ / .E57).',
      'High-resolution orthomosaics (.GeoTIFF) and DTM / DSM elevation surfaces.',
      'Textured 3D meshes (.OBJ / .FBX) and vector outputs ready for CAD and GIS.',
      '3D model flythrough videos for technical and stakeholder presentations.',
    ],
    contactServiceEs: 'Fotogrametría',
    contactServiceEn: 'Photogrammetry',
    embeddedCase: 'jadraque',
  },
  agroforestal: {
    slugEs: 'agroforestal',
    slugEn: 'agroforestry',
    titleEs: 'Aplicaciones Agroforestales con Dron',
    titleEn: 'Agroforestry Drone Applications',
    metaDescEs:
      'Cartografía multiespectral, índices NDVI/NDRE, control de vigor vegetal, estrés hídrico e inventarios forestales con drones de ala fija y multirrotor.',
    metaDescEn:
      'Multispectral mapping, NDVI/NDRE vegetation indices, water-stress monitoring, and forestry inventories with fixed-wing and multirotor drones.',
    pillEs: 'Operaciones y Servicios · Agroforestal',
    pillEn: 'Operations & Services · Agroforestry',
    heroDescEs:
      'Integramos sensórica multiespectral y plataformas de ala fija y multirrotor para cubrir grandes extensiones agrícolas y forestales, convirtiendo los datos aéreos en mapas de prescripción y diagnóstico agronómico accionable.',
    heroDescEn:
      'We combine multispectral sensors with fixed-wing and multirotor platforms to cover extensive agricultural and forestry tracts, turning aerial imagery into actionable prescription and health maps.',
    heroImage: IMAGES.heroFixedWing,
    kpisEs: [
      { label: 'Sensórica', value: 'Multiespectral, RGB y térmica' },
      { label: 'Cobertura', value: 'Ala fija para grandes áreas' },
      { label: 'Índices', value: 'NDVI, NDRE, SAVI y vigor' },
      { label: 'Aplicación', value: 'Cultivos y masas forestales' },
    ],
    kpisEn: [
      { label: 'Payloads', value: 'Multispectral, RGB & thermal' },
      { label: 'Coverage', value: 'Fixed-wing for large tracts' },
      { label: 'Indices', value: 'NDVI, NDRE, SAVI & vigour' },
      { label: 'Domain', value: 'Crops & forestry estates' },
    ],
    scopeTitleEs: 'Qué aportamos al sector agrícola y forestal',
    scopeTitleEn: 'How we support agriculture & forestry',
    scopeEs: [
      'Detección temprana de estrés hídrico, carencias nutricionales y focos de plagas por sectores.',
      'Inventarios forestales, conteo de pies, cálculo de biomasa y altura de dosel arbóreo.',
      'Evaluación post-incendio, seguimiento de reforestaciones y cartografía de parcelas.',
      'Generación de mapas de prescripción para abonado o riego variable.',
    ],
    scopeEn: [
      'Early detection of water stress, nutrient deficiencies, and pest outbreaks by zone.',
      'Forestry inventories, tree counting, biomass estimation, and canopy height models.',
      'Post-fire assessment, reforestation tracking, and parcel boundary mapping.',
      'Variable-rate prescription maps for precision irrigation and fertilisation.',
    ],
    deliverablesTitleEs: 'Entregables cartográficos',
    deliverablesTitleEn: 'Mapping deliverables',
    deliverablesEs: [
      'Mapas de reflectancia y vigor vegetativo (NDVI / NDRE) georreferenciados.',
      'Ortomosaicos multiespectrales calibrados radiométricamente.',
      'Capas vectoriales compatibles con maquinaria agrícola y visores GIS (Shapefile / GeoJSON).',
      'Informe agronómico o forestal con zonas de actuación priorizadas.',
    ],
    deliverablesEn: [
      'Georeferenced vegetation vigour and stress maps (NDVI / NDRE).',
      'Radiometrically calibrated multispectral orthomosaics.',
      'Vector prescription layers compatible with farm machinery and GIS (Shapefile / GeoJSON).',
      'Agronomic or forestry summary report with prioritised intervention zones.',
    ],
    contactServiceEs: 'Aplicaciones Agroforestales',
    contactServiceEn: 'Agroforestry Applications',
  },
  'vigilancia-conservacion': {
    slugEs: 'vigilancia-conservacion',
    slugEn: 'surveillance-conservation',
    titleEs: 'Vigilancia y Conservación Ambiental con Dron',
    titleEn: 'Drone Surveillance & Environmental Conservation',
    metaDescEs:
      'Monitorización aérea con cámaras ópticas de largo alcance y sensores térmicos para conservación ambiental, fauna silvestre y vigilancia técnica.',
    metaDescEn:
      'Aerial monitoring using long-range optical and thermal payloads for environmental conservation, wildlife protection, and technical surveillance.',
    pillEs: 'Operaciones y Servicios · Medio Ambiente y Seguridad',
    pillEn: 'Operations & Services · Environment & Security',
    heroDescEs:
      'Desplegamos sistemas UAS con cámaras estabilizadas de gran zoom y visión térmica nocturna/diurna para apoyar la protección del medio ambiente, el seguimiento de fauna sin perturbación y la vigilancia de grandes recintos o zonas remotas.',
    heroDescEn:
      'We deploy UAS equipped with stabilised high-zoom optical and day/night thermal cameras to support environmental protection, non-intrusive wildlife monitoring, and wide-area perimeter surveillance.',
    heroImage: IMAGES.vigilanciaDroneDock,
    kpisEs: [
      { label: 'Capacidad', value: 'Óptico largo alcance + Térmico' },
      { label: 'Operativa', value: 'Diurna y nocturna' },
      { label: 'Enfoque', value: 'Fauna, entorno y perímetros' },
      { label: 'Normativa', value: 'Operador UAS habilitado (UE y UK)' },
    ],
    kpisEn: [
      { label: 'Capability', value: 'Long-range optical + Thermal' },
      { label: 'Operations', value: 'Day & night missions' },
      { label: 'Focus', value: 'Wildlife, habitats & perimeters' },
      { label: 'Compliance', value: 'Authorised UAS operator (EU & UK)' },
    ],
    scopeTitleEs: 'Ámbitos de actuación',
    scopeTitleEn: 'Operational scope',
    scopeEs: [
      'Censos no invasivos de fauna silvestre y seguimiento de especies protegidas.',
      'Detección de vertidos, intrusiones en áreas protegidas y control de incendios o puntos calientes residuales.',
      'Vigilancia aérea preventiva de grandes instalaciones industriales, parques solares y perímetros críticos.',
      'Transmisión de vídeo en directo a centro de control o puesto de mando avanzado.',
    ],
    scopeEn: [
      'Non-intrusive wildlife censuses and monitoring of protected habitats.',
      'Detection of illegal dumping, protected-area intrusions, and post-fire residual hotspots.',
      'Preventative aerial surveillance for industrial estates, solar plants, and critical perimeters.',
      'Live video telemetry streaming to control rooms or field command posts.',
    ],
    deliverablesTitleEs: 'Soporte operativo e informes',
    deliverablesTitleEn: 'Operational outputs & reporting',
    deliverablesEs: [
      'Registro de vídeo georreferenciado con marca temporal y telemetría de vuelo.',
      'Cartografía de incidencias, coordenadas exactas y capturas térmicas/RGB.',
      'Cobertura periódica programada o respuesta rápida bajo demanda.',
      'Coordinación bajo protocolos de seguridad aérea y normativa vigente.',
    ],
    deliverablesEn: [
      'Timestamped georeferenced video logs with embedded flight telemetry.',
      'Incident mapping, exact GPS coordinates, and thermal/RGB evidence captures.',
      'Scheduled recurring patrols or rapid on-demand deployment.',
      'Full coordination under aviation safety procedures and current regulations.',
    ],
    contactServiceEs: 'Vigilancia y Conservación',
    contactServiceEn: 'Surveillance & Conservation',
  },
};

export function getServiceBySlug(slug: string, lang: Lang): ServiceDetailContent | undefined {
  return Object.values(SERVICE_DETAILS).find((s) =>
    lang === 'es' ? s.slugEs === slug : s.slugEn === slug,
  );
}
