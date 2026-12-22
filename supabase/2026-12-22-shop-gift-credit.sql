-- Team Curran shop: remember which orders used a gift credit, so it works once.
-- Run once in the Team Curran database (Supabase project "gi-preorder").
-- Adds one empty column to shop orders. Changes no existing order, member or stock.
-- Until this is run, the shop refuses the gift credit; everything else works.
alter table public.tc_shop_orders add column if not exists credit_code text;

-- Check: should return one row, credit_code / text.
select column_name, data_type
from information_schema.columns
where table_schema = 'public' and table_name = 'tc_shop_orders' and column_name = 'credit_code';
