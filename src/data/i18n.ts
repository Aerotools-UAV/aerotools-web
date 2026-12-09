import { IMAGES } from './images';

export type Lang = 'es' | 'en';

export const ROUTE_PAIRS: Array<{ es: string; en: string }> = [
  { es: '/', en: '/en/' },
  { es: '/inspeccion-plantas-fotovoltaicas/', en: '/en/solar-pv-inspection/' },
  { es: '/servicios/parques-eolicos/', en: '/en/services/wind-farms/' },
  { es: '/servicios/lineas-electricas/', en: '/en/services/power-lines/' },
  { es: '/servicios/infraestructuras-civiles/', en: '/en/services/civil-infrastructure/' },
  { es: '/servicios/fotogrametria/', en: '/en/services/photogrammetry/' },
  { es: '/servicios/agroforestal/', en: '/en/services/agroforestry/' },
  { es: '/servicios/vigilancia-conservacion/', en: '/en/services/surveillance-conservation/' },
  { es: '/atom/', en: '/en/atom/' },
  { es: '/experiencia/', en: '/en/experience/' },
  { es: '/proyectos/castillo-de-jadraque/', en: '/en/projects/jadraque-castle/' },
  { es: '/proyectos/viaducto-mayorazgo/', en: '/en/projects/mayorazgo-viaduct/' },
  { es: '/contacto/', en: '/en/contact/' },
  { es: '/aviso-legal/', en: '/en/legal-notice/' },
  { es: '/politica-de-privacidad/', en: '/en/privacy-policy/' },
  { es: '/accesibilidad/', en: '/en/accessibility/' },
  { es: '/mapa-web/', en: '/en/sitemap/' },
];

export function getAlternatePath(pathname: string, targetLang: Lang): string {
  const normalized = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  for (const pair of ROUTE_PAIRS) {
    const esNorm = pair.es.length > 1 ? pair.es.replace(/\/$/, '') : pair.es;
    const enNorm = pair.en.length > 1 ? pair.en.replace(/\/$/, '') : pair.en;
    if (normalized === esNorm || normalized === enNorm) {
      return targetLang === 'es' ? pair.es : pair.en;
    }
  }
  return targetLang === 'es' ? '/' : '/en/';
}

