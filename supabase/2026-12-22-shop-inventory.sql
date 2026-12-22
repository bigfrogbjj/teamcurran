-- Team Curran shop inventory. Run once in the Team Curran database (Supabase project "gi-preorder").
create table if not exists public.tc_shop_stock (
  slug text not null,
  color_key text not null default '',
  size text not null,
  qty integer not null default 0 check (qty >= 0),
  primary key (slug, color_key, size)
);
-- No policies: only the server (service role) reads or writes.
alter table public.tc_shop_stock enable row level security;

alter table public.tc_shop_orders add column if not exists stock_applied_at timestamptz;

-- Subtract stock once when an order first becomes paid, whichever route marks it.
create or replace function public.tc_shop_apply_stock() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'paid' and old.status is distinct from 'paid' and new.stock_applied_at is null then
    update tc_shop_stock s set qty = greatest(s.qty - l.qty, 0)
    from (
      select x->>'slug' as slug, x->>'color_key' as color_key, x->>'size' as size, sum((x->>'qty')::int) as qty
      from jsonb_array_elements(new.lines::jsonb) x
      group by 1, 2, 3
    ) l
    where s.slug = l.slug and s.color_key = l.color_key and s.size = l.size;
    new.stock_applied_at = now();
  end if;
  return new;
end $$;

drop trigger if exists tc_shop_apply_stock on public.tc_shop_orders;
create trigger tc_shop_apply_stock before update on public.tc_shop_orders
  for each row execute function public.tc_shop_apply_stock();

-- Opening counts from Alexa's list of 2026-12-22.
insert into public.tc_shop_stock (slug, color_key, size, qty) values
  ('box-hoodie','grey','XL',5),
  ('globe-hoodie','','M',1),
  ('globe-hoodie','','L',2),
  ('globe-hoodie','','XL',1),
  ('sauer-crew','tan','S',5),
  ('sauer-crew','tan','M',3),
  ('sauer-crew','tan','XL',2),
  ('sauer-crew','tan','2XL',2),
  ('hex-hoodie','','M',1),
  ('sauer-crew','black','M',2),
  ('sauer-longsleeve','light-blue','S',11),
  ('sauer-longsleeve','light-blue','L',1),
  ('sauer-longsleeve','light-blue','XL',5),
  ('sauer-longsleeve','light-blue','2XL',4),
  ('box-rashguard','short:black','XL',3),
  ('box-rashguard','long:grey','L',2),
  ('box-rashguard','long:grey','2XL',1),
  ('box-rashguard','short:grey','S',4),
  ('box-rashguard','short:grey','M',1),
  ('box-rashguard','short:grey','L',10),
  ('box-rashguard','short:grey','XL',14),
  ('circle-shorts','','XS',3),
  ('circle-shorts','','S',3),
  ('circle-shorts','','2XL',4),
  ('circle-shorts','','3XL',3),
  ('hat-legacy','','One size',2),
  ('hat-crown','','One size',11),
  ('hat-floatable','','One size',7),
  ('hat-imperial','','One size',2),
  ('adult-rashguard','long:blue-belt','2XL',2),
  ('adult-rashguard','long:purple-belt','S',1),
  ('adult-rashguard','long:purple-belt','M',1),
  ('adult-rashguard','long:purple-belt','3XL',1),
  ('adult-rashguard','long:black-belt','2XL',1),
  ('adult-shorts','','S',1),
  ('adult-shorts','','M',6),
  ('adult-shorts','','L',6),
  ('adult-shorts','','XL',5),
  ('adult-shorts','','2XL',2),
  ('kids-shorts','','M',2),
  ('kids-shorts','','L',4),
  ('kids-shorts','','XL',4),
  ('hex-tee','','XS',2),
  ('hex-tee','','S',1),
  ('tc-tee','black','M',5),
  ('tc-tee','black','L',4),
  ('tc-tee','black','XL',3),
  ('tc-tee','black','2XL',2),
  ('tc-tee','black','3XL',1),
  ('tc-tee','dark-heather-grey','L',1),
  ('tc-tee','dark-heather-grey','XL',4),
  ('tc-tee','dark-heather-grey','2XL',1),
  ('tc-tee','heather-columbia-blue','M',3),
  ('tc-tee','heather-columbia-blue','L',3),
  ('tc-tee','heather-columbia-blue','XL',4),
  ('tc-kids-tee','','S',2),
  ('tc-kids-tee','','M',3),
  ('tc-kids-tee','','L',4),
  ('tc-kids-tee','','XL',1),
  ('tc-crewneck','','S',2),
  ('tc-crewneck','','M',2),
  ('tc-crewneck','','L',4),
  ('tc-crewneck','','XL',2),
  ('tc-hoodie','','XS',1),
  ('tc-hoodie','','M',2),
  ('tc-hoodie','','L',4),
  ('tc-hoodie','','XL',5),
  ('tc-hoodie','','2XL',3),
  ('tc-zip-hoodie','','M',3),
  ('tc-zip-hoodie','','L',3),
  ('tc-zip-hoodie','','XL',2),
  ('tc-joggers','','M',4),
  ('tc-joggers','','L',2),
  ('tc-joggers','','XL',2),
  ('tc-jacket','','M',3),
  ('tc-jacket','','L',3),
  ('tc-jacket','','XL',1),
  ('tc-gi-adult','white','A1T',1),
  ('tc-gi-adult','white','A4',2),
  ('tc-gi-adult','white','A5',1),
  ('tc-gi-adult','blue','A2',2),
  ('tc-gi-adult','blue','A3',1),
  ('tc-gi-adult','blue','A4',1),
  ('tc-gi-adult','black','F2',1),
  ('tc-gi-adult','black','A3',3),
  ('tc-gi-adult','black','A4',2),
  ('tc-gi-adult','black','A5',1),
  ('patch-small','','One size',7),
  ('patch-back','','One size',69),
  ('patch-sauer','','One size',20)
on conflict (slug, color_key, size) do nothing;

-- Drop preorder price overrides that would hide the new prices.
update public.tc_shop_products set price_minor = 5495 where slug = 'adult-rashguard';
update public.tc_shop_products set regular_price_minor = null;
