// lib/premium.ts
import { createAdminClient } from './supabase'
import { syncMercadoPagoSubscription } from './syncMercadoPagoSubscription'

type SubscriptionRow = {
  status: string
  current_period_end: string | null
  mp_preapproval_id: string | null
  updated_at: string | null
}

// Tiempo mínimo entre consultas a Mercado Pago para una misma suscripción vencida
const RESYNC_INTERVAL_MS = 15 * 60 * 1000

function hasAccess(subscription: Pick<SubscriptionRow, 'status' | 'current_period_end'>) {
  // Validar el status
  const isActiveStatus = subscription.status === 'active' || subscription.status === 'trialing'

  // Una suscripción cancelada sigue dando acceso hasta el fin del periodo ya pagado
  // (solo cuenta si de verdad llegó a tener un periodo pagado, no si se canceló antes de autorizarse)
  const hasPaidPeriodRemaining = (
    subscription.status === 'canceled' || subscription.status === 'paused'
  ) && !!subscription.current_period_end

  // Verificamos que la fecha actual sea menor a la de finalización
  const isDateValid = !subscription.current_period_end || new Date() < new Date(subscription.current_period_end)

  return (isActiveStatus || hasPaidPeriodRemaining) && isDateValid
}

export async function isPremium(userId: string): Promise<boolean> {
  // Bypass local de suscripción activa en entorno de desarrollo
  if (process.env.NODE_ENV === 'development') {
    return true
  }

  try {
    const supabase = createAdminClient()
    const { data: subscription, error } = await supabase
      .from('subscriptions')
      .select('status, current_period_end, mp_preapproval_id, updated_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle<SubscriptionRow>()

    if (error || !subscription) {
      return false
    }

    if (hasAccess(subscription)) return true

    // Suscripción activa con la fecha vencida: lo normal es que Mercado Pago ya haya cobrado la renovación
    // y el aviso no haya llegado. Se confirma con Mercado Pago antes de quitar el acceso.
    const lastUpdate = subscription.updated_at ? new Date(subscription.updated_at).getTime() : 0
    if (
      subscription.status === 'active' &&
      subscription.mp_preapproval_id &&
      Date.now() - lastUpdate > RESYNC_INTERVAL_MS
    ) {
      const synced = await syncMercadoPagoSubscription(subscription.mp_preapproval_id).catch((syncError: unknown) => {
        console.error('[Premium] No se pudo confirmar la renovación con Mercado Pago', syncError)
        return null
      })
      if (synced) return hasAccess({ status: synced.status, current_period_end: synced.current_period_end })
    }

    return false
  } catch (err) {
    console.error('Error checking premium status', err)
    return false
  }
}