export const UI = {
  es: {
    skipToContent: 'Ir al contenido',
    defaultDescription:
      'Aerotools UAV — Ingeniería con drones para aplicaciones industriales, desarrollo de proyectos I+D y operaciones automatizadas con drones.',
    tagline: 'Ingeniería con Drones para aplicaciones industriales',
    nav: [
      { label: 'Fotovoltaica', href: '/inspeccion-plantas-fotovoltaicas/' },
      { label: 'ATOM', href: '/atom/' },
      { label: 'Experiencia', href: '/experiencia/' },
      { label: 'Servicios', href: '/#servicios' },
      { label: 'Contacto', href: '/contacto/' },
    ],
    footer: {
      explore: 'Explorar',
      contact: 'Contacto',
      ctaTitle: '¿Hablamos de tu proyecto?',
      ctaDesc:
        'Cuéntanos qué activo necesitas inspeccionar o modelar y nuestro equipo de ingeniería te responde directamente.',
      ctaButton: 'Contactar con ingeniería',
      legal: [
        { label: 'Aviso Legal', href: '/aviso-legal/' },
        { label: 'Privacidad', href: '/politica-de-privacidad/' },
        { label: 'Accesibilidad', href: '/accesibilidad/' },
        { label: 'Mapa Web', href: '/mapa-web/' },
      ],
      rights: 'Todos los derechos reservados.',
    },
    hero: {
      prev: 'Anterior',
      next: 'Siguiente',
      slidesLabel: 'Diapositivas',
      slides: [
        {
          eyebrow: 'INSPECCIÓN INDUSTRIAL Y SOLAR FOTOVOLTAICA',
          title: 'Inspección de plantas fotovoltaicas e infraestructuras con drones',
          description:
            'Termografía aérea radiométrica, inspección visual de alta resolución y plataforma propia ATOM para plantas solares e infraestructuras industriales.',
          image: IMAGES.heroSolarPlant,
          ctaLabel: '+ info',
          ctaHref: '/inspeccion-plantas-fotovoltaicas/',
        },
        {
          eyebrow: 'CAPTURA DE DATOS, PROCESAMIENTO, ANÁLISIS, VISUALIZACIÓN DE RESULTADOS',
          title: 'Operaciones automatizadas con drones',
          description:
            'Para la inspección y monitorización de activos industriales: solar fotovoltaica, aerogeneradores, líneas eléctricas de Alta Tensión, cubiertas de naves, carreteras, puertos...',
          image: IMAGES.dronAerotools,
          ctaLabel: '+ info',
          ctaHref: '/#servicios',
        },
        {
          eyebrow: 'DRONES Y SISTEMAS EMBARCADOS',
          title: 'Fusión de tecnologías transversales',
          description:
            'Para usos industriales, agroforestales, de seguridad y defensa. Multirrotores, VTOL, Ala Fija, drones cautivos...',
          image: IMAGES.heroFixedWing,
          ctaLabel: '+ info',
          ctaHref: '/contacto/',
        },
        {
          eyebrow: 'CONSORCIOS EUROPEOS Y NACIONALES',
          title: 'Desarrollo de proyectos I+D',
          description:
            'Innovación para la integración de tecnologías innovadoras en nuevos casos de uso. IA, Computer Vision, Edge Computing, Redes 5G y B5G, Cámaras y sensores...',
          image: IMAGES.heroIdDrone,
          ctaLabel: '+ info',
          ctaHref: '/#proyectos',
        },
        {
          eyebrow: 'ALCANCE GLOBAL CON PARTNERS LOCALES Y PROCEDIMIENTOS ESTANDARIZADOS',
          title: 'Cobertura mundial de operaciones e inspecciones',
          description: 'Más de 26.214 MW acumulados (7.600 MW solo en 2026) y 731 plantas inspeccionadas en 16 países de los 5 continentes.',
          image: IMAGES.heroGlobalMap,
          showMetrics: true,
          ctaLabel: '+ info',
          ctaHref: '/experiencia/',
        },
      ],
    },
    projects: [
      {
        title: 'ATOM - CDTI',
        category: 'I+D · Inspección Inteligente',
        image: IMAGES.proyectoAtomCdti,
      },
      {
        title: 'E-Fly',
        category: 'I+D · Eficiencia y Vuelo',
        image: IMAGES.tecnicoPlanta,
      },
      {
        title: 'MAT Taludes',
        category: 'I+D · Monitorización Geotécnica',
        image: IMAGES.proyectoMatTaludes,
      },
      {
        title: 'Carreteras',
        category: 'I+D · Infraestructuras Viarias',
        image: IMAGES.proyectoCarreteras,
      },
    ],
    operations: [
      {
        title: 'Inspección de Plantas Fotovoltaicas',
        description:
          'Termografía aérea radiométrica bajo norma IEC TS 62446-3, detección de anomalías con IA, electroluminiscencia y trazabilidad de módulos con nuestro sistema ATOM.',
        href: '/inspeccion-plantas-fotovoltaicas/',
      },
      {
        title: 'Fotogrametría',
        description:
          'Personal cualificado y procesamiento de altas prestaciones para ortomosaicos, modelos digitales de superficie, nubes de puntos y levantamientos 3D de alta precisión.',
        href: '/proyectos/castillo-de-jadraque/',
        ctaLabel: 'Ver caso real · Castillo de Jadraque',
      },
      {
        title: 'Inspección de Líneas Eléctricas',
        description:
          'Contamos con amplia experiencia en la inspección de apoyos y líneas eléctricas de alta tensión.',
      },
      {
        title: 'Inspección de Infraestructuras',
        description:
          'Inspecciones visuales RGB y técnicas con drones en viaductos (apoyos de neopreno, pilas y tableros), grúas portuarias, aerogeneradores e infraestructuras industriales complejas.',
        href: '/proyectos/viaducto-mayorazgo/',
        ctaLabel: 'Ver caso real · Viaducto Mayorazgo',
      },
      {
        title: 'Aplicaciones Agroforestales',
        description:
          'Tecnologías diseñadas para integrar la agricultura de precisión y la silvicultura.',
      },
      {
        title: 'Vigilancia y Conservación',
        description:
          'Monitorización y protección del medio ambiente y la vida silvestre.',
      },
    ],
  },
  en: {
    skipToContent: 'Skip to content',
    defaultDescription:
      'Aerotools UAV — Drone engineering for industrial applications, R&D projects, and automated UAV inspections worldwide.',
    tagline: 'Drone Engineering for Industrial Applications',
    nav: [
      { label: 'Solar PV', href: '/en/solar-pv-inspection/' },
      { label: 'ATOM', href: '/en/atom/' },
      { label: 'Experience', href: '/en/experience/' },
      { label: 'Services', href: '/en/#services' },
      { label: 'Contact', href: '/en/contact/' },
    ],
    footer: {
      explore: 'Explore',
      contact: 'Contact',
      ctaTitle: 'Ready to discuss your project?',
      ctaDesc:
        'Tell us which asset you need inspected or surveyed and our engineering team will get straight back to you.',
      ctaButton: 'Contact engineering',
      legal: [
        { label: 'Legal Notice', href: '/en/legal-notice/' },
        { label: 'Privacy Policy', href: '/en/privacy-policy/' },
        { label: 'Accessibility', href: '/en/accessibility/' },
        { label: 'Sitemap', href: '/en/sitemap/' },
      ],
      rights: 'All rights reserved.',
    },
    hero: {
      prev: 'Previous',
      next: 'Next',
      slidesLabel: 'Slides',
      slides: [
        {
          eyebrow: 'INDUSTRIAL & SOLAR PV DRONE INSPECTION',
          title: 'Solar PV plant & infrastructure inspection with drones',
          description:
            'Radiometric aerial thermography, high-resolution visual inspection, and our proprietary ATOM platform for utility-scale solar plants and industrial infrastructure.',
          image: IMAGES.heroSolarPlant,
          ctaLabel: 'Learn more',
          ctaHref: '/en/solar-pv-inspection/',
        },
        {
          eyebrow: 'DATA CAPTURE, PROCESSING, ANALYSIS & VISUALISATION',
          title: 'Automated drone operations',
          description:
            'For the inspection and monitoring of industrial assets: solar PV plants, wind turbines, high-voltage power lines, industrial rooftops, roads, ports...',
          image: IMAGES.dronAerotools,
          ctaLabel: 'Learn more',
          ctaHref: '/en/#services',
        },
        {
          eyebrow: 'DRONES & ONBOARD SYSTEMS',
          title: 'Fusion of cross-cutting technologies',
          description:
            'For industrial, agroforestry, security and defence applications. Multirotors, VTOL, Fixed-Wing, tethered drones...',
          image: IMAGES.heroFixedWing,
          ctaLabel: 'Learn more',
          ctaHref: '/en/contact/',
        },
        {
          eyebrow: 'EUROPEAN & NATIONAL CONSORTIA',
          title: 'R&D project development',
          description:
            'Integrating cutting-edge technologies into new industrial use cases: AI, Computer Vision, Edge Computing, 5G & B5G networks, advanced cameras and sensors...',
          image: IMAGES.heroIdDrone,
          ctaLabel: 'Learn more',
          ctaHref: '/en/#projects',
        },
        {
          eyebrow: 'GLOBAL REACH WITH LOCAL PARTNERS & STANDARDISED PROCEDURES',
          title: 'Worldwide operations & inspection coverage',
          description: '26,214 MW inspected all-time (7,600 MW in 2026 alone) across 731 plants in 16 countries on 5 continents.',
          image: IMAGES.heroGlobalMap,
          showMetrics: true,
          ctaLabel: 'Learn more',
          ctaHref: '/en/experience/',
        },
      ],
    },
    projects: [
      {
        title: 'ATOM - CDTI',
        category: 'R&D · Intelligent Inspection',
        image: IMAGES.proyectoAtomCdti,
      },
      {
        title: 'E-Fly',
        category: 'R&D · Flight Efficiency',
        image: IMAGES.tecnicoPlanta,
      },
      {
        title: 'MAT Taludes',
        category: 'R&D · Geotechnical Monitoring',
        image: IMAGES.proyectoMatTaludes,
      },
      {
        title: 'Roads & Highways',
        category: 'R&D · Road Infrastructure',
        image: IMAGES.proyectoCarreteras,
      },
    ],
    operations: [
      {
        title: 'Solar PV Plant Inspection',
        description:
          'Radiometric aerial thermography under IEC TS 62446-3, AI anomaly classification, electroluminescence, and module traceability powered by ATOM.',
        href: '/en/solar-pv-inspection/',
      },
      {
        title: 'Photogrammetry',
        description:
          'Qualified engineering team and high-performance processing systems for orthomosaics, digital surface models, point clouds, and high-precision 3D surveys.',
        href: '/en/projects/jadraque-castle/',
        ctaLabel: 'View case study · Jadraque Castle',
      },
      {
        title: 'Power Line Inspection',
        description:
          'Broad experience inspecting high-voltage transmission towers and overhead electrical lines.',
      },
      {
        title: 'Infrastructure Inspection',
        description:
          'High-resolution RGB and technical drone inspections for viaducts (elastomeric bearings, piers, and decks), port cranes, wind turbines, and complex civil structures.',
        href: '/en/projects/mayorazgo-viaduct/',
        ctaLabel: 'View case study · Mayorazgo Viaduct',
      },
      {
        title: 'Agroforestry Applications',
        description:
          'Aerial technologies designed to integrate precision agriculture and sustainable forestry management.',
      },
      {
        title: 'Surveillance & Conservation',
        description:
          'Environmental monitoring and protection of natural habitats and wildlife.',
      },
    ],
  },
} as const;
