import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { isPremium } from '@/lib/premium'
import { getPracticeQuestionsBundle } from '@/lib/questions'

// Banco de práctica para el panel. Solo para usuarios con acceso; la respuesta va comprimida y, cuando la URL
// trae la versión vigente (?v=), el navegador la guarda en su caché privada y no la vuelve a pedir hasta que
// el banco cambie. Así cada aspirante la descarga una vez por dispositivo y no en cada visita al panel.
export async function GET(req: Request) {
  const { userId } = await auth()
  if (!userId) return new NextResponse('Unauthorized', { status: 401 })
  if (!(await isPremium(userId))) return new NextResponse('Forbidden', { status: 403 })

  const bundle = getPracticeQuestionsBundle()
  const etag = `"${bundle.version}"`
  const requested = new URL(req.url).searchParams.get('v')
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    ETag: etag,
    Vary: 'Accept-Encoding',
    // private: nunca en la CDN (el contenido es de pago); immutable solo si piden la versión vigente
    'Cache-Control': requested === bundle.version
      ? 'private, max-age=31536000, immutable'
      : 'private, no-cache',
  }

  if (req.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers })

  if (/\bgzip\b/.test(req.headers.get('accept-encoding') ?? '')) {
    return new Response(new Uint8Array(bundle.gzip), {
      headers: { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': String(bundle.gzip.length) },
    })
  }
  return new Response(bundle.json, { headers })
}
