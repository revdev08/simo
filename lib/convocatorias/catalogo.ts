// Catálogo de convocatorias grandes con su plan de estudio.
// Datos verificados en los avisos oficiales de la CNSC el 26 de noviembre de 2026 (ver `fuentes` de cada una).
// La Procuraduría no concursa por la CNSC: sus datos salen de sus documentos y, donde se indica, de la prensa.
// Los pesos de los módulos son una sugerencia de estudio de SIMO TEST, no el peso oficial de cada tema.
import type { ModuloPlan } from './plan'
import type { Convocatoria, PruebaConvocatoria } from './tipos'

const REVISADO = '2026-11-26'

// Prueba estándar del sistema general de carrera en los acuerdos de 2026
const PRUEBAS_SISTEMA_GENERAL: PruebaConvocatoria[] = [
  { nombre: 'Competencias funcionales', peso: 60, caracter: 'Eliminatoria', minimo: 65 },
  { nombre: 'Competencias comportamentales', peso: 20, caracter: 'Clasificatoria' },
  { nombre: 'Valoración de antecedentes', peso: 20, caracter: 'Clasificatoria' },
]
const NOTA_SISTEMA_GENERAL =
  'En los empleos sin requisito de experiencia, funcionales 75% y comportamentales 25%. No hay prueba de competencias generales: los temas del Estado y de la gestión pública entran dentro de las funcionales, según los ejes temáticos de cada empleo. En los procesos de 2026 con guía publicada, las funcionales fueron preguntas de juicio situacional con tres opciones; las nuestras tienen cuatro.'

// Lo que casi todos los empleos del sistema general ven dentro de la prueba funcional
const TRONCO: ModuloPlan[] = [
  { modulo: 'Derecho de Petición y Procedimiento Administrativo', peso: 3 },
  { modulo: 'Gestión Pública: MIPG, Presupuesto y Contratación', peso: 2 },
  { modulo: 'Constitución y Estructura del Estado', peso: 2 },
  { modulo: 'Empleo Público y Carrera Administrativa', peso: 1.5 },
  { modulo: 'Atención al Ciudadano', peso: 1.5 },
  { modulo: 'Transparencia, Datos Personales y Archivo', peso: 1 },
  { modulo: 'Disciplinario y Anticorrupción', peso: 1 },
  { modulo: 'Competencias Comportamentales', peso: 2.5 },
]
// Refuerzo para cargos asistenciales y técnicos
const OPERATIVO: ModuloPlan[] = [
  { modulo: 'Gestión Documental', peso: 1.5 },
  { modulo: 'Herramientas de Oficina y Seguridad Digital', peso: 1 },
]

const con = (...partes: ModuloPlan[][]): ModuloPlan[] => {
  const suma = new Map<string, number>()
  for (const m of partes.flat()) suma.set(m.modulo, (suma.get(m.modulo) ?? 0) + m.peso)
  return [...suma.entries()].map(([modulo, peso]) => ({ modulo, peso }))
}

