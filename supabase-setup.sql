-- Run this in your Supabase SQL Editor to set up the database

-- Recipes table
create table if not exists recipes (
  id bigint primary key,
  data jsonb not null,
  created_at timestamptz default now()
);

-- Week plan table (single row, always upserted into id=1)
create table if not exists week_plans (
  id int primary key,
  plan jsonb default '{}',
  plan_selected jsonb default '{}',
  plan_servings jsonb default '{}',
  week_counter int default 1,
  updated_at timestamptz default now()
);

-- Allow public access (since this is a personal tool with no auth)
alter table recipes enable row level security;
alter table week_plans enable row level security;

create policy "Allow all" on recipes for all using (true) with check (true);
create policy "Allow all" on week_plans for all using (true) with check (true);
