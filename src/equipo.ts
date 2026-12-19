// Personal capacitado de APARUC: se muestra en /equipo/ con una pestaña por persona.
export type Persona = {
  id: string;
  nombre: string;
  iniciales: string;
  /** Cargo y títulos: hoy no se muestran en la página (se quitaron a pedido del cliente). */
  cargo: string;
  resumen: string[];
  areas: string[];
  /** Foto opcional: si falta, se muestran las iniciales. */
  /** mini: recorte cuadrado de la cara (132×132) para la pestaña. */
  foto?: { src: string; mini: string; width: number; height: number; alt: string };
};

export const equipo: Persona[] = [
  {
    id: 'jose-miguel-apablaza',
    nombre: 'José Miguel Apablaza Cárdenas',
    iniciales: 'JA',
    cargo: 'Gerente de Operaciones · Técnico en Administración Marítima Portuaria y Maniobras Náuticas',
    resumen: [
      'Más de 30 años en la Armada de Chile. Fue Autoridad Marítima Local en tres reparticiones del país.',
      'Es especialista en seguridad y fiscalización marítima, en protección portuaria (Oficial de Protección OMI 3.21 y auditor PBIP/ISPS), en transporte de mercancías peligrosas y en inspección de naves. También es instructor certificado OMI 6.09.',
    ],
    areas: ['Protección portuaria PBIP/ISPS', 'Mercancías peligrosas (IMDG, IMSBC, MARPOL)', 'Inspección de naves', 'Normativa marítima', 'Búsqueda, rescate y emergencias', 'Operaciones y logística'],
    foto: { src: '/equipo-jose-miguel-apablaza.webp', mini: '/equipo-jose-miguel-apablaza-mini.webp', width: 600, height: 714, alt: 'José Miguel Apablaza Cárdenas con camisa institucional de APARUC, de brazos cruzados en la oficina' },
  },
  {
    id: 'manuel-saavedra',
    nombre: 'Manuel Saavedra Hormazábal',
    iniciales: 'MS',
    cargo: 'Enfermero de Sumersión · Medicina Hiperbárica · Buzo Comercial',
    resumen: [
      '20 años en la Armada de Chile, trabajando en urgencias, rescate y seguridad en operaciones de buceo. Actualmente se desempeña como jefe de cámara hiperbárica.',
      'Además es instructor de primeros auxilios aplicados al buceo, física del buceo y tablas de descompresión. Es Ingeniero en Prevención de Riesgos y tiene las certificaciones PHTLS y TCCC.',
    ],
    areas: ['Medicina hiperbárica', 'Buceo comercial', 'Urgencias y rescate', 'Primeros auxilios en buceo', 'Prevención de riesgos', 'Docencia y relatoría'],
    foto: { src: '/equipo-manuel-saavedra.webp', mini: '/equipo-manuel-saavedra-mini.webp', width: 600, height: 714, alt: 'Manuel Saavedra Hormazábal con polera de APARUC en la entrada de una cámara hiperbárica' },
  },
  {
    id: 'gabriela-diaz',
    nombre: 'Gabriela Díaz Maldonado',
    iniciales: 'GD',
    cargo: 'Enfermera Universitaria · Magíster en Dirección y Gestión Estratégica en Salud',
    resumen: [
      'Actualmente se desempeña como jefa de urgencia (S), donde lidera al equipo clínico y coordina la atención de pacientes adultos y pediátricos, incluidos casos críticos que requieren respuesta inmediata.',
      'Complementa esa labor como jefa de cámara hiperbárica, a cargo de su gestión clínica y administrativa y de la atención de enfermedades descompresivas del buceo.',
      'También tiene experiencia en calidad y acreditación en salud y en vigilancia epidemiológica. Está certificada en ACLS y RCP/DEA.',
    ],
    areas: ['Urgencias y paciente crítico', 'Enfermería hiperbárica', 'Soporte vital avanzado (ACLS)', 'Manejo avanzado de heridas', 'Calidad y acreditación', 'Gestión y salud pública'],
    foto: { src: '/equipo-gabriela-diaz.webp', mini: '/equipo-gabriela-diaz-mini.webp', width: 600, height: 714, alt: 'Gabriela Díaz Maldonado con polera institucional de APARUC' },
  },
];