export const CONVOCATORIAS: Convocatoria[] = [
  {
    slug: 'dian-2676',
    nombre: 'DIAN 2676',
    titulo: 'Concurso DIAN 2676: resultados, reclamaciones y plan de estudio',
    entidad: 'DIAN · Sistema Específico de Carrera',
    ejesAyuda: 'Los ejes exactos de tu prueba los publica el operador en su sitio, con tu número de inscripción.',
    vacantes: 1850,
    vacantesNota: '743 de ascenso y 1.107 de ingreso en el Acuerdo 21 de 2025. La CNSC anunció después 1.142 de ingreso.',
    niveles: 'Profesional (Gestor e Inspector), técnico (Analista) y asistencial (Facilitador)',
    estado:
      'La prueba escrita se aplicó el 8 de noviembre de 2026. Los resultados salieron el 20 de noviembre en SIMO y las reclamaciones van del 23 al 27 de noviembre, hasta las 11:59 p. m., solo por SIMO. La fecha de las respuestas a las reclamaciones aún no se anuncia.',
    revisado: REVISADO,
    resumen:
      'Más de 113.000 inscritos en ingreso compitieron por las vacantes de la DIAN. La prueba funcional es eliminatoria con 70 puntos y solo evalúa normas expedidas antes del 19 de junio de 2026. Si quedaste cerca del mínimo, revisa tus resultados y decide si reclamas dentro del plazo.',
    pruebas: [
      { nombre: 'Competencias funcionales', peso: 65, caracter: 'Eliminatoria', minimo: 70 },
      { nombre: 'Competencias comportamentales', peso: 15, caracter: 'Clasificatoria' },
      { nombre: 'Integridad', peso: 10, caracter: 'Clasificatoria' },
      { nombre: 'Valoración de antecedentes', peso: 10, caracter: 'Clasificatoria' },
    ],
    pruebasNota:
      'Pesos para ingreso en empleos con experiencia. Sin experiencia: funcionales 70%, comportamentales 20% e integridad 10%. Las funcionales son de juicio situacional con tres opciones; las comportamentales y la de integridad son de autoinforme.',
    perfiles: [
      {
        id: 'tributos',
        label: 'Gestor o Inspector de tributos',
        nivel: 'profesional',
        area: 'dian_tributaria',
        modulos: [
          { modulo: 'Gestión Tributaria (DIAN)', peso: 7 },
          { modulo: 'Carrera y Gestión Institucional (DIAN)', peso: 2 },
          { modulo: 'Derecho de Petición y Procedimiento Administrativo', peso: 1.5 },
          { modulo: 'Atención al Ciudadano', peso: 1 },
          { modulo: 'Competencias Comportamentales', peso: 1.5 },
        ],
      },
      {
        id: 'aduanas',
        label: 'Aduanas y cambios',
        area: 'dian_aduanera',
        modulos: [
          { modulo: 'Aduanero y Cambiario (DIAN)', peso: 7 },
          { modulo: 'Gestión Tributaria (DIAN)', peso: 1.5 },
          { modulo: 'Carrera y Gestión Institucional (DIAN)', peso: 2 },
          { modulo: 'Derecho de Petición y Procedimiento Administrativo', peso: 1 },
          { modulo: 'Competencias Comportamentales', peso: 1.5 },
        ],
      },
      {
        id: 'apoyo',
        label: 'Áreas de apoyo (talento humano, financiera, jurídica)',
        area: 'dian_institucional',
        modulos: [
          { modulo: 'Carrera y Gestión Institucional (DIAN)', peso: 4 },
          { modulo: 'Gestión Pública: MIPG, Presupuesto y Contratación', peso: 2.5 },
          { modulo: 'Talento Humano', peso: 2 },
          { modulo: 'Derecho de Petición y Procedimiento Administrativo', peso: 2 },
          { modulo: 'Atención al Ciudadano', peso: 1.5 },
          { modulo: 'Gestión Financiera y Presupuestal', peso: 1 },
          { modulo: 'Contratación Estatal Aplicada', peso: 1 },
          { modulo: 'Competencias Comportamentales', peso: 1.5 },
        ],
      },
      {
        id: 'facilitador',
        label: 'Facilitador (asistencial)',
        nivel: 'asistencial',
        area: 'dian_institucional',
        modulos: [
          { modulo: 'Atención al Ciudadano', peso: 3 },
          { modulo: 'Derecho de Petición y Procedimiento Administrativo', peso: 2.5 },
          { modulo: 'Carrera y Gestión Institucional (DIAN)', peso: 2.5 },
          { modulo: 'Gestión Tributaria (DIAN)', peso: 1.5 },
          { modulo: 'Gestión Documental', peso: 1 },
          { modulo: 'Competencias Comportamentales', peso: 1.5 },
        ],
      },
    ],
    cobertura:
      'Casos de la DIAN sobre el Estatuto Tributario (renta, IVA, retención, régimen SIMPLE, facturación electrónica, procedimiento, sanciones y cobro), el régimen aduanero (Decreto 1165 de 2019), el régimen cambiario y la carrera específica de la DIAN (Decreto Ley 927 de 2023). También el derecho de petición, la atención de PQRS y el MIPG, que aparecen en los ejemplos oficiales.',
    faltantes:
      'Las pruebas comportamental y de integridad son de autoinforme: no tienen respuestas correctas. Nuestras situaciones comportamentales sirven para conocer las conductas esperadas, pero no reproducen ese formato. No hay un plan por cada OPEC: los perfiles agrupan los empleos por tipo. Los ejes exactos de cada empleo solo se ven con tu número de inscripción en el sitio del operador; si los tienes, pégalos en «Ajusta el plan a tu empleo» y lo armamos con ellos.',
    fuentes: [
      { label: 'Acuerdo 21 de 2025 (CNSC)', url: 'https://www.cnsc.gov.co/sites/default/files/2025-11/acuerdo-no-21-dian-2676-de-20251.pdf' },
      {
        label: 'Guía de orientación para las pruebas escritas',
        url: 'https://www.cnsc.gov.co/sites/default/files/2026-10/dian-2676_guia_orientacion_aspirante_presentacion-pruebas-escritas_0.pdf',
      },
      {
        label: 'Aviso del 12 de noviembre: resultados y reclamaciones (avisos del proceso DIAN 2676)',
        url: 'https://www.cnsc.gov.co/convocatorias/dian-2676?field_tipo_de_contenido_convocat_target_id=64',
      },
    ],
  },
  {
    slug: 'docentes-2026',
    nombre: 'Docentes y Directivos Docentes 2026',
    titulo: 'Concurso docente 2026: plan de estudio para docentes y directivos',
    entidad: 'Entidades territoriales certificadas en educación',
    empleo: 'area',
    vacantes: 31211,
    vacantesNota:
      'Vacantes definitivas en 90 entidades: 31.163 en los acuerdos de convocatoria del 21 de octubre de 2026, más 48 de Riohacha (Acuerdo 325 del 19 de noviembre). De ellas, 2.255 están reservadas para personas con discapacidad (Resolución 11673). En los proyectos de agosto, las áreas con más vacantes eran primaria, preescolar, matemáticas, orientador e inglés.',
    niveles: 'Docente de aula, docente orientador, coordinador, rector y director rural',
    estado:
      'Acuerdos de convocatoria publicados el 21 de octubre de 2026. Inscripciones para las 2.255 vacantes reservadas a personas con discapacidad: del 23 de noviembre de 2026 al 15 de enero de 2027, gratis con el certificado. La CNSC aún no fija las inscripciones de las demás vacantes ni la fecha de la prueba.',
    revisado: REVISADO,
    resumen:
      'El concurso con más vacantes del país. La prueba eliminatoria, que se presenta en una sola sesión, tiene cuatro componentes: lectura crítica, razonamiento cuantitativo, competencias blandas (liderazgo, ética, trabajo en equipo y ciudadanía) y los conocimientos disciplinares y pedagógicos del cargo. La parte disciplinar depende del área.',
    pruebas: [
      { nombre: 'Aptitudes y competencias básicas', peso: 55, caracter: 'Eliminatoria', minimo: 60 },
      { nombre: 'Psicotécnica', peso: 5, caracter: 'Clasificatoria' },
      { nombre: 'Valoración de antecedentes', peso: 30, caracter: 'Clasificatoria' },
      { nombre: 'Entrevista', peso: 10, caracter: 'Clasificatoria' },
    ],
    pruebasNota:
      'Pesos de los proyectos de acuerdo para docentes; confírmalos en el acuerdo de tu entidad, ya publicado. Para directivos: mínimo de 70 en la eliminatoria, psicotécnica 10% y antecedentes 25%. La CNSC aún no publica cuántas preguntas trae cada componente; irá en la guía de orientación. Mientras tanto, el plan da más peso al saber disciplinar y pedagógico, como en el concurso de 2016.',
    perfiles: [
      {
        id: 'primaria',
        label: 'Docente de primaria',
        area: 'docente_primaria',
        modulos: [
          { modulo: 'Saber Disciplinar: Primaria', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'preescolar',
        label: 'Docente de preescolar',
        area: 'docente_preescolar',
        modulos: [
          { modulo: 'Saber Disciplinar: Preescolar', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'matematicas',
        label: 'Docente de matemáticas',
        area: 'docente_matematicas',
        modulos: [
          { modulo: 'Saber Disciplinar: Matemáticas', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'orientador',
        label: 'Docente orientador',
        area: 'docente_orientador',
        modulos: [
          { modulo: 'Orientación Escolar', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'ingles',
        label: 'Docente de inglés',
        area: 'docente_ingles',
        modulos: [
          { modulo: 'Saber Disciplinar: Inglés', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'sociales',
        label: 'Docente de ciencias sociales',
        area: 'docente_sociales',
        modulos: [
          { modulo: 'Saber Disciplinar: Ciencias Sociales', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'lenguaje',
        label: 'Docente de lengua castellana',
        area: 'docente_lenguaje',
        modulos: [
          { modulo: 'Saber Disciplinar: Lenguaje', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'ciencias',
        label: 'Docente de ciencias naturales, química o física',
        area: 'docente_ciencias',
        modulos: [
          { modulo: 'Saber Disciplinar: Ciencias Naturales', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'tecnologia',
        label: 'Docente de tecnología e informática',
        area: 'docente_tecnologia',
        modulos: [
          { modulo: 'Saber Disciplinar: Tecnología e Informática', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'educacion_fisica',
        label: 'Docente de educación física',
        area: 'docente_educacion_fisica',
        modulos: [
          { modulo: 'Saber Disciplinar: Educación Física', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'artistica',
        label: 'Docente de artística (música, danzas, artes plásticas o escénicas)',
        area: 'docente_artistica',
        modulos: [
          { modulo: 'Saber Disciplinar: Educación Artística', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'filosofia',
        label: 'Docente de filosofía o ética',
        area: 'docente_filosofia',
        modulos: [
          { modulo: 'Saber Disciplinar: Filosofía y Ética', peso: 4 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 3 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'docente',
        label: 'Docente de religión u otras áreas',
        area: 'docente',
        modulos: [
          { modulo: 'Pedagogía y Normativa Docente', peso: 5 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2.5 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2.5 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
      {
        id: 'directivo',
        label: 'Rector, coordinador o director rural',
        area: 'directivo_docente',
        modulos: [
          { modulo: 'Gestión Escolar (Directivos Docentes)', peso: 4.5 },
          { modulo: 'Pedagogía y Normativa Docente', peso: 2 },
          { modulo: 'Lectura Crítica (Prueba Docente)', peso: 2 },
          { modulo: 'Comprensión Lectora', peso: 0.5 },
          { modulo: 'Razonamiento Cuantitativo (Prueba Docente)', peso: 2 },
          { modulo: 'Razonamiento Lógico y Cuantitativo', peso: 0.5 },
          { modulo: 'Competencias Blandas del Docente', peso: 1.5 },
        ],
      },
    ],
    cobertura:
      'Los cuatro componentes de la prueba eliminatoria. Pedagogía y normativa: evaluación (SIEE), educación inclusiva (PIAR y Decreto 1421), convivencia escolar (Ley 1620), manual de funciones (Resolución 3842 de 2022) y carrera del Decreto Ley 1278. Saber disciplinar con los referentes del MEN para primaria, preescolar (Bases curriculares), matemáticas, lengua castellana, ciencias naturales (también química y física), ciencias sociales, inglés (Guía 22), tecnología (Guía 30), educación física, artística, y filosofía y ética. Orientación escolar para el docente orientador, gestión escolar (Guía 34) para directivos, competencias blandas del docente (Guía 31), lectura crítica y razonamiento cuantitativo.',
    faltantes:
      'No cubrimos educación religiosa ni ciencias económicas y políticas como áreas propias. La prueba psicotécnica no tiene respuestas correctas; la practicamos con las competencias blandas. Los pesos internos de la prueba se ajustarán cuando la CNSC publique la guía de orientación.',
    fuentes: [
      {
        label: 'Acuerdos de convocatoria y Anexo Técnico (CNSC)',
        url: 'https://www.cnsc.gov.co/convocatorias/docentes-y-directivos-docentes-2026?field_tipo_de_contenido_convocat_target_id=65',
      },
      {
        label: 'Resolución 11673 de 2026: inscripciones de vacantes reservadas',
        url: 'https://www.cnsc.gov.co/sites/default/files/2026-11/res-11673-del-6-de-noviembre-de-2026-inscripciones-pcd.pdf',
      },
      {
        label: 'Avisos del proceso (ajuste de la OPEC a 31.211 vacantes)',
        url: 'https://www.cnsc.gov.co/convocatorias/docentes-y-directivos-docentes-2026?field_tipo_de_contenido_convocat_target_id=64',
      },
    ],
  },
  {
    slug: 'empresas-sociales-del-estado-2',
    nombre: 'Empresas Sociales del Estado 2',
    titulo: 'Concurso ESE 2 (CNSC): qué estudiar para hospitales públicos',
    entidad: '98 Empresas Sociales del Estado (hospitales públicos)',
    vacantes: 3044,
    vacantesNota: 'En la modalidad abierta: 1.513 asistenciales, 161 técnicas y 904 profesionales.',
    niveles: 'Asistencial, técnico y profesional',
    estado:
      'Inscripciones cerradas y el proceso continúa. El 27 de noviembre de 2026 se publican las respuestas a las reclamaciones sobre el certificado de discapacidad; aún no hay fecha de pruebas.',
    revisado: REVISADO,
    resumen:
      'Hospitales públicos de todo el país, con la mitad de las vacantes en el nivel asistencial. Además del tronco de la función pública, pesa el sistema de salud: derechos de los usuarios, régimen de las ESE, calidad y habilitación.',
    pruebas: PRUEBAS_SISTEMA_GENERAL,
    pruebasNota: NOTA_SISTEMA_GENERAL,
    perfiles: [
      {
        id: 'asistencial',
        label: 'Asistencial o técnico',
        nivel: 'asistencial',
        area: 'salud',
        modulos: con([{ modulo: 'Sistema de Salud y ESE', peso: 6 }], TRONCO, OPERATIVO),
      },
      {
        id: 'profesional',
        label: 'Profesional',
        nivel: 'profesional',
        area: 'salud',
        modulos: con([{ modulo: 'Sistema de Salud y ESE', peso: 6 }, { modulo: 'Contratación Estatal Aplicada', peso: 1 }], TRONCO),
      },
    ],
    cobertura:
      'Casos sobre el sistema de salud (Ley 1751 de 2015, Ley 100 de 1993, Ley 1438 de 2011), régimen y gobierno de las ESE, calidad (SOGCS, habilitación con la Resolución 3100 de 2019, PAMEC), historia clínica y talento humano en salud, más el tronco común de procedimiento, atención al ciudadano y Estado.',
    faltantes:
      'No cubrimos temas clínicos ni de enfermería, facturación en salud y RIPS, ni los ejes propios de cada hospital.',
    fuentes: [
      { label: 'Resolución 10565 de 2026: continuidad del proceso', url: 'https://www.cnsc.gov.co/sites/default/files/2026-09/res-continuidad-ps-ese-2.pdf' },
      {
        label: 'Oferta de vacantes (CNSC)',
        url: 'https://www.cnsc.gov.co/la-cnsc-oferta-mas-de-2500-vacantes-con-el-proceso-de-seleccion-empresas-sociales-del-estado-2',
      },
    ],
  },
  {
    slug: 'distrito-capital-7-territorial-14',
    nombre: 'Distrito Capital 7 y Territorial 14',
    titulo: 'Concurso Distrito Capital 7 y Territorial 14: plan de estudio',
    entidad: '51 entidades de Bogotá y del orden territorial',
    vacantes: 3228,
    vacantesNota: 'Incluye 771 en la Secretaría de Integración Social y 510 en la Secretaría de Hacienda de Bogotá.',
    niveles: 'Profesional, técnico y asistencial',
    estado:
      'En divulgación, con jornadas presenciales en varias regiones. Las inscripciones se aplazaron al primer trimestre de 2027; aún no hay día exacto.',
    revisado: REVISADO,
    resumen:
      'Secretarías de Bogotá, gobernaciones y alcaldías de ocho departamentos. Todavía no abren inscripciones: es el mejor momento para empezar a estudiar.',
    pruebas: PRUEBAS_SISTEMA_GENERAL,
    pruebasNota: NOTA_SISTEMA_GENERAL,
    perfiles: [
      {
        id: 'integracion-social',
        label: 'Integración Social (Bogotá)',
        area: 'social',
        modulos: con(
          [
            { modulo: 'Políticas Sociales y Enfoque Diferencial', peso: 5 },
            { modulo: 'Distrito Capital (Bogotá)', peso: 2 },
          ],
          TRONCO,
        ),
      },
      {
        id: 'hacienda',
        label: 'Hacienda (Bogotá y territorios)',
        area: 'financiera',
        modulos: con(
          [
            { modulo: 'Gestión Financiera y Presupuestal', peso: 4 },
            { modulo: 'Contabilidad Pública', peso: 2.5 },
            { modulo: 'Distrito Capital (Bogotá)', peso: 1.5 },
            { modulo: 'Gestión Territorial', peso: 1 },
          ],
          TRONCO,
        ),
      },
      {
        id: 'territorial',
        label: 'Gobernaciones y alcaldías',
        area: 'territorial',
        modulos: con([{ modulo: 'Gestión Territorial', peso: 5 }, { modulo: 'Planeación y Proyectos de Inversión', peso: 1 }], TRONCO),
      },
      {
        id: 'asistencial',
        label: 'Asistencial o técnico',
        nivel: 'asistencial',
        area: 'territorial',
        modulos: con([{ modulo: 'Gestión Territorial', peso: 3 }], TRONCO, OPERATIVO),
      },
    ],
    cobertura:
      'Estatuto Orgánico y estructura de Bogotá, políticas sociales con enfoque diferencial (infancia, vejez, mujer, discapacidad), régimen municipal y departamental, recursos del SGP, presupuesto, tesorería y contabilidad pública, más el tronco común de procedimiento, atención al ciudadano y Estado.',
    faltantes: 'No cubrimos los tributos distritales (predial, ICA) ni los temas técnicos de Bomberos.',
    fuentes: [
      { label: 'Resolución 10583 de 2026: aplazamiento de inscripciones', url: 'https://www.cnsc.gov.co/sites/default/files/2026-09/resolucion-no-10583-del-17.09.2026-dc7-t14.pdf' },
      {
        label: 'Avisos del proceso',
        url: 'https://www.cnsc.gov.co/convocatorias/distrito-capital-7-y-territorial-14?field_tipo_de_contenido_convocat_target_id=64',
      },
    ],
  },
  {
    slug: 'entidades-orden-nacional-2026',
    nombre: 'Entidades del Orden Nacional 2026',
    titulo: 'Concurso Entidades del Orden Nacional 2026 (UNP, INVIMA, ADRES): plan de estudio',
    entidad: 'UNP, INVIMA, ADRES, Contaduría General, FONPRECON y Fondo Nacional de Estupefacientes',
    vacantes: 1665,
    vacantesNota: 'UNP 940, INVIMA 467 y ADRES 172, entre otras.',
    niveles: 'Asesor, profesional, técnico y asistencial (sobre todo profesional)',
    estado:
      'Inscripciones cerradas. La CNSC está contratando la universidad que hará la verificación de requisitos y las pruebas; aún no hay fechas.',
    revisado: REVISADO,
    resumen:
      'Seis entidades nacionales, con la Unidad Nacional de Protección y el INVIMA a la cabeza. Las pruebas vendrán después de la verificación de requisitos, en 2027.',
    pruebas: PRUEBAS_SISTEMA_GENERAL,
    pruebasNota: NOTA_SISTEMA_GENERAL,
    perfiles: [
      {
        id: 'apoyo',
        label: 'Áreas administrativas y de apoyo',
        nivel: 'profesional',
        modulos: con(
          [
            { modulo: 'Contratación Estatal Aplicada', peso: 2 },
            { modulo: 'Talento Humano', peso: 2 },
            { modulo: 'Gestión Jurídica', peso: 1.5 },
            { modulo: 'Planeación y Proyectos de Inversión', peso: 1 },
          ],
          TRONCO,
        ),
      },
      {
        id: 'unp',
        label: 'UNP: prevención y protección',
        area: 'unp',
        modulos: con([{ modulo: 'Protección de Personas (UNP)', peso: 6 }], TRONCO),
      },
      {
        id: 'invima',
        label: 'INVIMA: vigilancia sanitaria',
        area: 'invima',
        modulos: con([{ modulo: 'Vigilancia Sanitaria (INVIMA)', peso: 6 }, { modulo: 'Sistema de Salud y ESE', peso: 1 }], TRONCO),
      },
      {
        id: 'salud',
        label: 'ADRES (sistema de salud)',
        area: 'salud',
        modulos: con([{ modulo: 'Sistema de Salud y ESE', peso: 5 }], TRONCO),
      },
      {
        id: 'contaduria',
        label: 'Contaduría General',
        area: 'contabilidad',
        modulos: con([{ modulo: 'Contabilidad Pública', peso: 5 }, { modulo: 'Gestión Financiera y Presupuestal', peso: 2 }], TRONCO),
      },
    ],
    cobertura:
      'El programa de prevención y protección de la UNP (Decreto 1066 de 2015 y Decreto Ley 4065 de 2011), la vigilancia sanitaria del INVIMA (Ley 9 de 1979, Resolución 2674 de 2013 y Decreto 677 de 1995), el tronco común de la función pública, las áreas de apoyo, el sistema de salud y la contabilidad pública.',
    faltantes:
      'De la UNP no cubrimos los protocolos operativos de los escoltas; del INVIMA, los temas técnicos de cada producto (dispositivos médicos, cosméticos, bebidas alcohólicas) ni el régimen sancionatorio propio. La UNP se reestructuró en 2026: confirma en el acuerdo los ejes de tu empleo.',
    fuentes: [
      { label: 'Resolución 10556 de 2026', url: 'https://www.cnsc.gov.co/sites/default/files/2026-09/resolucion-no-10556-de-2026-21.pdf' },
      { label: 'Acuerdo 81 de 2026 (UNP)', url: 'https://www.cnsc.gov.co/sites/default/files/2026-04/acuerdo-no-81-unp.pdf' },
    ],
  },
  {
    slug: 'corporaciones-autonomas-regionales',
    nombre: 'Corporaciones Autónomas Regionales',
    titulo: 'Concurso CAR (CNSC): qué estudiar para las corporaciones autónomas',
    entidad: '33 Corporaciones Autónomas Regionales',
    vacantes: 1700,
    vacantesAprox: true,
    vacantesNota: 'Cifra anunciada por la CNSC en agosto de 2026; luego se sumó la CDMB.',
    niveles: 'Profesional, técnico y asistencial',
    estado:
      'Convocatoria publicada y en divulgación. Las inscripciones siguen aplazadas mientras rijan las medidas de la emergencia (hasta el 31 de diciembre de 2026); aún no hay fecha nueva.',
    revisado: REVISADO,
    resumen:
      'Las autoridades ambientales regionales de todo el país en un solo proceso. Como las inscripciones están aplazadas, hay tiempo para preparar el componente ambiental desde ya.',
    pruebas: PRUEBAS_SISTEMA_GENERAL,
    pruebasNota: NOTA_SISTEMA_GENERAL,
    perfiles: [
      {
        id: 'ambiental-profesional',
        label: 'Profesional ambiental o jurídico',
        nivel: 'profesional',
        area: 'ambiental',
        modulos: con([{ modulo: 'Gestión Ambiental', peso: 6 }, { modulo: 'Planeación y Proyectos de Inversión', peso: 1 }], TRONCO),
      },
      {
        id: 'ambiental-tecnico',
        label: 'Técnico o asistencial',
        nivel: 'tecnico',
        area: 'ambiental',
        modulos: con([{ modulo: 'Gestión Ambiental', peso: 5 }], TRONCO, OPERATIVO),
      },
      {
        id: 'apoyo',
        label: 'Áreas administrativas',
        modulos: con(
          [
            { modulo: 'Gestión Ambiental', peso: 2 },
            { modulo: 'Contratación Estatal Aplicada', peso: 2 },
            { modulo: 'Talento Humano', peso: 1.5 },
            { modulo: 'Gestión Financiera y Presupuestal', peso: 1.5 },
          ],
          TRONCO,
        ),
      },
    ],
    cobertura:
      'SINA y régimen de las CAR, licencias y permisos ambientales, tasas, POMCA, procedimiento sancionatorio ambiental (Ley 1333 de 2009 reformada por la Ley 2387 de 2024) y gestión del riesgo de desastres, más el tronco común de procedimiento, atención al ciudadano y Estado.',
    faltantes:
      'No cubrimos los conocimientos técnicos de cada disciplina (hidrología, calidad del aire, biodiversidad, SIG) ni el ordenamiento territorial (POT).',
    fuentes: [
      {
        label: 'Acuerdos y anexos del proceso (CNSC)',
        url: 'https://www.cnsc.gov.co/la-cnsc-publico-el-acuerdo-y-los-anexos-tecnicos-del-proceso-de-seleccion-corporaciones-autonomas',
      },
      { label: 'Resolución 10567 de 2026: aplazamiento', url: 'https://www.cnsc.gov.co/sites/default/files/2026-09/resolucion-no-10567-car-1.pdf' },
    ],
  },
  {
    slug: 'territorial-12',
    nombre: 'Territorial 12',
    titulo: 'Concurso Territorial 12 (CNSC): plan de estudio',
    entidad: '23 gobernaciones, alcaldías y entidades de ocho departamentos',
    vacantes: 1573,
    vacantesNota: 'En la modalidad abierta: 396 profesionales, 320 técnicas, 385 asistenciales y 1 de asesor.',
    niveles: 'Profesional, técnico y asistencial',
    estado: 'Inscripciones cerradas. La verificación de requisitos mínimos se reanuda desde el 1 de enero de 2027.',
    revisado: REVISADO,
    resumen:
      'Gobernaciones de Norte de Santander, Bolívar y Caldas; alcaldías de Cúcuta, Neiva, Pereira y Soacha, entre otras. Los conductores tienen además una prueba de ejecución.',
    pruebas: PRUEBAS_SISTEMA_GENERAL,
    pruebasNota: NOTA_SISTEMA_GENERAL,
    perfiles: [
      {
        id: 'profesional',
        label: 'Profesional',
        nivel: 'profesional',
        area: 'territorial',
        modulos: con(
          [
            { modulo: 'Gestión Territorial', peso: 4 },
            { modulo: 'Planeación y Proyectos de Inversión', peso: 1.5 },
            { modulo: 'Gestión Financiera y Presupuestal', peso: 1.5 },
            { modulo: 'Contratación Estatal Aplicada', peso: 1 },
          ],
          TRONCO,
        ),
      },
      {
        id: 'asistencial',
        label: 'Asistencial o técnico',
        nivel: 'asistencial',
        area: 'territorial',
        modulos: con([{ modulo: 'Gestión Territorial', peso: 3 }], TRONCO, OPERATIVO),
      },
      {
        id: 'salud',
        label: 'Instituto Departamental de Salud',
        area: 'salud',
        modulos: con([{ modulo: 'Sistema de Salud y ESE', peso: 4 }, { modulo: 'Gestión Territorial', peso: 2 }], TRONCO),
      },
    ],
    cobertura:
      'Régimen municipal y departamental, competencias y recursos del SGP, planeación, presupuesto y contratación, más el tronco común de procedimiento, atención al ciudadano y Estado.',
    faltantes: 'No cubrimos la prueba de ejecución de los conductores ni los temas de tránsito, deporte o cultura de los institutos.',
    fuentes: [
      { label: 'Resolución 10880 de 2026', url: 'https://www.cnsc.gov.co/sites/default/files/2026-09/resolucion-no-10880.pdf' },
      { label: 'Avisos del proceso', url: 'https://www.cnsc.gov.co/convocatorias/territorial-12?field_tipo_de_contenido_convocat_target_id=64' },
    ],
  },
  {
    slug: 'entidades-orden-territorial-uapa',
    nombre: 'Entidades del Orden Territorial y UApA',
    titulo: 'Concurso Entidades del Orden Territorial y UApA: plan de estudio',
    entidad: '28 entidades territoriales y la Unidad de Alimentos para Aprender de Bogotá',
    vacantes: 1175,
    vacantesAprox: false,
    vacantesNota: 'Cifra aproximada de la modalidad abierta; 451 son de la Alcaldía y la Secretaría de Educación de Ibagué.',
    niveles: 'Profesional, técnico y asistencial',
    estado: 'Inscripciones cerradas. Los resultados de la verificación de requisitos saldrán desde enero de 2027.',
    revisado: REVISADO,
    resumen:
      'Alcaldías de Ibagué, Tunja y Bucaramanga, gobernaciones del Tolima y Boyacá y la UApA, entre otras. Las pruebas vendrán después de la verificación de requisitos.',
    pruebas: PRUEBAS_SISTEMA_GENERAL,
    pruebasNota: NOTA_SISTEMA_GENERAL,
    perfiles: [
      {
        id: 'profesional',
        label: 'Profesional',
        nivel: 'profesional',
        area: 'territorial',
        modulos: con(
          [
            { modulo: 'Gestión Territorial', peso: 4 },
            { modulo: 'Planeación y Proyectos de Inversión', peso: 1.5 },
            { modulo: 'Contratación Estatal Aplicada', peso: 1.5 },
          ],
          TRONCO,
        ),
      },
      {
        id: 'asistencial',
        label: 'Asistencial o técnico',
        nivel: 'asistencial',
        area: 'territorial',
        modulos: con([{ modulo: 'Gestión Territorial', peso: 3 }], TRONCO, OPERATIVO),
      },
    ],
    cobertura:
      'Régimen municipal y departamental, competencias en educación y salud de la Ley 715, planeación y contratación, más el tronco común de procedimiento, atención al ciudadano y Estado.',
    faltantes: 'No cubrimos el Programa de Alimentación Escolar de la UApA ni la administración de plantas docentes de las secretarías de educación.',
    fuentes: [
      {
        label: 'Avisos del proceso',
        url: 'https://www.cnsc.gov.co/convocatorias/entidades-del-orden-territorial-y-unidad-de-alimentos-para-aprender-uapa?field_tipo_de_contenido_convocat_target_id=64',
      },
      {
        label: 'Oferta de vacantes (CNSC)',
        url: 'https://www.cnsc.gov.co/mas-de-1000-vacantes-oferta-la-cnsc-en-ocho-departamentos-del-pais-con-el-proceso-de-seleccion',
      },
    ],
  },
  {
    slug: 'procuraduria-2026',
    nombre: 'Procuraduría 2026',
    titulo: 'Concurso Procuraduría 2026: plan de estudio para la prueba de conocimientos',
    entidad: 'Procuraduría General de la Nación (concurso propio, no de la CNSC)',
    fueraCnsc: true,
    ejesAyuda: 'Están en la convocatoria de la Procuraduría: los conocimientos esenciales de cada empleo.',
    vacantes: 3051,
    vacantesNota:
      'Resolución 243 de 2026: 2.928 empleos de la planta permanente y 123 de la transitoria (la oferta inicial de la Resolución 076 era de 2.826). Según el certificado oficial de inscritos, hubo unas 295.600 inscripciones en las 389 convocatorias.',
    niveles: 'Asesor, ejecutivo, profesional, técnico, administrativo y operativo',
    estado:
      'Inscripciones cerradas (7 al 18 de septiembre de 2026). El 30 de noviembre de 2026 se publican la decisión de las apelaciones y la lista definitiva de admitidos, en el portal del concurso. La Procuraduría estima la prueba escrita para mayo de 2027; aún no hay fecha oficial.',
    revisado: '2026-11-26',
    resumen:
      'El concurso de la Procuraduría para su sistema especial de carrera (Decretos Ley 262 y 263 de 2000). Cada empleo trae unos conocimientos esenciales comunes: ofimática, atención al usuario, documentos de oficina, estructura y funciones de la Procuraduría, sistemas de gestión, gestión documental y gestión pública.',
    pruebas: [
      { nombre: 'Conocimientos', peso: 70, caracter: 'Eliminatoria', minimo: 65 },
      { nombre: 'Competencias comportamentales', peso: 20, caracter: 'Clasificatoria' },
      { nombre: 'Análisis de antecedentes', peso: 10, caracter: 'Clasificatoria' },
    ],
    pruebasNota:
      'Pesos para asesor, ejecutivo y profesional según la Resolución 076 de 2026. En los niveles técnico, administrativo y operativo: conocimientos 60%, comportamentales 20% y antecedentes 20%. La prueba escrita de conocimientos tiene un núcleo general y uno específico, y para entrar a la lista de elegibles se necesita el 70% del puntaje total (art. 33). Para los empleos de Conductor y Auxiliar de Servicios Generales, la prueba de conocimientos es de ejecución y no escrita (Resolución 212 de 2026).',
    perfiles: [
      {
        id: 'profesional',
        label: 'Asesor, ejecutivo o profesional',
        nivel: 'profesional',
        area: 'procuraduria',
        modulos: [
          { modulo: 'Procuraduría General de la Nación', peso: 5 },
          { modulo: 'Disciplinario y Anticorrupción', peso: 3 },
          { modulo: 'Constitución y Estructura del Estado', peso: 2.5 },
          { modulo: 'Derecho de Petición y Procedimiento Administrativo', peso: 2.5 },
          { modulo: 'Gestión Pública: MIPG, Presupuesto y Contratación', peso: 1.5 },
          { modulo: 'Atención al Ciudadano', peso: 1 },
          { modulo: 'Gestión Documental', peso: 1 },
          { modulo: 'Herramientas de Oficina y Seguridad Digital', peso: 1 },
          { modulo: 'Transparencia, Datos Personales y Archivo', peso: 0.5 },
          { modulo: 'Competencias Comportamentales', peso: 2 },
        ],
      },
      {
        id: 'apoyo',
        label: 'Técnico, administrativo u operativo',
        nivel: 'tecnico',
        area: 'procuraduria',
        modulos: [
          { modulo: 'Procuraduría General de la Nación', peso: 4 },
          { modulo: 'Atención al Ciudadano', peso: 2 },
          { modulo: 'Gestión Documental', peso: 2 },
          { modulo: 'Herramientas de Oficina y Seguridad Digital', peso: 2 },
          { modulo: 'Derecho de Petición y Procedimiento Administrativo', peso: 2 },
          { modulo: 'Disciplinario y Anticorrupción', peso: 1.5 },
          { modulo: 'Constitución y Estructura del Estado', peso: 1.5 },
          { modulo: 'Gestión Pública: MIPG, Presupuesto y Contratación', peso: 1 },
          { modulo: 'Competencias Comportamentales', peso: 2 },
        ],
      },
    ],
    cobertura:
      'Estructura, funciones y régimen de la Procuraduría (Decreto Ley 262 de 2000 y Constitución, arts. 275 a 284), el Código General Disciplinario (Ley 1952 de 2019) y los conocimientos comunes de todos los empleos: atención al usuario, gestión documental, ofimática, procedimiento administrativo y gestión pública.',
    faltantes:
      'Los conocimientos específicos dependen de cada empleo (por ejemplo, tributario, penal o contratación): búscalos con el plan por ejes. Las comportamentales de la Procuraduría siguen su propio diccionario de competencias, y las nuestras siguen el Decreto 815 de 2018.',
    fuentes: [
      {
        label: 'Cronograma de verificación de requisitos mínimos (Procuraduría y Universidad de Antioquia)',
        url: 'https://www.procuraduria.gov.co/Documents/2026/Concurso-de-meritos/PUBLICACI%C3%93N%20CRONOGRAMA%20DE%20RESULTADOS%20DE%20VERIFICACI%C3%93N%20DE%20REQUISITOS%20M%C3%8DNIMOS.pdf',
      },
      { label: 'Portal del concurso', url: 'https://meritoconstruyendoexcelencia.com.co/' },
      { label: 'Resolución 076 de 2026: reglas del concurso (normograma de la Procuraduría)', url: 'https://apps.procuraduria.gov.co/normograma/compilacion/docs/resolucion_procuraduria_0076_2026.htm' },
      { label: 'Resolución 243 de 2026: oferta de 3.051 empleos', url: 'https://apps.procuraduria.gov.co/normograma/compilacion/docs/resolucion_procuraduria_0243_2026.htm' },
      { label: 'Resolución 212 de 2026: prueba de ejecución', url: 'https://apps.procuraduria.gov.co/normograma/compilacion/docs/resolucion_procuraduria_0212_2026.htm' },
      {
        label: 'Boletín de la Procuraduría: prueba aproximadamente en mayo de 2027',
        url: 'https://www.procuraduria.gov.co/Pages/mas-17-mil-registros-durante-primer-dia-inscripciones-concurso-meritos-procuraduria-general-nac.aspx',
      },
      { label: 'Convocatorias del concurso (Procuraduría)', url: 'https://www.procuraduria.gov.co/Documents/2026/5.%20Mayo/CONVOCATORIAS.pdf' },
      {
        label: 'Certificado de inscritos (Procuraduría)',
        url: 'https://www.procuraduria.gov.co/Documents/2026/9.%20septiembre/CERTIFICADO%20DE%20INSCRITOS%20CONCURSO%20PGN.pdf',
      },
    ],
  },
]
