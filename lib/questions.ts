import 'server-only'
import { createHash } from 'node:crypto'
import { gzipSync } from 'node:zlib'
import type { Question, ReportQuestion } from './question-types'
import bancoOriginal from '@/questions.json'
import empleoPublico from '@/data/preguntas/empleo-publico.json'
import disciplinarioAnticorrupcion from '@/data/preguntas/disciplinario-anticorrupcion.json'
import gestionPublica from '@/data/preguntas/gestion-publica.json'
import comportamentales from '@/data/preguntas/comportamentales.json'
import constitucionEstado from '@/data/preguntas/constitucion-estado.json'
import procedimientoAdministrativo from '@/data/preguntas/procedimiento-administrativo.json'
import atencionCiudadano from '@/data/preguntas/atencion-ciudadano.json'
import transparenciaArchivo from '@/data/preguntas/transparencia-archivo.json'
import aptitudes from '@/data/preguntas/aptitudes.json'
import talentoHumano from '@/data/preguntas/talento-humano.json'
import contratacionAplicada from '@/data/preguntas/contratacion-aplicada.json'
import gestionJuridica from '@/data/preguntas/gestion-juridica.json'
import gestionFinanciera from '@/data/preguntas/gestion-financiera.json'
import sst from '@/data/preguntas/sst.json'
import gestionDocumental from '@/data/preguntas/gestion-documental.json'
import ticGobiernoDigital from '@/data/preguntas/tic-gobierno-digital.json'
import controlInterno from '@/data/preguntas/control-interno.json'
import planeacion from '@/data/preguntas/planeacion.json'
import contabilidad from '@/data/preguntas/contabilidad.json'
import almacenInventarios from '@/data/preguntas/almacen-inventarios.json'
import docentes from '@/data/preguntas/docentes.json'
import docentesDisciplinar from '@/data/preguntas/docentes-disciplinar.json'
import directivosDocentes from '@/data/preguntas/directivos-docentes.json'
import tributarioDian from '@/data/preguntas/tributario-dian.json'
import aduaneroDian from '@/data/preguntas/aduanero-dian.json'
import dianInstitucional from '@/data/preguntas/dian-institucional.json'
import derechoLaboral from '@/data/preguntas/derecho-laboral.json'
import inspeccionTrabajo from '@/data/preguntas/inspeccion-trabajo.json'
import gestionTerritorial from '@/data/preguntas/gestion-territorial.json'
import saludEse from '@/data/preguntas/salud-ese.json'
import gestionAmbiental from '@/data/preguntas/gestion-ambiental.json'
import distritoCapital from '@/data/preguntas/distrito-capital.json'
import politicasSociales from '@/data/preguntas/politicas-sociales.json'
import proteccionUnp from '@/data/preguntas/proteccion-unp.json'
import vigilanciaSanitaria from '@/data/preguntas/vigilancia-sanitaria.json'
import procuraduria from '@/data/preguntas/procuraduria.json'
import orientacionEscolar from '@/data/preguntas/orientacion-escolar.json'
import competenciasBlandasDocente from '@/data/preguntas/competencias-blandas-docente.json'
import aptitudesDocente from '@/data/preguntas/aptitudes-docente.json'

// Banco completo: el original más los lotes nuevos en formato v2 (data/preguntas/).
// Para publicar un lote nuevo, agrégalo a esta lista después de pasar `yarn validate:questions`.
const BANCO = [
  ...bancoOriginal,
  ...empleoPublico,
  ...disciplinarioAnticorrupcion,
  ...gestionPublica,
  ...comportamentales,
  ...constitucionEstado,
  ...procedimientoAdministrativo,
  ...atencionCiudadano,
  ...transparenciaArchivo,
  ...aptitudes,
  ...talentoHumano,
  ...contratacionAplicada,
  ...gestionJuridica,
  ...gestionFinanciera,
  ...sst,
  ...gestionDocumental,
  ...ticGobiernoDigital,
  ...controlInterno,
  ...planeacion,
  ...contabilidad,
  ...almacenInventarios,
  ...docentes,
  ...docentesDisciplinar,
  ...directivosDocentes,
  ...tributarioDian,
  ...aduaneroDian,
  ...dianInstitucional,
  ...derechoLaboral,
  ...inspeccionTrabajo,
  ...gestionTerritorial,
  ...saludEse,
  ...gestionAmbiental,
  ...distritoCapital,
  ...politicasSociales,
  ...proteccionUnp,
  ...vigilanciaSanitaria,
  ...procuraduria,
  ...orientacionEscolar,
  ...competenciasBlandasDocente,
  ...aptitudesDocente,
] as unknown as (Question & Record<string, unknown>)[]

// Estados que no se muestran en la práctica: con error confirmado, sin revisar o retirados
const INACTIVE_STATES = ['borrador', 'en_revision', 'retirada']

