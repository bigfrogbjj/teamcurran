import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { grantStudentAccess } from "@/lib/bfn-membership";

// Generates a BF Nation magic link for the currently logged-in TC member
// and redirects them to bigfrogbjj.com/watch/library
// Optional ?class=N deep-links to #class-N on the library page
export async function GET(req: NextRequest) {
  const cookieStore = await cookies();

  const tcSupabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll() {},
      },
    }
  );

  const { data: { user } } = await tcSupabase.auth.getUser();
  if (!user?.email) {
    return NextResponse.redirect(new URL("/members/login", process.env.NEXT_PUBLIC_SITE_URL || "https://teamcurran.com"));
  }

  const classNum = req.nextUrl.searchParams.get('class')
  const libraryPath = classNum ? `/watch/library#class-${classNum}` : '/watch/library'

  const bfnAdmin = createClient(
    process.env.BFN_SUPABASE_URL!,
    process.env.BFN_SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data, error } = await bfnAdmin.auth.admin.generateLink({
    type: "magiclink",
    email: user.email,
    options: {
      redirectTo: `https://bigfrogbjj.com/auth/bfn-callback?next=${encodeURIComponent(libraryPath)}`,
    },
  });

  if (error || !data?.properties?.action_link) {
    console.error("BFN SSO error:", error);
    return NextResponse.redirect(`https://bigfrogbjj.com/login?redirect=${encodeURIComponent(libraryPath)}`);
  }

  // Never sign anyone into a Big Frog admin account from here. This link trusts
  // the Team Curran login's email alone, and a Team Curran admin can set the
  // password on any login, so it would be a way into Big Frog as its admin.
  // Admins sign in on Big Frog itself. If the check fails, refuse.
  const { data: bfnAdmins, error: adminsError } = await bfnAdmin
    .from("admin_users")
    .select("email, supabase_user_id");
  const ssoEmail = user.email.toLowerCase();
  const isBfnAdmin = (bfnAdmins ?? []).some(
    (a) => a.supabase_user_id === data.user?.id || a.email?.toLowerCase() === ssoEmail
  );
  if (adminsError || !bfnAdmins || isBfnAdmin) {
    if (!isBfnAdmin) console.error("BFN SSO: could not read admin list:", adminsError);
    return NextResponse.redirect(`https://bigfrogbjj.com/login?redirect=${encodeURIComponent(libraryPath)}`);
  }

  // Ensure BFN members row exists with gym access so library is unlocked
  const bfnUserId = data.user?.id;
  if (bfnUserId) {
    const { data: tcMember } = await createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    ).from("members").select("full_name").eq("id", user.id).maybeSingle();

    // Never blocks the sign-in; a paid Big Frog membership is left as it is.
    try {
      await grantStudentAccess(bfnAdmin, { email: user.email, authUserId: bfnUserId, fullName: tcMember?.full_name });
    } catch (err) {
      console.error("BFN SSO: could not set library access:", err);
    }
  }

  // Tag member as active Team Curran in Brevo (best-effort, non-blocking)
  if (bfnUserId) {
    const { data: tcMemberName } = await createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    ).from("members").select("full_name").eq("id", user.id).maybeSingle();

    const secret = process.env.INTERNAL_API_SECRET;
    if (secret) {
      fetch("https://bigfrogbjj.com/api/internal/tag-tc-member", {
        method: "POST",
        headers: { "content-type": "application/json", "x-internal-secret": secret },
        body: JSON.stringify({ email: user.email, name: tcMemberName?.full_name }),
      }).catch(() => {});
    }
  }

  return NextResponse.redirect(data.properties.action_link);
}
