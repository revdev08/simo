import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabase'
import { isPremium } from '@/lib/premium'
import { getPracticeQuestionsVersion } from '@/lib/questions'
import StudyAppLoader from '@/components/study/StudyAppLoader'
import PurchaseTracker from '@/components/PurchaseTracker'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { syncMercadoPagoSubscription } from '@/lib/syncMercadoPagoSubscription'
import { MP_PLANS } from '@/lib/mercadopago'

const precio = (valor: number) => `$${new Intl.NumberFormat('es-CO').format(valor)}`
const PLANES_PAGO = [
  { id: 'mensual', nombre: 'mensual', precio: `${precio(MP_PLANS.mensual.amount)} al mes` },
  { id: 'semestral', nombre: 'semestral', precio: `${precio(MP_PLANS.semestral.amount)} cada 6 meses` },
] as const

// El panel es privado: los buscadores no deben indexarlo
export const metadata = { title: 'Panel', robots: { index: false, follow: false } }

interface DashboardProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function DashboardPage(props: DashboardProps) {
  const { userId, getToken } = await auth()
  const user = await currentUser()

  if (!userId) {
    redirect('/')
  }

  const searchParams = props.searchParams ? await props.searchParams : undefined
  let preapprovalId = typeof searchParams?.preapproval_id === 'string' ? searchParams.preapproval_id : undefined

  // Respaldo del webhook: reconciliamos directamente el preapproval que el checkout
  // guardó antes de redirigir a Mercado Pago. Una recarga también recupera pagos demorados.
  const { createAdminClient } = await import('@/lib/supabase')
  const initialAdmin = createAdminClient()
  const { data: pendingSubscription } = await initialAdmin.from('subscriptions')
    .select('mp_preapproval_id')
    .eq('user_id', userId)
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  const pendingPreapprovalId = pendingSubscription?.mp_preapproval_id
  if (pendingPreapprovalId) {
    preapprovalId = pendingPreapprovalId
    await syncMercadoPagoSubscription(pendingPreapprovalId).catch((error: unknown) => {
      console.error('[Dashboard] No se pudo reconciliar el pago pendiente', error)
    })
  }

  // Obtenemos el token nativo de Clerk
  const token = await getToken()

  if (!token) {
    redirect('/')
  }

  // Creamos el cliente de Supabase optimizado
  const supabase = createSupabaseClient(token)

  // Consultamos el perfil (RLS debe permitir select si id = auth.uid())
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (profileError) console.error('[Dashboard] Error consultando el perfil', profileError)

  // Verificamos estado premium
  const isUserPremium = await isPremium(userId)

  // Verificamos si tiene una suscripción pendiente para no redirigirlo bruscamente
  let planId: string | null = null
  {
    const { createAdminClient } = await import('@/lib/supabase')
    const adminOptions = createAdminClient()
    const { data: sub } = await adminOptions.from('subscriptions')
      .select('status, plan_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    planId = sub?.plan_id || null

    if (!isUserPremium) {
      if (!sub || (sub.status !== 'pending' && sub.status !== 'active')) {
        redirect('/#planes')
      }
    }
  }

  const email = user?.emailAddresses?.[0]?.emailAddress || profile?.email || ''
  // El plan del intento pendiente se resalta; si no es uno de los que se venden, se resalta el semestral
  const planPendiente = planId === 'mensual' || planId === 'semestral' ? planId : 'semestral'

  return (
    <DashboardShell email={email} name={user?.firstName} subscription={isUserPremium ? 'active' : 'pending'}>
      {isUserPremium && preapprovalId && <PurchaseTracker preapprovalId={preapprovalId} planId={planId} />}
      {isUserPremium ? (
        <StudyAppLoader version={getPracticeQuestionsVersion()} userName={user?.firstName} />
      ) : (
        <div className="max-w-xl mx-auto mt-6 sm:mt-12 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center animate-enter">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-500/15 mb-5">
            <svg className="w-7 h-7 text-amber-600 dark:text-amber-400 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden>
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Estamos esperando la confirmación de tu pago</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Si ya pagaste, Mercado Pago puede tardar unos minutos en confirmarlo: recarga la página en un momento.
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">Si no lo has hecho, elige tu plan para completar el pago:</p>
          {/* Enlaces normales y no <Link>: la ruta de pago no debe precargarse */}
          <div className="mt-3 flex flex-col sm:flex-row gap-3 justify-center">
            {PLANES_PAGO.map((p) => (
              <a
                key={p.id}
                href={`/api/checkout?plan=${p.id}`}
                className={
                  p.id === planPendiente
                    ? 'inline-flex flex-col items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-3 text-white transition-colors'
                    : 'inline-flex flex-col items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 hover:border-blue-400 px-5 py-3 text-slate-900 dark:text-white transition-colors'
                }
              >
                <span className="text-sm font-bold">Pagar plan {p.nombre}</span>
                <span className="text-xs opacity-80">{p.precio}</span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Al elegir un plan, el intento de pago anterior se reemplaza y no se te cobra dos veces.
          </p>
        </div>
      )}
    </DashboardShell>
  )
}