const isActive = (q: Question) => !INACTIVE_STATES.includes(q.estado ?? '')

// Solo los campos que la app muestra; el texto de la norma y los metadatos de revisión
// quedan en el servidor para no inflar lo que se envía al navegador.
function toClient(q: Question): Question {
  return {
    id: q.id,
    modulo: q.modulo,
    tema: q.tema,
    dificultad: q.dificultad,
    pregunta: q.pregunta,
    opciones: q.opciones.map((o) => ({
      id: o.id,
      texto: o.texto,
      ...(o.explicacion ? { explicacion: o.explicacion } : {}),
      ...(typeof o.puntaje === 'number' ? { puntaje: o.puntaje } : {}),
    })),
    respuestaCorrecta: q.respuestaCorrecta,
    explicacionIA: q.explicacionIA,
    ...(q.estado ? { estado: q.estado } : {}),
    ...(q.version ? { version: q.version } : {}),
    ...(q.norma ? { norma: q.norma } : {}),
    ...(q.articulos ? { articulos: q.articulos } : {}),
    ...(q.fundamentos ? { fundamentos: true } : {}),
    ...(q.formato === 'juicio_situacional'
      ? { formato: q.formato, nivel: q.nivel, competencia: q.competencia, subtema: q.subtema }
      : // Funcionales con caso operativo o profesional: el panel muestra a cada aspirante las de su nivel
        q.nivel && !q.nivel.includes('todos')
        ? { nivel: q.nivel }
        : {}),
  }
}

export function getPracticeQuestions(): Question[] {
  return BANCO.filter(isActive).map(toClient)
}

// El banco pesa ~10 MB en JSON: en vez de incrustarlo en el HTML del panel en cada visita, el navegador lo
// descarga de /api/questions comprimido y lo guarda en su caché hasta que el banco cambie (cambia la versión).
// Se arma una sola vez por instancia del servidor.
let practiceBundle: { version: string; json: string; gzip: Buffer } | null = null

export function getPracticeQuestionsBundle() {
  if (!practiceBundle) {
    const json = JSON.stringify(getPracticeQuestions())
    practiceBundle = {
      version: createHash('sha256').update(json).digest('hex').slice(0, 16),
      json,
      gzip: gzipSync(json, { level: 9 }),
    }
  }
  return practiceBundle
}

export function getPracticeQuestionsVersion() {
  return getPracticeQuestionsBundle().version
}

export function getReportQuestions(): ReportQuestion[] {
  // El nivel solo va cuando la pregunta es de ciertos niveles: el reporte cuenta las del nivel del aspirante
  return BANCO.map((q) => ({
    id: q.id,
    modulo: q.modulo,
    tema: q.tema,
    activa: isActive(q),
    ...(q.nivel && !q.nivel.includes('todos') ? { nivel: q.nivel } : {}),
  }))
}

// Preguntas activas por módulo: las páginas públicas muestran cifras y, a lo sumo, un ejemplo sin clave
export function getModuleCounts(): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const q of BANCO) if (isActive(q)) counts[q.modulo] = (counts[q.modulo] ?? 0) + 1
  return counts
}

// Temario de un módulo para las páginas públicas: los temas con más preguntas primero
export function getModuleTopics(modulo: string, limite = 12): { tema: string; preguntas: number }[] {
  const counts = new Map<string, number>()
  for (const q of BANCO) if (isActive(q) && q.modulo === modulo) counts.set(q.tema, (counts.get(q.tema) ?? 0) + 1)
  return [...counts]
    .map(([tema, preguntas]) => ({ tema, preguntas }))
    .sort((a, b) => b.preguntas - a.preguntas || a.tema.localeCompare(b.tema))
    .slice(0, limite)
}

// Ejemplos públicos de un módulo: solo enunciado y opciones, sin clave ni explicaciones.
// Se eligen preguntas de dificultad media, cortas y sin tablas, siempre las mismas para que la página sea estable.
export function getPublicExamples(modulo: string, n = 1): { pregunta: string; opciones: string[] }[] {
  return BANCO.filter(
    (q) => isActive(q) && q.modulo === modulo && q.dificultad === 'Media' && q.pregunta.length < 700 && !q.pregunta.includes('|') && !q.pregunta.includes('←'),
  )
    .sort((a, b) => String(a.id).localeCompare(String(b.id)))
    .slice(0, n)
    .map((q) => ({ pregunta: q.pregunta, opciones: q.opciones.map((o) => `${o.id}) ${o.texto}`) }))
}

// Busca una pregunta activa por id (los ids llegan como texto desde el navegador)
export function findActiveQuestion(id: unknown): Question | undefined {
  if (typeof id !== 'string' && typeof id !== 'number') return undefined
  const key = String(id)
  return BANCO.find((q) => String(q.id) === key && isActive(q))
}
