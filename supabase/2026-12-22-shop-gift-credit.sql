-- Team Curran shop: remember which orders used the $50 gift credit, so it works once.
-- Run once in the Team Curran database (Supabase project "gi-preorder").
-- 1. Adds one column to shop orders.
-- 2. Labels past paid orders that already had $50 of credit taken off. Only the
--    new column is filled in: no totals, statuses, stock or members change.
-- Until this is run, the shop refuses the gift credit; everything else works.
-- Safe to run twice.
alter table public.tc_shop_orders add column if not exists credit_code text;

update public.tc_shop_orders o
set credit_code = 'TIMSULLIVAN50'
where o.credit_code is null
  and o.status = 'paid'
  and (select sum((x->>'price_minor')::int * (x->>'qty')::int)
       from jsonb_array_elements(o.lines::jsonb) x) - o.subtotal_minor = 5000;

-- Result: the paid orders that used the credit. "Not used yet" means it still works once.
select 'Gift credit used' as result, customer_name, created_at::date as ordered, round(total_minor / 100.0, 2) as total
from public.tc_shop_orders
where credit_code = 'TIMSULLIVAN50' and status = 'paid'
union all
select 'Column added. Gift credit not used yet', null, null, null
where not exists (select 1 from public.tc_shop_orders where credit_code = 'TIMSULLIVAN50' and status = 'paid')
order by 3;
