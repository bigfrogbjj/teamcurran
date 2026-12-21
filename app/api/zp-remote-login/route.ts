import { NextRequest, NextResponse } from "next/server";

// Zen Planner Remote Login SSO — switched OFF (security hotfix, 2026-12-20).
//
// This route used to take an email from the POST body, generate a Supabase
// magic link for it and redirect the caller straight to that link. Nothing
// checked that the request came from Zen Planner (the signature check was
// removed in Sept 2026), so anyone who knew a member's email — an admin's
// included — could sign in as them, and from there into Big Frog via
// /api/bfn-sso.
//
// Until the Zen Planner signature is verified properly, every POST is sent to
// the normal member login. Members sign in with their password or a login link
// sent to their own inbox. The GET stays so Zen Planner's connectivity test
// still passes.

export async function GET() {
  return new Response("OK", { status: 200 });
}

export async function POST(request: NextRequest) {
  return NextResponse.redirect(new URL("/members/login", request.url), 303);
}
