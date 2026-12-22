import type { SupabaseClient } from "@supabase/supabase-js";

// The only place Team Curran code writes Big Frog memberships.
// Rule: a paid Big Frog tier belongs to Big Frog. Nothing here may change the
// tier, status or academy of someone on one, whether it is active or lapsed.

const PAID_TIERS = ["all_access", "elite"];
const STUDENT_ACCESS_DAYS = 90;

type BfnMember = {
  id: string;
  tier: string | null;
  status: string | null;
  gym_id: string | null;
  full_name: string | null;
};

const COLUMNS = "id, tier, status, gym_id, full_name";

// Big Frog looks members up by email, and a row's id often differs from the
// login's id, so email comes first and the login id is only a fallback.
async function findMember(bfn: SupabaseClient, email: string, authUserId?: string): Promise<BfnMember | null> {
  const emails = [...new Set([email.trim().toLowerCase(), email.trim()])];
  const { data: byEmail, error } = await bfn.from("members").select(COLUMNS).in("email", emails);
  if (error) throw new Error(`BFN member lookup failed: ${error.message}`);
  const rows = (byEmail ?? []) as BfnMember[];
  if (rows.length) return rows.find((r) => PAID_TIERS.includes(r.tier ?? "")) ?? rows[0];
  if (!authUserId) return null;
  const { data: byId, error: idError } = await bfn.from("members").select(COLUMNS).eq("id", authUserId).maybeSingle();
  if (idError) throw new Error(`BFN member lookup failed: ${idError.message}`);
  return (byId as BfnMember | null) ?? null;
}

/** Give a Team Curran student the Big Frog video library. Throws on failure. */
export async function grantStudentAccess(
  bfn: SupabaseClient,
  p: { email: string; authUserId: string; fullName?: string | null; setAccessDate?: boolean }
): Promise<void> {
  const gymId = process.env.BFN_TC_GYM_ID;
  const accessUntil = new Date(Date.now() + STUDENT_ACCESS_DAYS * 86400000).toISOString().slice(0, 10);
  const member = await findMember(bfn, p.email, p.authUserId);

  if (!member) {
    const { error } = await bfn.from("members").insert({
      id: p.authUserId,
      email: p.email.trim().toLowerCase(),
      full_name: p.fullName || p.email,
      gym_id: gymId,
      tier: "nation",
      status: "active",
      ...(p.setAccessDate ? { gym_tchq_access_until: accessUntil } : {}),
    });
    if (error) throw new Error(`BFN member insert failed: ${error.message}`);
    return;
  }

  // On a paid tier, or linked to another academy (its ambassador, say): only
  // the student access date moves. It opens the library on its own.
  const otherAcademy = !!member.gym_id && member.gym_id !== gymId;
  const dateOnly = PAID_TIERS.includes(member.tier ?? "") || otherAcademy;
  const changes = dateOnly
    ? { gym_tchq_access_until: accessUntil }
    : {
        gym_id: gymId,
        tier: "nation",
        status: "active",
        ...(member.full_name ? {} : { full_name: p.fullName || p.email }),
        ...(p.setAccessDate ? { gym_tchq_access_until: accessUntil } : {}),
      };
  let update = bfn.from("members").update(changes).eq("id", member.id);
  // If they upgraded in the moment since we looked, leave the new tier alone.
  if (!dateOnly) update = update.not("tier", "in", `(${PAID_TIERS.join(",")})`);
  const { error } = await update;
  if (error) throw new Error(`BFN member update failed: ${error.message}`);
}

/** Someone left Team Curran: unlink the gym, and nothing they pay Big Frog for. */
export async function revokeStudentAccess(
  bfn: SupabaseClient,
  p: { email: string; authUserId?: string; deactivate?: boolean }
): Promise<void> {
  const member = await findMember(bfn, p.email, p.authUserId);
  if (!member || member.gym_id !== process.env.BFN_TC_GYM_ID) return;
  const paid = PAID_TIERS.includes(member.tier ?? "");
  const { error } = await bfn
    .from("members")
    .update({ gym_id: null, ...(p.deactivate && !paid ? { status: "inactive" } : {}) })
    .eq("id", member.id);
  if (error) throw new Error(`BFN member update failed: ${error.message}`);
}
