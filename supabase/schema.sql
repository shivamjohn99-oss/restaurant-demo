-- Run this once in the Supabase SQL editor. It creates the tables and the access rules.
-- After that, add each shop owner: create the user under Authentication, then
--   insert into owners (user_id, shop) values ('<the user's id>', 'madhur');

create table if not exists owners (
  user_id uuid not null references auth.users (id) on delete cascade,
  shop text not null,
  primary key (user_id, shop)
);

create table if not exists orders (
  pk bigint generated always as identity primary key,
  shop text not null,
  code text not null,
  status text not null default 'new' check (status in ('new', 'confirmed', 'ready', 'done', 'cancelled')),
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists orders_shop_pk on orders (shop, pk desc);

create table if not exists menu_changes (
  shop text not null,
  item text not null,
  price integer check (price is null or price between 1 and 99999),
  out boolean not null default false,
  primary key (shop, item)
);

alter table owners enable row level security;
alter table orders enable row level security;
alter table menu_changes enable row level security;

-- An owner can see only their own row.
create policy "owner reads own row" on owners for select using (user_id = auth.uid());

-- Anyone may place an order, always as a new one. Customers cannot read orders back.
create policy "anyone places an order" on orders for insert with check (status = 'new' and length(data::text) < 6000);
-- Only the shop's owner can see its orders and change their status.
create policy "owner reads orders" on orders for select
  using (exists (select 1 from owners o where o.user_id = auth.uid() and o.shop = orders.shop));
create policy "owner updates orders" on orders for update
  using (exists (select 1 from owners o where o.user_id = auth.uid() and o.shop = orders.shop))
  with check (exists (select 1 from owners o where o.user_id = auth.uid() and o.shop = orders.shop));

-- Everyone sees prices and sold-out marks; only the shop's owner changes them.
create policy "anyone reads menu changes" on menu_changes for select using (true);
create policy "owner adds menu changes" on menu_changes for insert
  with check (exists (select 1 from owners o where o.user_id = auth.uid() and o.shop = menu_changes.shop));
create policy "owner edits menu changes" on menu_changes for update
  using (exists (select 1 from owners o where o.user_id = auth.uid() and o.shop = menu_changes.shop))
  with check (exists (select 1 from owners o where o.user_id = auth.uid() and o.shop = menu_changes.shop));
