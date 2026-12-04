-- Team Curran: close anon read/write on members, tc_posts and tc_events.
-- Run once in the Team Curran Supabase SQL editor. Safe to re-run.
--
-- Why: the "Service role full access" policies were created without a `to`
-- clause, so they applied to every role, including anon. Anyone holding the
-- public anon key could read every member row, set is_admin = true on any
-- member, and add, edit or delete posts and events. The service role
-- bypasses RLS anyway, so those policies only ever widened access.
--
-- After this:
--   * the service role (server API routes) keeps full access;
--   * signed-in admins (members.is_admin) can still manage posts and events
--     from /admin/posts and /admin/events, which write with the browser session;
--   * members still read their own profile, published posts and events
--     through the existing policies;
--   * anon gets nothing beyond published public posts and public events.

begin;

-- 1. Who is an admin. security definer so it can read members under RLS.
create or replace function public.is_tc_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select is_admin from public.members where id = auth.uid()), false);
$$;

revoke execute on function public.is_tc_admin() from public, anon;
grant execute on function public.is_tc_admin() to authenticated, service_role;

-- 2. members
drop policy if exists "Service role full access" on public.members;
create policy "Service role full access"
  on public.members for all
  to service_role
  using (true)
  with check (true);

-- 3. tc_posts
drop policy if exists "Service role full access on posts" on public.tc_posts;
create policy "Service role full access on posts"
  on public.tc_posts for all
  to service_role
  using (true) with check (true);

drop policy if exists "Admins manage posts" on public.tc_posts;
create policy "Admins manage posts"
  on public.tc_posts for all
  to authenticated
  using (public.is_tc_admin())
  with check (public.is_tc_admin());

-- 4. tc_events
drop policy if exists "Service role full access on events" on public.tc_events;
create policy "Service role full access on events"
  on public.tc_events for all
  to service_role
  using (true) with check (true);

drop policy if exists "Admins manage events" on public.tc_events;
create policy "Admins manage events"
  on public.tc_events for all
  to authenticated
  using (public.is_tc_admin())
  with check (public.is_tc_admin());

commit;

-- 5. Check: every policy on these tables, and who it applies to.
--    Nothing below should list {public} or {anon} with cmd ALL/INSERT/UPDATE/DELETE.
--    On members, there must be NO insert/update/all policy for {public} or
--    {authenticated}: a member could use it to set is_admin on themselves.
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
  and tablename in ('members', 'tc_posts', 'tc_events', 'tc_shop_orders', 'tc_shop_products')
order by tablename, policyname;
