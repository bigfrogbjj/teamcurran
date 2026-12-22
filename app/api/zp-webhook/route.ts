import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { grantStudentAccess, revokeStudentAccess } from "@/lib/bfn-membership";

// Zen Planner People webhook handler
// Provisions/updates TC Supabase accounts and BF Nation accounts when member status changes

function verifySignature(payload: string, signature: string, secret: string): boolean {
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  // crypto.timingSafeEqual throws a RangeError ("Input buffers must have the
  // same byte length") when the two buffers differ in length — it does NOT
  // return false. A missing, short, or differently-formatted x-zp-signature
  // therefore crashed the route with an uncaught 500 on every request. Gate on
  // equal length (and catch defensively) so a bad signature fails closed → 401.
  if (signature.length !== expected.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(expected, "utf8"), Buffer.from(signature, "utf8"));
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const secret = process.env.ZP_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Misconfigured" }, { status: 500 });

  const rawBody = await request.text();
  const signature = request.headers.get("x-zp-signature") ?? "";

  if (!verifySignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // ZP People webhook fields — adjust to match actual ZP payload field names
  const email = (payload.email ?? payload.Email ?? payload.emailAddress) as string | undefined;
  const firstName = (payload.firstName ?? payload.first_name ?? "") as string;
  const lastName = (payload.lastName ?? payload.last_name ?? "") as string;
  const fullName = `${firstName} ${lastName}`.trim();
  const status = (payload.membershipStatus ?? payload.membership_status ?? payload.status ?? "") as string;
  const isActive = ["Active", "Current"].includes(status);

  if (!email) {
    return NextResponse.json({ error: "No email in payload" }, { status: 400 });
  }

  const tcAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const bfnAdmin = createClient(
    process.env.BFN_SUPABASE_URL!,
    process.env.BFN_SUPABASE_SERVICE_ROLE_KEY!
  );

  if (isActive) {
    // 1. Provision TC account
    const { data: { users: tcUsers } } = await tcAdmin.auth.admin.listUsers();
    const tcUser = tcUsers.find((u) => u.email === email);

    let tcUserId: string;
    if (tcUser) {
      tcUserId = tcUser.id;
    } else {
      const { data: newUser, error } = await tcAdmin.auth.admin.createUser({
        email,
        email_confirm: true,
        user_metadata: { full_name: fullName },
      });
      if (error || !newUser.user) {
        console.error("Failed to create TC user:", error);
        return NextResponse.json({ error: "Failed to create TC account" }, { status: 500 });
      }
      tcUserId = newUser.user.id;
    }

    await tcAdmin.from("members").upsert(
      { id: tcUserId, email, full_name: fullName || email, active: true, is_tc_member: true, belt: "white" },
      { onConflict: "id" }
    );

    // 2. Provision BF Nation account
    const { data: { users: bfnUsers } } = await bfnAdmin.auth.admin.listUsers();
    const bfnUser = bfnUsers.find((u) => u.email === email);

    let bfnUserId: string;
    if (bfnUser) {
      bfnUserId = bfnUser.id;
    } else {
      const { data: newBfnUser, error } = await bfnAdmin.auth.admin.createUser({
        email,
        email_confirm: true,
        user_metadata: { full_name: fullName },
      });
      if (error || !newBfnUser.user) {
        console.error("Failed to create BFN user:", error);
        return NextResponse.json({ error: "Failed to create BFN account" }, { status: 500 });
      }
      bfnUserId = newBfnUser.user.id;
    }

    // BFN_TC_GYM_ID = UUID of Team Curran's row in the nation_gyms table
    // status: 'active' is required for gymMember check to grant watch library access
    // A paid Big Frog membership is left as it is.
    try {
      await grantStudentAccess(bfnAdmin, { email, authUserId: bfnUserId, fullName });
    } catch (err) {
      console.error("ZP webhook: could not set BFN access:", err);
    }

    // Tag in Brevo via BFN (best-effort)
    const secret = process.env.INTERNAL_API_SECRET;
    if (secret) {
      fetch("https://bigfrogbjj.com/api/internal/tag-tc-member", {
        method: "POST",
        headers: { "content-type": "application/json", "x-internal-secret": secret },
        body: JSON.stringify({ email, name: fullName }),
      }).catch(() => {});
    }

    console.log(`Provisioned active member: ${email}`);
  } else {
    // Member went inactive
    const { data: { users: tcUsers } } = await tcAdmin.auth.admin.listUsers();
    const tcUser = tcUsers.find((u) => u.email === email);
    if (tcUser) {
      await tcAdmin.from("members").update({ active: false, is_tc_member: false }).eq("id", tcUser.id);
    }

    const { data: { users: bfnUsers } } = await bfnAdmin.auth.admin.listUsers();
    const bfnUser = bfnUsers.find((u) => u.email === email);
    try {
      await revokeStudentAccess(bfnAdmin, { email, authUserId: bfnUser?.id });
    } catch (err) {
      console.error("ZP webhook: could not remove BFN access:", err);
    }

    console.log(`Deactivated member: ${email}`);
  }

  return NextResponse.json({ ok: true });
}
