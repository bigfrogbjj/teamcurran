-- Team Curran shop: remember which orders used the $50 gift credit, so it works once.
-- Run once in the Team Curran database (Supabase project "gi-preorder").
-- 1. Adds one column to shop orders.
-- 2. Labels past orders that had the credit taken off. Only the new column is
--    filled in: no totals, statuses, stock or members change.
-- Until this is run, the shop refuses the gift credit; everything else works.
-- Safe to run twice.
alter table public.tc_shop_orders add column if not exists credit_code text;

-- The credit is the only thing that makes the items add up to more than the
-- subtotal: by exactly $50, or by the whole order when the order was under $50.
with sums as (
  select o.id, o.subtotal_minor,
    (select sum((x->>'price_minor')::int * (x->>'qty')::int) from jsonb_array_elements(o.lines::jsonb) x) as items_minor
  from public.tc_shop_orders o
  where o.credit_code is null and o.status in ('paid', 'pending')
)
update public.tc_shop_orders o
set credit_code = 'TIMSULLIVAN50'
from sums s
where s.id = o.id
  and (s.items_minor - s.subtotal_minor = 5000 or (s.subtotal_minor = 0 and s.items_minor > 0));

-- Result: every saved order that had the credit. "paid" means it has been used.
-- Orders from Nov 22-23, 2026 may be missing here; check Clover for those.
select case status when 'paid' then 'USED: paid order' else 'Not confirmed as paid' end as result,
  customer_name, status, created_at::date as ordered, round(total_minor / 100.0, 2) as total
from public.tc_shop_orders
where credit_code = 'TIMSULLIVAN50'
union all
select 'Column added. No saved order used the credit', null, null, null, null
where not exists (select 1 from public.tc_shop_orders where credit_code = 'TIMSULLIVAN50')
order by 1 desc, 4;
