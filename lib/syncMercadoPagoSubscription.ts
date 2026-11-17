import 'server-only'
import { createAdminClient } from './supabase'
import { addPlanPeriod, getMpSubscription, isMpPlanKey, mpStatusToLocal, parseExternalReference, resolveMpPlan, validateMpSubscription, type MpPlanKey } from './mercadopago'

function inferPlan(subscription: Awaited<ReturnType<typeof getMpSubscription>>): MpPlanKey | null {
  for (const plan of ['mensual', 'semestral', 'desarrollador', 'semanal', 'anual'] as const) {
    if (validateMpSubscription(subscription, plan)) return plan
  }
  return null
}

// `paidAt`: fecha de un cobro aprobado de esta suscripción (desde el webhook del pago)
export async function syncMercadoPagoSubscription(mpPreapprovalId: string, options: { paidAt?: string | null } = {}) {
  const mpSubscription = await getMpSubscription(mpPreapprovalId)
  const supabase = createAdminClient()
  const { data: existing, error: existingError } = await supabase.from('subscriptions').select('*')
    .eq('mp_preapproval_id', mpPreapprovalId).order('created_at', { ascending: false }).limit(1).maybeSingle()
  if (existingError) throw existingError

  const reference = parseExternalReference(mpSubscription.external_reference)
  const userId = reference?.userId ?? existing?.user_id ?? null
  const plan = reference?.plan ?? resolveMpPlan(existing?.plan_id ?? null) ?? inferPlan(mpSubscription)
  if (!userId) throw new Error(`mp_external_reference_missing:${mpPreapprovalId}`)
  if (!plan || !isMpPlanKey(plan)) throw new Error(`mp_plan_unresolved:${mpPreapprovalId}`)
  if (!validateMpSubscription(mpSubscription, plan)) throw new Error(`mp_plan_mismatch:${mpPreapprovalId}`)

  const { data: profile, error: profileError } = await supabase.from('profiles').select('id, email')
    .eq('id', userId).maybeSingle()
  if (profileError) throw profileError
  if (!profile) throw new Error(`mp_user_not_found:${userId}`)

  if (existing?.user_id && existing.user_id !== userId) {
    console.warn('[MercadoPago Sync] Asociación corregida con external_reference', {
      mpPreapprovalId, previousUserId: existing.user_id, userId,
    })
  }

  // El fin del periodo nunca retrocede: se toma la fecha más lejana entre la guardada, el próximo cobro que
  // informa Mercado Pago y el periodo que cubre el último cobro exitoso. Mercado Pago a veces tarda en mover
  // next_payment_date después de cobrar la renovación, y sin esto el usuario que ya pagó se quedaba sin acceso.
  const lastChargedAt = mpSubscription.summarized?.last_charged_date ?? null
  const candidates = [
    existing?.current_period_end ?? null,
    mpSubscription.next_payment_date ?? null,
    lastChargedAt ? addPlanPeriod(lastChargedAt, plan) : null,
    options.paidAt ? addPlanPeriod(options.paidAt, plan) : null,
  ].filter((value): value is string => !!value && !Number.isNaN(new Date(value).getTime()))
  const currentPeriodEnd = candidates.length
    ? new Date(Math.max(...candidates.map((value) => new Date(value).getTime()))).toISOString()
    : null
  const payload = {
    user_id: userId,
    plan_id: plan,
    status: mpStatusToLocal(mpSubscription.status),
    mp_preapproval_id: mpSubscription.id,
    current_period_end: currentPeriodEnd,
    checkout_email: existing?.checkout_email ?? profile.email,
    mp_payer_email: mpSubscription.payer_email?.toLowerCase() ?? existing?.mp_payer_email ?? null,
    updated_at: new Date().toISOString(),
  }
  const result = existing
    ? await supabase.from('subscriptions').update(payload).eq('id', existing.id)
    : await supabase.from('subscriptions').insert(payload)
  if (result.error) throw result.error

  console.log('[MercadoPago Sync] Suscripción sincronizada', {
    userId, plan, status: payload.status, mpPreapprovalId, payerEmail: payload.mp_payer_email,
    previousPeriodEnd: existing?.current_period_end ?? null, currentPeriodEnd,
  })
  return { ...payload, mpStatus: mpSubscription.status }
}
