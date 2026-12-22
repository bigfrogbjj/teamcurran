import { createClient } from '@supabase/supabase-js'

/**
 * BFN20 is for active All Access members of Big Frog Nation only (Alexa,
 * 2026-12-22). Elite includes All Access. Free Nation members don't get it.
 * If Big Frog can't be read, the answer is no.
 */
export async function hasAllAccess(email: string): Promise<boolean> {
  try {
    const bfn = createClient(
      process.env.BFN_SUPABASE_URL!,
      process.env.BFN_SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } }
    )
    const { data, error } = await bfn
      .from('members')
      .select('tier, status')
      .eq('email', email.trim().toLowerCase())
      .maybeSingle()
    if (error) console.error('BFN20 member check failed', error.message)
    return data?.status === 'active' && (data.tier === 'all_access' || data.tier === 'elite')
  } catch (err) {
    console.error('BFN20 member check failed', err)
    return false
  }
}
