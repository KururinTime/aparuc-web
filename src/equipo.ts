// Personal capacitado de APARUC: se muestra en /equipo/ con una pestaña por persona.
export type Persona = {
  id: string;
  nombre: string;
  iniciales: string;
  /** Cargo y títulos: hoy no se muestran en la página (se quitaron a pedido del cliente). */
  cargo: string;
  resumen: string[];
  areas: string[];
  /** Títulos y certificaciones clave del currículum, resumidos (sin lugares de trabajo ni datos personales). */
  formacion: string[];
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
      'Es especialista en seguridad y fiscalización marítima, en protección portuaria (Oficial de Protección OMI 3.21 y Auditor PBIP/ISPS), en transporte de mercancías peligrosas y en inspección de naves. También es Instructor Certificado OMI 6.09.',
      'Fue Jefe de Logística de una Gobernación Marítima, Jefe de Tráfico y Policía Marítima y Jefe de la Subcomisión de Inspección de Naves. Auditó la protección de terminales portuarios.',
    ],
    areas: ['Protección portuaria PBIP/ISPS', 'Mercancías peligrosas (IMDG, IMSBC, MARPOL)', 'Inspección de naves', 'Normativa marítima', 'Búsqueda, rescate y emergencias', 'Operaciones y logística'],
    formacion: [
      'Técnico de Nivel Superior en Administración Marítima Portuaria',
      'Técnico de Nivel Superior en Maniobras Náuticas',
      'Oficial de Protección de Buques e Instalaciones Portuarias (OMI 3.21)',
      'Cargas Peligrosas y Perjudiciales (OMI 1.10)',
      'Operador de Equipos de Rayos X e Interpretación de Imágenes (DGAC)',
      'Protección Radiológica, acreditado por SEREMI de Salud',
      'Sistema de Comando de Incidentes (SCI), Bomberos',
      'Seguridad y Emergencias en Montaña, Rescate Andino',
      'Rescate y Aprovisionamiento Vertical (VERTREP y HI-LINE)',
      'Instructor OMI 6.09, autorizado por DIRECTEMAR',
      'Inspector de Naves Menores',
      'Capitán Deportivo Costero',
      'Patrón y Maquinista de Nave Menor · Operador de Radio VHF, MF y HF',
      'Recepción y Operación de Aeronaves en Puntos de Posada y Helipuertos',
      'Control Rápido de Averías Marítimas',
      'Reglamentación y Legislación Marítima Portuaria',
      'Diplomado en Función Policial y Estado de Derecho (Universidad de Alcalá)',
      'Diplomado en Derechos Humanos',
      'Procedimientos Policiales y Derechos Humanos (Carabineros de Chile)',
      'Perfeccionamiento Administrativo y Fuerzas Especiales',
      'Perfeccionamiento y Mando Administrativo',
      'Conductor Administrativo de Vehículos de Emergencia, Clase F',
    ],
    foto: { src: '/equipo-jose-miguel-apablaza.webp', mini: '/equipo-jose-miguel-apablaza-mini.webp', width: 600, height: 714, alt: 'José Miguel Apablaza Cárdenas con camisa institucional de APARUC, de brazos cruzados en la oficina' },
  },
  {
    id: 'manuel-saavedra',
    nombre: 'Manuel Saavedra Hormazábal',
    iniciales: 'MS',
    cargo: 'Enfermero de Sumersión · Medicina Hiperbárica · Buzo Comercial',
    resumen: [
      '20 años en la Armada de Chile, trabajando en urgencias, rescate y seguridad en operaciones de buceo. Actualmente se desempeña como Jefe de Cámara Hiperbárica.',
      'Además es Instructor de Primeros Auxilios Aplicados al Buceo, Física del Buceo y Tablas de Descompresión. Es Ingeniero en Prevención de Riesgos y tiene las certificaciones PHTLS y TCCC.',
    ],
    areas: ['Medicina hiperbárica', 'Buceo comercial', 'Urgencias y rescate', 'Primeros auxilios en buceo', 'Prevención de riesgos', 'Docencia y relatoría'],
    formacion: [
      'Ingeniería en Prevención de Riesgos',
      'Técnico de Nivel Superior en Sumersión y en Enfermería (Academia Politécnica Naval)',
      'Buzo Comercial',
      'Operación y Mantenimiento de Cámara Hiperbárica',
      'PHTLS (American College of Surgeons) · TCCC',
      'Diplomados en Gestión y Legislación en Prevención de Riesgos y en Salud Laboral',
    ],
    foto: { src: '/equipo-manuel-saavedra.webp', mini: '/equipo-manuel-saavedra-mini.webp', width: 600, height: 714, alt: 'Manuel Saavedra Hormazábal con polera de APARUC en la entrada de una cámara hiperbárica' },
  },
  {
    id: 'gabriela-diaz',
    nombre: 'Gabriela Díaz Maldonado',
    iniciales: 'GD',
    cargo: 'Enfermera Supervisora del Servicio de Urgencia (S) · Enfermera Especialista en Medicina Hiperbárica',
    resumen: [
      'Actualmente se desempeña como Enfermera Supervisora del Servicio de Urgencia (S), donde lidera al equipo clínico y coordina la atención de pacientes adultos y pediátricos, incluidos casos críticos que requieren respuesta inmediata.',
      'Complementa esa labor como Enfermera Especialista en Medicina Hiperbárica, a cargo de la gestión clínica y administrativa de la cámara hiperbárica y de la atención de enfermedades descompresivas del buceo.',
      'También tiene experiencia en calidad y acreditación en salud y en vigilancia epidemiológica. Está certificada en ACLS y RCP/DEA.',
    ],
    areas: ['Urgencias y paciente crítico', 'Enfermería hiperbárica', 'Soporte vital avanzado (ACLS)', 'Manejo avanzado de heridas', 'Calidad y acreditación', 'Gestión y salud pública'],
    formacion: [
      'Enfermera Universitaria (Universidad San Sebastián)',
      'Magíster en Dirección y Gestión Estratégica en Salud (Universidad San Sebastián)',
      'Diplomado en Gestión Estratégica (Universidad San Sebastián)',
      'Diplomado en Gestión de Instituciones de Salud (Universidad San Sebastián)',
      'Diplomado en Salud Pública (Universidad de los Andes)',
      'Diplomado en Emergencias Vitales para Enfermería',
      'Apoyo Vital Cardiovascular Avanzado, ACLS (CEFAV)',
      'RCP y uso de DEA Adulto, Pediátrico y Neonatal (SEPROTEC)',
      'Infecciones Asociadas a la Atención de Salud (Instituto San Andrés)',
      'Manejo Avanzado de Heridas (EDULIFE)',
      'Atención, Calidad y Trato al Usuario (SEPROTEC)',
      'Conceptos Generales en Salud Pública (Universidad de los Andes)',
      'Epidemiología Descriptiva (Universidad de los Andes)',
      'Gestión en Salud Pública (Universidad de los Andes)',
      'Sociedad y Salud (Universidad de los Andes)',
    ],
    foto: { src: '/equipo-gabriela-diaz.webp', mini: '/equipo-gabriela-diaz-mini.webp', width: 600, height: 714, alt: 'Gabriela Díaz Maldonado con polera institucional de APARUC' },
  },
];
