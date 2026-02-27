-- Run this in Supabase SQL Editor (Dashboard → SQL Editor) to create the guestbook table.

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  message text not null,
  created_at timestamptz default now()
);

-- Allow anyone to insert (visitors) and to read (so you can view at /messages).
alter table public.messages enable row level security;

create policy "Allow public read"
  on public.messages for select
  using (true);

create policy "Allow public insert"
  on public.messages for insert
  with check (true);

-- Enable Realtime so new messages appear live on the /messages page.
alter publication supabase_realtime add table public.messages;
