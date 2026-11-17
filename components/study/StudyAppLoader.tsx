'use client'

import { useEffect, useState } from 'react'
import type { Question } from '@/lib/question-types'
import StudyApp from './StudyApp'

// Descarga el banco de preguntas desde /api/questions en vez de recibirlo incrustado en el HTML del panel.
// La URL lleva la versión del banco: mientras no cambie, el navegador la sirve desde su caché sin pedirla.
export default function StudyAppLoader({ version, userName }: { version: string; userName?: string | null }) {
  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    fetch(`/api/questions?v=${encodeURIComponent(version)}`, { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error(`questions_${res.status}`)
        return res.json() as Promise<Question[]>
      })
      .then((data) => {
        if (active) setQuestions(data)
      })
      .catch((error: unknown) => {
        console.error('[Panel] No se pudieron cargar las preguntas', error)
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [version, attempt])

  if (questions) return <StudyApp questions={questions} userName={userName} />

  return (
    <div className="max-w-xl mx-auto mt-6 sm:mt-12 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center animate-enter">
      {failed ? (
        <>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">No pudimos cargar las preguntas</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Revisa tu conexión e intenta de nuevo.</p>
          <button
            type="button"
            onClick={() => {
              setFailed(false)
              setAttempt((n) => n + 1)
            }}
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-900"
          >
            Reintentar
          </button>
        </>
      ) : (
        <>
          <svg className="mx-auto w-7 h-7 text-slate-400 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden>
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Cargando tus preguntas…</p>
        </>
      )}
    </div>
  )
}
