import type { SupabaseClient } from '@supabase/supabase-js'

export const GIFT_CREDIT_CODE = 'TIMSULLIVAN50'
export const GIFT_CREDIT_MINOR = 5000

// Long enough for an unfinished Clover checkout to close before the credit
// can be tried again, so it can't be spent in two checkouts at once.
const HOLD_MINUTES = 30

/** Why the gift credit can't be used right now, or null if it can. Refuses if it can't tell. */
export async function giftCreditProblem(db: SupabaseClient): Promise<string | null> {
  const { data, error } = await db
    .from('tc_shop_orders')
    .select('status, created_at')
    .eq('credit_code', GIFT_CREDIT_CODE)
  if (error || !data) {
    console.error('Gift credit check failed', error)
    return 'We could not check this gift credit. Please try again later.'
  }
  if (data.some((o) => o.status !== 'pending')) return 'This gift credit has already been used.'
  const holdFrom = Date.now() - HOLD_MINUTES * 60000
  if (data.some((o) => new Date(o.created_at as string).getTime() > holdFrom)) {
    return `This gift credit is already in a checkout that was just started. Finish that one, or try again in ${HOLD_MINUTES} minutes.`
  }
  return null
}
